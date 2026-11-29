---
title: "Outbox, fila e jobs"
sidebar_position: 5
tags: [engenharia, plataforma, outbox, fila, jobs]
---

# Outbox, fila e jobs

Task 1.6, entregue em 29/11/2026. Código em `apps/api/src/platform/outbox/`, migration `0066_outbox`, testes em `test/platform/outbox.spec.ts`. Padrão: [padrões de engenharia, eventos e jobs](../padroes/padroes-de-engenharia.md).

## Como um evento anda

1. **O comando grava o evento na própria transação.** Cada unidade de trabalho expõe `events` (`EventOutbox.record({ type, aggregateId, payload })`), que insere em `outbox_events`. Rollback do comando leva o evento junto; commit torna os dois visíveis juntos.
2. **O relay publica.** O worker lê os pendentes (`published_at is null`, índice parcial `outbox_events_pending_idx`) em lote com `for update skip locked`, põe na fila do BullMQ com **id do job = id do evento** e carimba `published_at`, tudo numa transação. Dois relays nunca pegam a mesma linha; uma queda entre a fila e o commit só reenfileira os mesmos ids, que a fila guarda uma vez.
3. **Os consumidores reagem uma vez.** Para cada consumidor que assina o tipo, o worker abre uma transação na organização do evento, grava a marca `consumed_events (org_id, consumer, event_id)` e roda o efeito na mesma transação. Evento repetido acha a marca e não faz nada; efeito que falha desfaz a marca e tenta de novo.
4. **Retry e dead-letter.** Cada entrega tem até 8 tentativas com espera exponencial (2 s, 4 s, 8 s…). Esgotou, o evento vai para a fila `outbox-dead-letter` com o erro e a hora, e aparece em `/metrics`.

## Quem vê o outbox (ADR-014)

O relay precisa ler o outbox de todas as empresas. Em vez de `BYPASSRLS`, ele tem um papel próprio, `facter_relay`, e duas políticas com o nome dele (`outbox_relay_read`, `outbox_relay_publish`): esse papel lê `outbox_events` e só pode mudar `published_at`; não enxerga nenhuma outra tabela. O papel do app continua vendo só a própria empresa. Um gatilho recusa mudar qualquer outra coluna, carimbar duas vezes ou apagar o evento; `consumed_events` só recebe insert.

`db:setup` cria o papel quando `RELAY_DB_PASSWORD` existe; os testes usam `facter_relay_test` (o `grantedTo` troca o nome nas migrations, como faz com `facter_app`).

## Jobs agendados

Cada job (`ScheduledJob { name, pattern, run(periodKey) }`) vira um agendador do BullMQ no fuso `America/Sao_Paulo`. A chave do período é o minuto do disparo (`2026-11-29T03:00`). O `ScheduledJobRunner` pega um advisory lock em (job, período), roda só se `platform.scheduled_job_runs` não tiver a linha e grava a linha quando o job termina: o segundo worker espera, acha a linha e pula; job que falhou não deixa linha e roda de novo.

**Job diário empresa por empresa (2.16):** o `preventive-due-daily` lista as empresas pela função `relay.active_organization_ids` (migration 0072: `SECURITY DEFINER`, `search_path` fixo, esquema próprio que o papel do app não alcança, só ids de empresas com membro ativo, execução só para o papel do relay, que não lê nenhuma tabela além do outbox) e processa cada empresa na transação dela, com falha isolada. Migration aplicada não se edita, nem no banco local: correção é migration nova.

## Processo e configuração

- O worker é outro processo da mesma imagem: `node dist/worker.js` (`pnpm --filter @facter-truck/api dev:worker` em desenvolvimento). A API não fala com o Redis.
- Configuração só por variável de ambiente: `REDIS_URL`, `RELAY_DATABASE_URL`, `APP_DATABASE_URL`, `WORKER_PORT` (3021), `QUEUE_PREFIX`, `OUTBOX_POLL_INTERVAL_MS`, `DELIVERY_ATTEMPTS`, `FIRST_RETRY_DELAY_MS`.
- `GET /health` responde 200 com Redis e banco no ar (503 se não); `GET /metrics` traz pendentes no outbox, idade do mais antigo, contagens da fila e dead-letters.
- Docker Compose ganhou o serviço `redis`; o CI também, para o teste que passa pela fila de verdade.

## Consumidores e eventos

Primeiro consumidor (2.16): `preventive-due`, que recalcula o vencimento do veículo em `meter_reading.accepted`, `trailer_km.recorded`, `work_order_service.position_completed` e `.completed`, `maintenance_plan.version_published`, `vehicle_plan.assigned` e `plan_exception.*`. Os eventos de km (`meter_reading.accepted`, com `via` = `recorded`, `confirmed`, `correction` ou `install`; `meter_reading.needs_review`; `meter_install.recorded`) já são gravados pela 2.12, e o `trailer_km.recorded` (o km que cada carreta ganhou ou perdeu por estorno) pela 2.13.

## Débitos conscientes

- **Retenção do outbox:** eventos publicados ficam para sempre por enquanto. Job de limpeza (por exemplo, publicados há mais de 90 dias e já consumidos) entra com a primeira necessidade de volume.
- **Papel que cria papel:** a migration não cria `facter_relay`; quem cria é o `db:setup`, que já precisa de `CREATEROLE` para o `facter_app`. Em produção (ADR-012), o papel nasce junto com o do app.

---
title: "Preventiva"
sidebar_position: 12
tags: [engenharia, preventiva, planos, vencimento]
---

# Preventiva (planos e vencimento)

Contexto `modules/preventive` (2.15 e 2.16, 29/11/2026; migrations `0070_maintenance_plans` e `0071_preventive_due`). Desenho e decisões no [plano da preventiva](../../projeto/preventiva-implementacao.md), seções 3.5 e 3.6. Conversa com `assets` e `maintenance` só pelas portas `VehicleProfiles`, `KmForPlanning` e `ServiceHistoryPort`, e pelos eventos.

## Planos

- **Alvo:** modelo de conjunto (tipo de conjunto e carroceria das carretas), modelo (marca e modelo normalizados, `vehicles.model_key`) ou tipo de veículo (tipo, eixos, tração calculada dos eixos cadastrados, carroceria). Um plano ativo por alvo (PRV-2).
- **Versão:** salvar publica a versão inteira sobre `basedOnNumber`; outra pessoa antes, 409 `PLAN_VERSION_CONFLICT` com `planConflict` (por preventiva, o que mudou de cada lado). O rascunho fica no aparelho.
- **Preventiva:** papel do veículo, gatilhos (o que vier primeiro), janela única de aviso (aparece e pode juntar), "inclui outra", obrigatório, serviços com escopo de posição (`none`, `all`, `listed`, nos níveis da 2.14) e tempo.
- **Atribuição:** resolvida pelo sistema (`resolvePlan`): conjunto > modelo > tipo, o mais específico ganha; a carreta segue o conjunto em que está; o cavalo segue o conjunto que puxa ou puxou por último. Reescrita ao salvar, arquivar, restaurar e no job diário.

## Vencimento

- **Linha:** veículo + preventiva (`lineage_key`) + serviço. Um ciclo aberto por linha; a chave natural impede duplicar.
- **Início:** pelo último serviço feito (`service_last_done`) quando o plano conta pelo histórico; senão, hoje e o km de agora.
- **Fecha:** só pela conclusão real depois do início; com posições listadas, todas feitas. O próximo ciclo começa na conclusão. Preventiva que inclui outra, feita por inteiro, fecha a incluída.
- **Situação** (`evaluateDue`): vencida, esta semana (até domingo, no fuso da empresa), a vencer (dentro da janela), em dia, sem km (gatilho de km sem leitura, ou a última a conferir). Data prevista pelo km por dia.
- **Quando recalcula:** consumidor `preventive-due` no worker e job diário às 02h. A requisição só lê `preventive_due`.

## Agenda (2.17)

`agenda_cards` (migration 0073), reescrita pelo motor na mesma transação de `preventive_due`: um cartão por conjunto que viaja junto (o cavalo que puxa agora e as carretas, na ordem das posições) ou por veículo solto, com alguma linha dentro da janela. Pior situação na ordem do mockup (vencida, esta semana, a vencer, sem km), etapa (na oficina com a base da OS aberta; senão, a agendar), tempo, planos e busca sem acento. As contagens seguem as definições do `_data/preventiva.js`: "vencida" é só vencida; "a agendar" = vencidas + esta semana + a vencer − agendadas − na oficina; o quadro não mostra os sem km. A gaveta traz veículos, linhas e peças do kit contra o depósito padrão da base; sem data de chegada, porque o estoque não guarda previsão de compra.

**Base do cartão (decidida em 30/11/2026):** a base da OS aberta; sem OS, a base de casa do veículo (o cavalo primeiro, num conjunto); sem as duas, o cartão aparece só sem filtro de base. Ver [Veículos](./veiculos.md).

## Marcar dia (2.18)

`shop_day_capacity` (base e dia): capacidade = boxes ativos × minutos de trabalho dos turnos ativos naquele dia da semana (o turno não tem base; toda base usa os turnos da empresa). A linha do dia nasce na primeira marcação com a capacidade daquele momento. Marcar faz `update ... where booked + minutos <= capacidade`; sem linha afetada, 409 `VISIT_DAY_FULL` (ou `VISIT_DAY_CLOSED` sem turno). `preventive_visits` guarda o dia, a hora, o tempo, o tipo (`plan` ou `one_off`) e a situação (`planned`, `arrived`, `no_show`, `canceled`); itens e eventos só recebem insert. O job diário marca "não veio"; abrir OS do conjunto marca "chegou". Rotas `POST /preventive-visits` (e `/batch`, `/one-off`, `/:id/reschedule`, `/:id/cancel`, permissão `preventive.schedule`) e `GET /bases/:id/shop-capacity`.

## Gaveta: incluir, adiar, juntar (2.19)

`work_order_services` ganhou `origin` (`manual`, `checklist`, `preventive`, `sap_order`), `preventive_cycle_id` e `preventive_inclusion_id` (o lote, para desfazer). O comando mora em `preventive` (`DrawerActions`) e escreve na OS pela porta pública `PreventiveWorkPort` da manutenção, na mesma transação (ADR-020); a direção inversa do plano criaria dependência circular entre os módulos. As linhas são travadas (`for update`, ordem fixa) antes de conferir quem já incluiu. "Em todas as posições" vira as posições reais do veículo pelos eixos cadastrados; sem eixos, o serviço entra sem posição. `preventive_deferrals` guarda motivo, lembrete e se contou como atraso; desfazer é linha de estorno (`reversal_of`). A linha adiada sai da agenda até o lembrete (`preventive_due.deferred_kind`); "próxima parada" volta quando o conjunto está numa OS. `GET /preventive/agenda/cards/:id/join-candidates` lista as linhas em dia de plano com "juntar" ligado e a fração do intervalo perdida ao adiantar.

## Portaria (2.20)

Comando e consultas em `assets/gate-entries` (dona das leituras, engates e bases): `POST /gate-entries`, `GET /gate/search?q`, `GET /gate/entries?baseId`, todas com `meter.record`. "Chegando agora" (`GET /gate/arriving?baseId`) mora na preventiva: visitas marcadas para hoje na base, com o nome do cartão. O consumidor da preventiva recebe `gate_entry.recorded` e marca "chegou" a visita do conjunto ou veículo marcada para hoje ou antes.

## Aba Preventiva do veículo (2.21)

`GET /vehicles/:id/preventive` (`maintenance_plan.view`) devolve a aba numa leitura só, montada em `preventive/due` (`VehiclePreventiveQueries`): o plano e a versão em uso; cada preventiva do papel do veículo com a que a inclui, a exceção ativa, a linha mais urgente (`preventive_due`) e a última vez feita (início do ciclo aberto que veio de conclusão ou do histórico, com a OS); a próxima parada (a linha mais urgente do veículo e, se ela está na janela, o que junta no mesmo cartão da agenda, uma por preventiva e veículo, com a posição da carreta); a OS em que o veículo está (porta `ServiceHistoryPort`), o cartão da agenda, as exceções ativas e as três últimas feitas (ciclos fechados por conclusão, um por preventiva e OS). `availableActions`: `include_in_work_order` (OS aberta e próxima parada na janela, com `work_order.add_service`), `open_agenda`, `add_exception` (plano do Truck, `maintenance_plan.manage`), `open_plan`. O km fica nas rotas de `assets` (`/vehicles/:id/meter`, `meter-readings`, `trailer-km`), lidas pela tela ao lado. Migration 0086: índice `preventive_cycles_vehicle_done_idx` para o histórico; teste de plano sem seq scan nem sort.

Tela `apps/web/src/features/vehicle-preventive`: rota `/vehicles/:id/preventive`, aba Preventiva do detalhe do veículo (1.15, `features/vehicle-detail`), migalha "Veículos > placa". A próxima parada mostra a data uma vez, no bloco da data (04/12/2026). Entradas: placa na gaveta da agenda, "Ver os veículos" do plano (folha com os veículos do plano, paginada), "Ver o veículo" no registrado da portaria (com `maintenance_plan.view`).

Histórico completo (04/12/2026): `GET /vehicles/:id/preventive-history` (`maintenance_plan.view`), toda preventiva feita no veículo, da mais nova para a mais antiga, por cursor sobre os ciclos fechados por conclusão (mesmo índice da 0086, cursor pelo ciclo). Cada página junta uma entrada por preventiva e OS com `key`; uma entrada partida entre duas páginas volta com a mesma `key` e a tela fica com a primeira. Teste de integração (duas OS, páginas de 1), de permissão e isolamento e de plano. Na aba, "Ver tudo" no Histórico abre uma folha com a lista, carregando mais por cursor. Na aba também: "Registrar" no bloco Km (diálogo do detalhe do veículo, ver [Veículos](./veiculos.md)).

## Obrigatório com certificado (2.23)

- **Gatilho `certificate`** só numa preventiva `mandatory` e sozinho: o domínio recusa com `PLAN_TRIGGER_INVALID` e o banco garante no commit (`plan_preventive_triggers_certificate`, trigger adiado da migration 0087). Conta os meses a partir da validade do último certificado; sem certificado ainda, a partir da última execução.
- **Selo na OS congelado:** `work_order_services.mandatory` é gravado quando a linha entra na OS (check: só com `origin = 'preventive'`); mudar o plano depois não reescreve a OS.
- **Leituras:** o cartão da agenda traz `headlineMandatory`, o grupo de "Por serviço" traz `mandatory` (`bool_or`), o detalhe da OS traz `mandatory` por serviço. Os testes de plano existentes cobrem as três consultas.
- **Na tela:** `MandatoryTag` (Badge do DS) em `shared/`; no editor, ligar obrigatório oferece "Validade do certificado" e o certificado substitui os outros gatilhos; desligar volta o ritmo para dias.
- **Falta (parte 2, mockup em revisão):** número e vencimento do certificado ao concluir o serviço, certificado pendente na agenda e no veículo.

## Telas da agenda (02/12/2026)

`apps/web/src/features/preventive-agenda`: rota `/preventive/agenda` (menu Preventiva, cada item pela sua permissão), modo console com a base na barra. Quadro por etapa no KanbanV2 `soft`, lista agrupada por prazo, `BigCalendar` com marcado e previsto, filtros de prazo em chip ("Todas" em muted), todos os estados. A gaveta (`Sheet`) agrupa as preventivas por veículo com checkbox tri-estado, pílulas de adiar (motivo e quando lembrar, cada preventiva com o seu), conteúdo (serviços e peças), juntar na mesma parada, incluir na OS aberta ou numa nova quando a OS fechou no meio, e desfazer pelo `toast.undo`. O cartão guarda os traços por veículo e a contagem de preventivas (migration 0081). Adiar aceita grupos, cada um com motivo e lembrete, num lote só.

Ainda fora: "Por serviço", menu Novo, marcar dia (arrastar e calendário com horas livres), folha de baixo no celular (hoje a gaveta é lateral em todo tamanho), abas Agenda e Planos (entram com Planos), número da OS no botão "Incluir na OS 1042", guia da tela.

## Débitos

Sugeridos (2.22); impacto com vencidas e "começam do km de hoje"; junção de três vias; entitlement do módulo; `agenda_cards` (2.17); horas de motor; eventos de engate saindo de `assets` (hoje o job diário reatribui).

---
title: "Pessoas, pneus e checklists"
sidebar_position: 6
tags: [schema, v2, pessoas, cargos, turnos, pneus, checklists]
---

# Pessoas, pneus e checklists

Pessoas sustentam o custo de mão de obra (sessões × custo/hora congelado) e o indicador de horas trabalhadas × disponíveis. Pneus são itens serializados com extensões próprias. Checklists geram serviço a partir de não conformidade, o que no v1 não acontecia.

## Pessoas

```sql
create table job_titles (
  id            uuid primary key,
  org_id        uuid not null references organizations(id),
  name          text not null,
  unique (org_id, name)
);

create table job_title_rates (                 -- custo/hora com histórico (ADR-009); sessão congela o vigente
  id            uuid primary key,
  org_id        uuid not null references organizations(id),
  job_title_id  uuid not null references job_titles(id),
  hourly_cost   numeric(14,2) not null check (hourly_cost >= 0),
  currency      char(3) not null,
  valid_during  daterange not null,
  exclude using gist (job_title_id with =, valid_during with &&)
);

create table employees (
  id            uuid primary key,
  org_id        uuid not null references organizations(id),
  name          text not null,                 -- sem unique por nome: dois "José da Silva" podem existir
  registration  text,                          -- matrícula: login por PIN e busca
  job_title_id  uuid not null references job_titles(id),
  base_id       uuid references bases(id),
  team_id       uuid references teams(id),     -- a equipe; o horário de cada dia vem da escala dela
  active        boolean not null default true,
  unique (org_id, registration)
);

create table shifts (
  id                 uuid primary key,
  org_id             uuid not null references organizations(id),
  name               text not null,
  auto_pause_breaks  boolean not null default false,   -- pausa sozinha as sessões no intervalo; "Voltar" retoma
  -- "Horário" na tela: só a janela de trabalho; o responsável fica na equipe (teams)
  unique (org_id, name)
);

create table teams (                           -- equipe: quem trabalha junto e segue a mesma escala
  id                       uuid primary key,
  org_id                   uuid not null references organizations(id),
  name                     text not null,
  responsible_employee_id  uuid references employees(id),   -- da Liderança; responde pela equipe nas OS
  active                   boolean not null default true,
  version                  int not null default 0
  -- unique (org_id, lower(name))
);

create table team_schedules (                  -- escala da equipe; só insert, a mais recente vale
  id              uuid primary key,
  org_id          uuid not null references organizations(id),
  team_id         uuid not null references teams(id),
  unit            text not null check (unit in ('week','day')),
  step_length     smallint not null check (step_length between 1 and 12),  -- troca a cada N semanas ou dias
  anchor_on       date not null,                 -- início do período de referência; semana = uma segunda (isodow 1)
  anchor_step     smallint not null check (anchor_step between 0 and 11),  -- passo da sequência no anchor_on
  effective_from  date not null,                 -- dia em que passou a valer (fuso da organização)
  created_at      timestamptz not null default now()
);

create table team_schedule_steps (             -- sequência da escala: horário ou folga, até 12 passos
  id           uuid primary key,
  org_id       uuid not null references organizations(id),
  schedule_id  uuid not null references team_schedules(id),
  position     smallint not null check (position between 0 and 11),
  shift_id     uuid references shifts(id),     -- null = folga
  unique (schedule_id, position)
);

create table shift_segments (                  -- trechos do horário: trabalho e intervalos
  id            uuid primary key,
  org_id        uuid not null references organizations(id),
  shift_id      uuid not null references shifts(id),
  weekday       smallint not null check (weekday between 1 and 7),   -- ISO: 1 = segunda
  starts_at     time not null,
  ends_at       time not null,                 -- menor que starts_at = termina no dia seguinte (turno da noite)
  kind          text not null check (kind in ('work','meal_break','rest_break')),
  check (starts_at <> ends_at)
);

create table org_holidays (                    -- feriados: sem horas disponíveis e com adicional de feriado
  id            uuid primary key,
  org_id        uuid not null references organizations(id),
  day           date not null,
  base_id       uuid references bases(id),     -- feriado municipal só numa base; null = todas
  name          text not null,
  unique nulls not distinct (org_id, day, base_id)
);

create table labor_premiums (                  -- adicionais sobre o custo/hora do cargo
  id            uuid primary key,
  org_id        uuid not null references organizations(id),
  kind          text not null check (kind in ('overtime','night','sunday_holiday')),
  multiplier    numeric(5,2) not null check (multiplier >= 1),   -- ex.: 1.50 hora extra, 1.20 noturno
  window_start  time,                          -- só para night (padrão CLT: 22:00)
  window_end    time,                          -- só para night (padrão CLT: 05:00)
  valid_during  daterange not null,
  exclude using gist (org_id with =, kind with =, valid_during with &&)
);
```

- **Horário do dia de uma equipe** = passo da escala vigente: `(anchor_step + floor(períodos desde anchor_on / step_length)) mod passos`; a semana vira na segunda, 00:00, no fuso da organização. Fixa = um passo só. Editar a escala sem mudar a sequência nem o passo de hoje mantém a escala vigente (não perde a fase de quem troca a cada 2 semanas).
- **Horas disponíveis** do mecânico no dia = soma dos trechos `work` do horário do dia da equipe dele, sem os intervalos, e zero em feriado (indicador 11).
- **Intervalo não é tempo perdido:** as pausas `meal_break` e `rest_break` são planejadas (ver `pause_reasons` em [manutenção](./manutencao.md#executores-e-sessões-de-trabalho)). Para o **veículo**, o tempo parado conta tudo, inclusive o almoço, porque ele continua fora de operação.
- **Custo de mão de obra de uma sessão** = minutos × custo/hora do cargo × adicional de cada trecho: fora dos trechos `work` do horário do dia é hora extra, dentro da janela noturna é noturno, em domingo ou feriado é o adicional de feriado (o maior vale quando se sobrepõem). Calculado e congelado ao fechar a sessão (SVC-10).

## Pneus

O pneu é um `serialized_item` ([estoque](./estoque.md#itens-serializados)) com uma extensão 1:1. Instalação, remoção, rodízio, envio e retorno de recapagem e baixa são `serialized_item_events` com chave de idempotência (TIR-2): três retornos simultâneos da recapagem viram um só.

```sql
create table tires (
  item_id           uuid primary key references serialized_items(id),
  org_id            uuid not null references organizations(id),
  fire_number       text,                      -- número de fogo
  dimension         text,
  tread_pattern     text,
  dot_week          smallint check (dot_week between 1 and 53),
  dot_year          smallint,
  life_number       smallint not null default 0 check (life_number >= 0),   -- 0 = novo; cada recapagem +1
  initial_tread_mm  numeric(4,1),
  current_tread_mm  numeric(4,1),
  purchase_cost     numeric(14,2),
  unique (org_id, fire_number)                 -- TIR-1: por organização, não global como no v1
);

create table tire_inspections (
  id                uuid primary key,
  org_id            uuid not null references organizations(id),
  item_id           uuid not null references tires(item_id),
  vehicle_id        uuid references vehicles(id),          -- onde estava na inspeção (null = em estoque)
  wheel_position_id uuid references wheel_positions(id),
  meter_value       numeric(12,1),                          -- km do pneu na inspeção: base do desgaste por km
  tread_points_mm   numeric(4,1)[] not null check (cardinality(tread_points_mm) between 1 and 4),  -- sulcos medidos
  tread_min_mm      numeric(4,1) generated always as (least(tread_points_mm[1], tread_points_mm[2], tread_points_mm[3], tread_points_mm[4])) stored,
  pressure_psi      numeric(5,1),
  inspected_at      timestamptz not null,
  actor_id          uuid not null references actors(id)
);
```

- Status e localização do pneu são os do `serialized_items`: um campo cada (TIR-3), sem a versão legada paralela do v1.
- **Km do pneu:** soma do km do veículo em que esteve instalado, período a período. Em implemento, o km vem do próprio hodômetro de cubo ou dos engates (AST-12). Base do CPK de pneu.
- **Desgaste por km** (mm por 1.000 km) = queda do sulco mínimo entre duas inspeções ÷ km rodado entre elas. Por isso a inspeção guarda posição e km.
- **Estepe** é uma posição do veículo ([ativos](./ativos.md#eixos-e-posições-de-roda)): pneu no estepe continua rastreado.
- **Recapagem:** envio e retorno são eventos com o fornecedor de recapagem e o custo; o retorno incrementa `life_number` na mesma transação.

## Checklists

```sql
create table checklist_templates (            -- cabeça editável; o que se pergunta mora na versão publicada
  id                 uuid primary key,
  org_id             uuid not null references organizations(id),
  name               text not null check (char_length(name) between 2 and 80),
  name_search        text generated always as (immutable_unaccent(name)) stored,   -- único por empresa, sem acento e caixa
  applies_to         text[] not null,            -- tipos de veículo, ao menos um
  current_version_id uuid not null,              -- FK (current_version_id, id) → versão do próprio modelo, adiada
  active             boolean not null default true,
  version            int not null default 0      -- concorrência: publicar e desativar são escritas condicionais
);

create table checklist_template_versions (     -- publicar uma mudança cria versão nova; a antiga não muda (CHK-1)
  id            uuid primary key,
  org_id        uuid not null references organizations(id),
  template_id   uuid not null references checklist_templates(id),
  version_no    int not null,
  section_count smallint not null,             -- fato da versão, gravado junto; a lista não conta itens
  item_count    smallint not null,
  published_by  uuid not null references actors(id),
  published_at  timestamptz not null default now(),
  unique (template_id, version_no)
);

create table checklist_template_sections (     -- seções da versão (Freios, Elétrica…), na ordem da tela
  id                  uuid primary key,
  org_id              uuid not null references organizations(id),
  template_version_id uuid not null references checklist_template_versions(id),
  position            smallint not null,
  name                text not null check (char_length(name) between 2 and 60),
  unique (template_version_id, position)
);

create table checklist_template_items (        -- itens pertencem a uma seção de uma versão e nunca são editados
  id            uuid primary key,
  org_id        uuid not null references organizations(id),
  template_version_id uuid not null,
  section_id    uuid not null,                 -- FK (section_id, template_version_id): a seção é da mesma versão
  position      smallint not null,
  label         text not null check (char_length(label) between 2 and 120),
  applies_to    text[] not null,               -- tipos em que o item é perguntado; subconjunto dos do modelo
  component_id  uuid references components(id),                       -- FK composta com org_id
  suggested_service_type_id uuid references service_types(id),        -- serviço criado se não conforme
  safety        boolean not null default false,        -- item de segurança: parada e indicador de ESG
  requires_photo boolean not null default false,
  unique (section_id, position)
);
-- Gatilho em versões, seções e itens: update ou delete é recusado (CHECKLIST_TEMPLATE_VERSION_IMMUTABLE),
-- inclusive para o dono do banco. O db-setup concede update em todas as tabelas, então a permissão sozinha não basta.

create table checklists (                      -- execução
  id            uuid primary key,
  org_id        uuid not null references organizations(id),   -- no v1 não tinha org
  template_version_id uuid not null references checklist_template_versions(id),
  work_order_id uuid references work_orders(id),
  vehicle_id    uuid references vehicles(id),
  trailer_set_id uuid references trailer_sets(id),
  status        text not null check (status in ('in_progress','completed','canceled')),
  started_by    uuid not null references actors(id),
  started_at    timestamptz not null default now(),
  completed_at  timestamptz,
  version       int not null default 0
);
create unique index on checklists (work_order_id, template_version_id) where status <> 'canceled';

create table checklist_results (
  id              uuid primary key,
  org_id          uuid not null references organizations(id),
  checklist_id    uuid not null references checklists(id),
  template_item_id uuid not null references checklist_template_items(id),
  vehicle_id      uuid references vehicles(id),          -- qual implemento do conjunto
  result          text not null check (result in ('conform','non_conform','not_applicable')),
  note            text,
  generated_service_id uuid unique references work_order_services(id),   -- não conforme → serviço na OS (CHK-4)
  recorded_by     uuid not null references actors(id),
  recorded_at     timestamptz not null default now(),
  unique (checklist_id, template_item_id, vehicle_id)
);
```

Não conformidade com `suggested_service_type_id` cria o serviço na OS com um toque, com componente já preenchido (registrar sem atrito).

A foto de um item vai em `attachments.checklist_result_id` ([manutenção](./manutencao.md#serviços-externos-custos-e-fotos)). Item com `requires_photo` não fecha sem foto (CHK-2). A execução aponta a versão usada, e os itens daquela versão nunca mudam: o histórico mostra exatamente o que foi perguntado (CHK-1).

## Execução como construída (3.2.2, migration 0050)

- `checklists`: número, modelo e versão (FK composta: a versão é do modelo), `work_order_id` com `work_order_number` gravado no início, `status` (`in_progress`, `completed`), `question_count` congelado no início, quem começou e quem concluiu. Um checklist por modelo na OS (índice único parcial).
- `checklist_vehicles`: o alvo congelado no início (veículo, tipo, placa e frota como estavam), só inserção (CHK-6).
- `checklist_results`: uma resposta por célula (item × veículo), FK com a versão do checklist e com o alvo; muda enquanto o checklist está aberto e é recusada pelo banco depois de concluído (CHK-5). Apagar uma resposta aberta remove a linha.
- O serviço gerado (`generated_service_id`) entra na 3.2.3.

## Lista de inspeções (09/11/2026, migration 0052)

- `checklists.last_activity_at`: quando o checklist mexeu pela última vez (a última resposta dada ou apagada; sem resposta, o início). Gravado pelo comando de responder na mesma transação, com o relógio do servidor, nunca calculado varrendo as respostas. `check (last_activity_at >= started_at)`. A migration preencheu os existentes com a resposta mais recente.
- `checklists.set_fleet_code`: o código do conjunto no início, congelado como as placas, para a lista não ler tabela de ativos. A migration preencheu pela OS (conjunto da OS) ou, sem OS, pelo conjunto em que um implemento inspecionado estava no início.
- Busca sem acento e sem caixa: `checklists.refs_search` (número, OS e conjunto) e `checklist_vehicles.plate_search` (placa e frota), colunas geradas com `immutable_unaccent`, termo normalizado no servidor (`normalizeSearch`).
- `GET /checklists` ganhou `search`, `hasFailures` (algum não conforme), `withoutWorkOrder` e `order` (`stalest` ou `latest`). Em andamento sai parado há mais tempo primeiro (`last_activity_at`, `id`), concluído sai do mais novo (`completed_at desc`, `id desc`), a lista da OS segue por início. Índices `(org_id, status, last_activity_at, id)` e `(org_id, status, completed_at desc, id desc)`; teste de plano sem seq scan e sem sort.
- Cada item traz `lastActivityAt`, `setFleetCode` e a situação atual da OS (`workOrder.status`), lida pela porta pública da manutenção (`WorkOrderTargets.statusesOf`), nunca da tabela dela.
- Duas pessoas respondendo o mesmo checklist entram em fila: a atualização de `last_activity_at` vem antes das respostas, então o bloqueio da linha do checklist é tomado primeiro e não há impasse com o bloqueio compartilhado do gatilho do CHK-5.

## Implementado em 07/11/2026 (3.2.1, migration 0049)

- Modelos, seções, itens e versões como acima. A execução (`checklists`, `checklist_results`) entra na 3.2.2.
- Rotas: `GET /checklist-templates` (cursor, busca sem acento, `checklist.view`), `GET /checklist-templates/counts`, `GET /checklist-templates/:id` (versão atual completa), `POST /checklist-templates` (cria com a versão 1), `POST /checklist-templates/:id/publish` (com `basedOnVersionNo`: publicar sobre versão antiga é 409), `deactivate` e `reactivate`; escrita com `checklist_template.manage`.
- Os modelos do Facter (Entrada na oficina, Saída de viagem, Preventiva de carreta) são estrutura e chaves de tradução na web: duplicar preenche o editor no idioma da empresa e cria pelo mesmo `POST`. A API não guarda texto de tela.
- Rascunho só na tela até publicar, com cópia no aparelho por pessoa, empresa e modelo; descartado se a versão publicada mudou.

## Decidido em 26/09/2026

- **Checklist sem OS** é permitido (inspeção de pátio, saída de viagem); a OS nasce só se houver não conformidade.
- **Serviço uma vez por lugar (25/11/2026, CHK-4):** o vínculo da falha com o serviço da OS (`checklist_result_services`) guarda também o lugar com que o serviço entrou (`axle_no`, `side`, `wheel`, `direction`, `structural_position`, copiados do serviço). O índice único ativo inclui o lugar, com `nulls not distinct`: o mesmo tipo entra de novo em outro lugar, nunca duas vezes no mesmo (migration 0060).
- **Começar checklist (24/11/2026):** a tela pergunta primeiro o motivo. Em **manutenção**, o veículo achado pela busca entra na OS aberta do conjunto dele (`start-options` devolve `openWorkOrder`, lido em `open_work_order_locks`); sem OS aberta, a tela oferece abrir a OS ou inspecionar sem ela. Em **pátio ou saída de viagem**, o checklist é sem OS.
- **Foto obrigatória** é definida pelo modelo; itens de segurança exigem foto por padrão.

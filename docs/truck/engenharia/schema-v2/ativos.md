---
title: "Ativos"
sidebar_position: 3
tags: [schema, v2, ativos, veiculos, conjuntos, engate, bases]
---

# Ativos

Cada peça física é um **veículo** com tipo formal do CTB; carretas andam em **conjuntos de implementos** identificados pelo número de frota; a **combinação** (unidade tratora + conjunto) é um período de engate. Histórico e custo ficam no veículo físico ([AST-8](../invariantes.md)). Termos no [glossário](../../produto/glossario.md#termos-da-v2).

```mermaid
erDiagram
  organizations ||--o{ vehicles : "é dona"
  vehicles ||--o{ axles : tem
  axles ||--o{ wheel_positions : tem
  trailer_set_types ||--o{ trailer_sets : tipifica
  trailer_sets ||--o{ trailer_set_slots : "posições no tempo"
  vehicles ||--o{ trailer_set_slots : ocupa
  vehicles ||--o{ couplings : "traciona (unidade tratora)"
  trailer_sets ||--o{ couplings : "é engatado"
  vehicles ||--o{ vehicle_operators : "operado por"
  vehicles ||--o{ meter_readings : "leituras"
  bases ||--o{ boxes : tem
  vehicles ||--o{ vehicle_links : "vínculo com outra org"
  workshops ||--o{ vehicle_workshops : "mantém no tempo"
  vehicles ||--o{ vehicle_workshops : "mantido por"
  vehicles ||--o{ vehicle_reserve_periods : "na reserva"
```

## Veículos

```sql
create table vehicles (
  id              uuid primary key,
  org_id          uuid not null references organizations(id),   -- dono (ECO-1)
  kind            text not null check (kind in ('power_unit','rigid_truck','semi_trailer','full_trailer','dolly')),
  plate           text,                        -- dolly pode não ter placa
  chassis         text,
  renavam         text,
  fleet_code      text,                        -- código da unidade tratora no dia a dia (ex.: cavalo 812)
  brand           text,
  model           text,
  model_year      smallint,
  axle_layout_id  uuid references axle_layouts(id),
  has_odometer    boolean not null,            -- tratora e caminhão sempre; implemento só com hodômetro de cubo
  status          text not null default 'active' check (status in ('active','inactive','sold','scrapped')),
  deleted_at      timestamptz,
  created_at      timestamptz not null default now(),
  version         int not null default 0,
  check (kind not in ('power_unit','rigid_truck') or has_odometer)   -- AST-13
);

create table vehicle_status_transitions (      -- só insert (AST-16, migration 0096)
  id            uuid primary key,
  org_id        uuid not null references organizations(id),
  vehicle_id    uuid not null,                  -- FK (vehicle_id, org_id)
  from_status   text,                           -- null só na primeira linha: o cadastro (unique parcial por veículo)
  to_status     text not null,
  origin        text not null default 'command' check (origin in ('command','backfill')),
  occurred_at   timestamptz not null default now(),
  actor_id      uuid not null references actors(id),
  check (from_status is distinct from to_status)
);
create index on vehicle_status_transitions (org_id, vehicle_id, occurred_at, id);
create index on vehicle_status_transitions (org_id, occurred_at, id);
-- gatilho adiado em vehicles: mudar status sem a linha da transição (occurred_at = now()) é recusado no commit
create unique index on vehicles (org_id, plate) where plate is not null and deleted_at is null;   -- AST-1
create unique index on vehicles (org_id, chassis) where chassis is not null and deleted_at is null;
```

**Histórico de status (AST-16).** Cadastrar grava `null → active`; inativar, reativar, vender ou sucatear grava a transição na mesma transação. Backfill da migration 0096 (ator de sistema, `origin = 'backfill'`): `null → active` na data de cadastro de cada veículo e, para quem já não estava ativo, `active → status atual` na hora da migration, porque a data real da mudança antiga não foi gravada.

**Eventos de fato (outbox, mesma transação do comando):** `vehicle.registered`, `vehicle.edited` (campos que mudaram, de/para), `vehicle.status_changed` (com `transitionId`), `vehicle.operator_changed`, `vehicle.base_changed` e `trailer_set.slot_changed` (quem saiu e quem entrou na posição). Comando recusado não publica nada (KPI-4).

## Eixos e posições de roda

Vale para qualquer tipo de veículo, inclusive caminhão-trator (AST-2). O estepe é uma posição do veículo sem eixo, para que o pneu nele continue rastreado.

```sql
create table axle_layouts (                    -- modelo reutilizável: "semirreboque 3 eixos rodagem dupla"
  id            uuid primary key,
  org_id        uuid references organizations(id),   -- null = modelo do sistema
  name          text not null,
  definition    jsonb not null                 -- eixos, tipo (direcional, tração, livre), rodagem simples/dupla
);

create table axles (
  id            uuid primary key,
  org_id        uuid not null references organizations(id),
  vehicle_id    uuid not null references vehicles(id),
  position      smallint not null check (position >= 1),
  kind          text not null check (kind in ('steer','drive','free','lift')),
  unique (vehicle_id, position)
);

create table wheel_positions (
  id            uuid primary key,
  org_id        uuid not null references organizations(id),
  vehicle_id    uuid not null references vehicles(id),
  axle_id       uuid references axles(id),     -- null só no estepe
  side          text check (side in ('left','right')),
  slot          text not null check (slot in ('single','inner','outer','spare')),
  spare_number  smallint check (spare_number >= 1),
  check ((slot = 'spare') = (axle_id is null)),
  check ((slot = 'spare') = (spare_number is not null)),
  check ((slot = 'spare') or side is not null)
);
create unique index on wheel_positions (axle_id, side, slot) where axle_id is not null;   -- corrige a duplicata do v1
create unique index on wheel_positions (vehicle_id, spare_number) where slot = 'spare';
```

## Conjuntos de implementos

```sql
create table trailer_set_types (               -- bitrem, tritrem, rodotrem, hexatrem, vanderleia, Romeu e Julieta
  id            uuid primary key,
  org_id        uuid references organizations(id),   -- null = tipo do sistema
  code          text not null,
  slots         smallint not null check (slots between 1 and 9),
  slot_kinds    text[] not null                -- tipo esperado em cada posição (semirreboque, dolly…)
);

create table trailer_sets (
  id            uuid primary key,
  org_id        uuid not null references organizations(id),
  type_id       uuid not null references trailer_set_types(id),
  fleet_code    text not null,                 -- número de frota: é por ele que a oficina procura
  deleted_at    timestamptz,
  created_at    timestamptz not null default now(),
  version       int not null default 0
);
create unique index on trailer_sets (org_id, fleet_code) where deleted_at is null;

create table trailer_set_slots (               -- qual implemento ocupa qual posição, em que período
  id            uuid primary key,
  org_id        uuid not null references organizations(id),
  trailer_set_id uuid not null references trailer_sets(id),
  slot          smallint not null check (slot >= 1),
  vehicle_id    uuid not null references vehicles(id),
  during        tstzrange not null,
  exclude using gist (vehicle_id with =, during with &&),                  -- AST-10: implemento em uma posição por vez
  exclude using gist (trailer_set_id with =, slot with =, during with &&)  -- AST-10: posição com um implemento por vez
);
-- AST-11 (número de posições respeita o tipo) é validado por trigger
```

## Engate e operador

```sql
create table couplings (                       -- combinação: unidade tratora + conjunto, num período
  id            uuid primary key,
  org_id        uuid not null references organizations(id),   -- dono do conjunto
  power_vehicle_id uuid references vehicles(id),               -- tratora cadastrada na organização
  external_power_plate text,                                   -- tratora de fora (ex.: da transportadora, caso Vale)
  external_power_org_id uuid references organizations(id),    -- quando a dona da tratora também usa o Facter
  start_meter   numeric(12,1),                                 -- km da tratora de fora no engate
  end_meter     numeric(12,1),                                 -- km da tratora de fora no desengate
  trailer_set_id uuid not null references trailer_sets(id),
  during        tstzrange not null,
  recorded_by   uuid not null references actors(id),
  check (num_nonnulls(power_vehicle_id, external_power_plate) = 1),               -- AST-15
  check (end_meter is null or start_meter is null or end_meter >= start_meter),
  exclude using gist (trailer_set_id with =, during with &&),    -- AST-7
  exclude using gist (power_vehicle_id with =, during with &&)
);

create table carriers (                       -- transportadoras: quem roda com os veículos (o v1 tinha o mesmo cadastro)
  id              uuid primary key,
  org_id          uuid not null references organizations(id),
  name            text not null,
  tax_id          text check (tax_id ~ '^[0-9]{14}$'),        -- CNPJ, só dígitos, opcional
  manager_name    text,
  manager_phone   text,
  email           text,
  linked_org_id   uuid references organizations(id),         -- quando a transportadora também usa o Facter (ecossistema)
  status          text not null default 'active' check (status in ('active','inactive')),
  created_at      timestamptz not null default now(),
  version         int not null default 0
);
create unique index on carriers (org_id, lower(name));
create unique index on carriers (org_id, tax_id) where tax_id is not null;

create table vehicle_operators (               -- transportadora que roda com o veículo (a frota muda de transportadora)
  id            uuid primary key,
  org_id        uuid not null references organizations(id),   -- dono do veículo
  vehicle_id    uuid not null references vehicles(id),
  carrier_id    uuid not null references carriers(id),
  during        tstzrange not null,
  recorded_by   uuid not null references actors(id),
  exclude using gist (vehicle_id with =, during with &&)       -- ECO-7
);
```

## Hodômetro e horímetro

Uma fonte só por medidor (AST-6). O km de um implemento vem, nesta ordem: do hodômetro de cubo dele, quando tem; do hodômetro da tratora cadastrada, nos períodos de engate; do km informado no engate e no desengate, quando a tratora é de fora (AST-12). É o que dá km e CPK às carretas de quem não tem os cavalos, como a Vale.

No código desde 29/11/2026 (2.12, migration `0067_meter_readings`, contexto `assets/meters`). Desenho completo e o porquê no [plano da preventiva, seção 3.2](../../projeto/preventiva-implementacao.md).

```sql
create table meter_installs (                  -- um medidor físico; troca de painel ou de medidor é um medidor novo (AST-5)
  id, org_id, vehicle_id,
  kind                 text,                   -- odometer, hourmeter, hubodometer
  reason               text,                   -- initial, panel_swap, meter_swap
  initial_value        numeric(12,1),
  previous_final_value numeric(12,1),          -- o que o medidor retirado marcava; só na troca
  during               tstzrange,              -- started_at e is_current gerados
  recorded_by, recorded_at,
  exclude using gist (vehicle_id with =, kind with =, during with &&)   -- AST-6
);

create table meter_readings (                  -- fato: só insert; correção é leitura nova (AST-17)
  id, org_id, vehicle_id, meter_install_id,    -- FK composta (medidor, veículo, org)
  value          numeric(12,1),
  read_at        timestamptz,                  -- relógio do servidor; a correção herda o read_at da corrigida
  source         text,                         -- gate, work_order, manual, import, sap, telematics; gate_entry_id quando gate (0079)
  review_state   text,                         -- valid, needs_review (classificado na gravação, nunca recusado)
  review_reason  text,                         -- jump_ahead, below_previous
  expected_value numeric(12,1),                -- "esperado perto de 412.400", para a fila mostrar
  correction_of  uuid,                         -- FK composta: só no mesmo medidor; unique parcial: uma correção por leitura
  recorded_by, recorded_at
);

create table meter_reading_reviews (           -- uma revisão por leitura a conferir (AST-18)
  id, org_id, reading_id, decision,            -- confirmed, corrected
  correction_id, reviewed_by, reviewed_at,
  unique (org_id, reading_id)
);

create view meter_readings_effective;          -- a regra única: válida ou confirmada, e não corrigida (security_invoker)

create table vehicle_km_current (              -- km atual e km por dia (30 dias), reescrito na transação de cada leitura que passa a valer
  org_id, vehicle_id, meter_install_id, reading_id, kind, value, read_at, per_day,
  primary key (org_id, vehicle_id)
);
```

- **Classificação** (`classifyReading`): menor que a última leitura que vale do mesmo medidor é `below_previous`; acima de 1.500 km por dia desde ela (24 h por dia no horímetro; no mínimo um dia de tolerância) é `jump_ahead`, com o valor esperado pelo km por dia. O limite por organização fica para quando houver configuração da empresa.
- **Concorrência:** todo comando trava a linha do medidor (`for update`) antes de ler a anterior; duas leituras do mesmo medidor nunca correm juntas, e o gatilho recusa leitura válida abaixo de uma válida que ainda vale.
- **OS:** `work_order_vehicles.entry_reading_id` e `work_orders.arrival_reading_id` apontam para a leitura por FK composta (leitura do mesmo veículo); `entry_km` saiu e `arrival_power_unit_km` ficou só para tratora de fora, que não tem medidor aqui. A manutenção grava a leitura pela porta pública `WorkOrderMeterReadings`, na transação da OS. Diferente do plano, a leitura não guarda `work_order_vehicle_id`: a referência vai só da OS para a leitura, para `assets` não depender de `maintenance`.
- **Migração:** cada empresa com veículos ganhou um ator de sistema; tratoras e caminhões ganharam o hodômetro inicial; o km digitado nas OSs virou leitura `import`, classificada em ordem; o km digitado em carreta foi descartado (AST-12).

O km rodado num período soma os trechos de cada medidor instalado; a troca não gera km negativo nem km fantasma (AST-5 vale dentro de cada medidor).

**Km de um implemento num período:** soma dos trechos dele em `trailer_km_segments` (2.13, migration `0068_trailer_km`), fatos gravados na transação em que a leitura da tratora passa a valer, nunca view.

- Cada par de leituras seguidas que valem do hodômetro da tratora gera um trecho por carreta que estava numa posição do conjunto engatado nela (`couplings` × `trailer_set_slots`). Se o engate ou a posição mudou no meio do par, a carreta leva a parte do km proporcional ao tempo em que esteve atrás da tratora.
- Leitura a conferir não gera trecho; confirmada, gera. Confirmar uma leitura entre outras duas, ou corrigir uma, estorna os trechos que mudam (`reversal_of`, km negativo, um estorno por trecho) e grava os certos.
- `vehicle_km_current` ganhou `source`: `meter` (o próprio medidor; na carreta com hodômetro de cubo, a leitura dele mais os trechos depois dela) ou `couplings` (carreta sem medidor: só os trechos). O km por dia da carreta sai dos trechos dos últimos 30 dias.
- Tratora de fora (placa e km no engate e no desengate) ainda não existe no código do engate; entra com a portaria (2.20).

## Base de casa do veículo

Decidida em 30/11/2026 (migration `0074_vehicle_home_base`). `vehicle_bases` guarda a base de casa em períodos, como a transportadora (`vehicle_operators`): `during`, `is_current`, `reason` (`assigned` ou `backfill`), quem registrou. Um período por vez (exclude, AST-21), e o período só fecha. Sem período atual, o veículo está "Sem base". A OS em outra base usa a base da OS naquela passagem; a base de casa não muda.

## Oficinas parceiras, oficina responsável e reserva

Fatia 4.1.3, migration `0102_workshops_and_vehicle_operation` ([mockup](pathname:///mockups/truck/truck-metas-cadastros/index.html)).

```sql
create table workshops (                       -- oficina terceira que mantém ativos fora da oficina própria
  id             uuid primary key,
  org_id         uuid not null references organizations(id),
  name           text not null check (char_length(name) between 2 and 120),
  tax_id         text check (tax_id ~ '^[0-9]{14}$'),          -- CNPJ, opcional
  city           text,
  contact_name   text,
  contact_phone  text check (contact_phone ~ '^[0-9]{10,11}$'),
  status         text not null default 'active' check (status in ('active','inactive')),
  version        int not null,
  name_search    text generated always as (immutable_unaccent(name)) stored,
  unique (id, org_id)
);
-- único (org_id, name_search); único (org_id, tax_id) onde há CNPJ; (org_id, status, name, id) e (org_id, name, id) para a lista

create table vehicle_workshops (               -- oficina responsável pelo veículo, em períodos
  id, org_id, vehicle_id, workshop_id,         -- FKs compostas para vehicles (id, org_id) e workshops (id, org_id)
  during       tstzrange not null,             -- início fechado, fim aberto = período atual
  version      int not null check (version > 0),          -- numeração por veículo
  recorded_by  uuid not null references actors(id),
  canceled_at, canceled_by,                    -- juntos ou nenhum
  started_at, ended_at, is_current             -- geradas de during e canceled_at
  exclude using gist (vehicle_id with =, during with &&) where (canceled_at is null)
);
-- único (vehicle_id, version); único (vehicle_id) where is_current; (org_id, workshop_id, vehicle_id) where is_current; (org_id, vehicle_id, started_at desc, id desc)

create table vehicle_reserve_periods (         -- veículo parado de propósito na reserva da base de casa
  -- mesmas colunas, restrições e índices de vehicle_workshops, sem workshop_id
);
```

- **Só o nome é obrigatório** no cadastro de oficina, como em Transportadoras. Busca sem acento por `name_search` (ou pelo CNPJ quando o termo tem 3 dígitos ou mais), lista por cursor com Ativas, Inativas e Todas. Desativar é recusado (`WORKSHOP_HAS_VEHICLES`) enquanto a oficina mantém algum veículo.
- **Oficina própria e "fora da reserva" são a ausência de período aberto.** Trocar para a oficina própria ou tirar da reserva só fecha o período atual.
- **O período só fecha ou é cancelado** (gatilho `vehicle_period_guard`, `VEHICLE_PERIOD_IMMUTABLE`). A troca a partir de uma data fecha o atual na véspera e abre o próximo; troca no mesmo dia em que o atual começou cancela o atual (`canceled_at`, `canceled_by`) em vez de deixar um período vazio. Data antes do início do atual (`VEHICLE_PERIOD_START_BEFORE_CURRENT`) ou no futuro (`VEHICLE_PERIOD_START_IN_FUTURE`) é recusada (AST-23).
- **Escrita condicional:** o cliente manda a `version` que leu (0 sem período); outra pessoa antes dele vira 409 `VEHICLE_PERIOD_CHANGED_CONCURRENTLY`.
- Rotas: `GET /vehicles/:id/operation` (`vehicle.view`: oficina e reserva com histórico, base de casa e quantos estão na reserva dela); `POST /vehicles/:id/workshop` `{ workshopId?, from, version }` e `POST /vehicles/:id/reserve` `{ inReserve, from, version }`, com `indicator.goal_manage`. Cadastro: `POST /workshops`, `/workshops/:id/edit`, `/deactivate`, `/reactivate` com `workshop.manage`; `GET /workshops`, `/workshops/counts`, `/workshops/:id` com `vehicle.view`.
- Eventos no outbox: `vehicle.workshop_changed` (`vehicleId`, `fromWorkshopId`, `toWorkshopId`, `since`) e `vehicle.reserve_changed` (`vehicleId`, `inReserve`, `since`), consumidos pelos fatos do Analytics.
- A lista de veículos filtra por oficina (`workshopId`) e pela reserva de uma base (`reserveBaseId`: período de reserva atual e base de casa atual).

## Portaria

`gate_entries` (0079): base, veículo da frota **ou** placa de fora (com transportadora e km opcionais), conjunto visto atrás do cavalo e o que se viu do engate (`confirmed`, `changed`, `not_checked`), autor e hora do servidor. Só insert. O km de veículo da frota é uma leitura em `meter_readings` com `source = 'gate'` e `gate_entry_id`; o de veículo de fora fica na entrada (não há medidor). Engate visto diferente refaz o engate antes da leitura, pelos comandos do conjunto. A entrada dá base de casa (`reason = 'backfill'`) a quem não tinha.

## Bases, boxes e vínculos

```sql
create table bases (
  id            uuid primary key,
  org_id        uuid not null references organizations(id),
  name          text not null,
  city          text,
  timezone      text,                          -- se diferente da organização
  unique (org_id, name)
);

create table boxes (
  id            uuid primary key,
  org_id        uuid not null references organizations(id),
  base_id       uuid not null references bases(id),        -- AST-9
  name          text not null,
  active        boolean not null default true,
  unique (base_id, name)
);

create table vehicle_links (                   -- o mesmo caminhão no dono e numa oficina de outra organização
  id              uuid primary key,
  owner_org_id    uuid not null references organizations(id),
  owner_vehicle_id uuid not null references vehicles(id),
  linked_org_id   uuid not null references organizations(id),
  linked_vehicle_id uuid not null references vehicles(id),
  created_at      timestamptz not null default now(),
  unique (linked_org_id, linked_vehicle_id)
);
```

A oficina cadastra o que atende; quando existe concessão ou solicitação, os dois cadastros são ligados por placa e chassi, e o dono enxerga pelo vínculo o que foi compartilhado. Ninguém edita o cadastro do outro.

## Invariantes garantidos aqui

AST-1, AST-2, AST-5 a AST-12, AST-23, ECO-1, ECO-7.

## Decidido em 26/09/2026

- **Transportadoras são um cadastro da organização** (`carriers`), como no v1: nome, CNPJ, gerente, telefone, e-mail, situação. O operador do veículo aponta para esse cadastro, nunca para texto solto, porque "por transportadora" é filtro dos indicadores. Quando a transportadora também é cliente, `linked_org_id` liga os dois. O centro de custo padrão do v1 fica para o Rateio.
- **Transportadora do veículo, decidido pela arquiteta em 26/09/2026 ([mockup](pathname:///mockups/truck/transportadoras/index.html)):**
  - Define-se no cavalo e no caminhão; carreta e dolly herdam pelo engate e só têm período próprio quando estão soltos.
  - Trocar de transportadora abre um período novo a partir de uma data e fecha o atual na véspera; data anterior ao início do período atual é recusada. Mexer no passado é a ação "Corrigir histórico", com a permissão `carrier_history.correct`, motivo obrigatório e registro de quem mudou (o custo por transportadora de um mês pode já ter sido usado para cobrar).
  - Desativar uma transportadora com veículos rodando é bloqueado, com o atalho para esses veículos.
  - Ligação com a organização da transportadora no Facter é por pedido e aceite ("Aguardando" até a outra aceitar), para ninguém descobrir pelo CNPJ quem usa o Facter. Entra com o módulo Ecossistema (fase 3); até lá o cadastro não tem ligação.
  - Definir a transportadora de vários veículos de uma vez (troca de contrato): seleção de linhas na lista de Veículos e a barra flutuante de ações em lote do DS (`FloatingBar`, como a das solicitações de peças do v1), "14 selecionados · Definir transportadora", com a mesma data para todos. Vem depois da primeira entrega.
  - No menu, item próprio só quando existe ao menos uma transportadora; antes disso, o cadastro começa pelo ⋮ do veículo ("Definir transportadora").
- **Número de frota com série:** cavalos e caminhões numa série, conjuntos em outra, por organização (tabela `sequences`); "Gerar" sugere o próximo livre e só grava ao salvar. Número de frota é único entre os ativos de cada série. Carreta e dolly usam o número do conjunto. O conjunto pode ter o mesmo número do cavalo (empresa que não troca carreta: "Frota 812") ou um próprio (empresa que troca: "812 · C-318"); ao engatar, "Gerar" sugere o número do cavalo. Decidido pela arquiteta em 26/09/2026: aceitar os dois.

- `fleet_code` na unidade tratora e nos conjuntos: a oficina chama os dois por número.
- A organização pode criar tipos de conjunto próprios, além dos do sistema.

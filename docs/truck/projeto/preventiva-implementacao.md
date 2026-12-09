---
title: "Preventiva: plano de implementação"
sidebar_label: Preventiva (implementação)
sidebar_position: 1.6
tags: [truck, preventiva, planejamento, implementacao, km, plano]
---

# Preventiva: plano de implementação

Escrito em 29/11/2026, depois da aprovação dos dois mockups da preventiva. Junta a [proposta de planejamento de manutenção](../produto/propostas/planejamento-de-manutencao.md), a [posição no serviço](../produto/propostas/posicao-no-servico.md) (aprovada), o [kit de peças por tipo de serviço](../produto/propostas/service-parts-kit.mdx), a [OS por conjunto](../produto/propostas/os-por-conjunto.md), o schema v2 e o código do `facter-truck` em 29/11/2026 (branch `integ/local-work`, última migration `0053_work_order_search`). Nenhuma linha de código foi escrita para este plano.

Marcas usadas no texto: **(suposição)** é algo que o mockup ou a proposta não dizem e que eu assumi para fechar o desenho; **(decisão aberta n)** remete à seção 2.

## 1. Escopo e fonte da verdade

### Os mockups aprovados

| Mockup | Documento | Canvas | O que cobre |
| --- | --- | --- | --- |
| Agenda da preventiva | [/telas/truck/preventiva-agenda](/telas/truck/preventiva-agenda) | [canvas](/telas/truck/preventiva-agenda/canvas) | Quadro (A agendar, Agendada, Na oficina, Feita 7 dias), lista, calendário (5 semanas, mês, semana), por serviço; gaveta do conjunto (incluir na OS, adiar, juntar na mesma parada, desfazer); marcar dia com horas livres; km a conferir; todos os estados, estresse, celular, tablet e escuro |
| Planos de preventiva | [/telas/truck/preventiva-planos](/telas/truck/preventiva-planos) | [canvas](/telas/truck/preventiva-planos/canvas) | Lista de planos com cobertura, primeira vez (sugeridos com e sem histórico), novo plano (o que cobre, como começar), editor, preventiva (quando fazer, aviso, serviços, obrigatório, inclui outra), serviço e posição na planta, conferir e salvar, versão nova, conflito, exceção, arquivar, avulsa, registrar km, portaria, plano no veículo, SAP, estados |

Fluxos ligados, já desenhados: [De onde vem a peça](/telas/truck/pecas-do-servico) (quantidade por posição), [OS por conjunto](/telas/truck/os-conjunto) (frentes, km do cavalo na entrada, tela 5 da posição) e [Detalhe do veículo](/telas/truck/veiculo-detalhe) (opção C, onde entra a aba Preventiva).

Os dois mockups leem o mesmo dado (`static/mockups/truck/_data/preventiva.js`: Base Curitiba, hoje qui 26/11/2026, 118 veículos, 6 planos, 17 cartões). Os testes de tela usam esse mesmo cenário como fixture, para os números da tela codada baterem com os do mockup.

### Regra

**A tela codada bate com o mockup aprovado** ([interface-e-ux, seção 1](../engenharia/padroes/interface-e-ux.md)). Cada fatia abaixo lista os quadros do canvas que ela entrega; a fatia só fecha quando cada quadro listado existe no app com o mesmo componente, o mesmo texto e o mesmo estado. Mudou alguma coisa depois daqui, atualiza o mockup antes do código. Os pontos onde o código hoje não consegue entregar o que o mockup mostra estão na seção 8 e precisam de resposta antes da fatia correspondente.

### Vocabulário (decidido em 29/11/2026)

| Na tela | No código | O que é |
| --- | --- | --- |
| Plano | `maintenance_plan` | A regra para um alvo (modelo de conjunto, modelo, tipo de veículo), versionada |
| Preventiva | `plan_preventive` | Um item do plano: nome da empresa ("Preventiva 20 mil"), gatilhos, aviso, serviços; vale para um papel de veículo (cavalo, cada carreta, dolly, caminhão) |
| Serviços e peças | `plan_preventive_service` + kit do tipo de serviço | O que se faz e o que se gasta, com a posição |
| Regra em português | gerada dos dados | "a cada 20 mil km ou 3 meses, o que vier primeiro" |
| Vencida, Esta semana, Próximas, Sem km | `overdue`, `this_week`, `upcoming`, `no_km` | Situação do vencimento |
| A agendar, Agendada, Na oficina, Feita | `to_schedule`, `scheduled`, `in_shop`, `done` | Etapa do cartão no quadro |
| Marcar dia | `preventive_visit` | Dia e hora planejados na oficina para um conjunto ou veículo |
| Adiar | `preventive_deferral` | Fica para depois, com motivo e quando lembrar |
| Juntar na mesma parada | janela de antecipação | O que vence perto entra junto na mesma OS |
| Preventiva avulsa | visita sem gatilho | Uma vez, para um veículo ou conjunto |
| Km a conferir | `meter_readings.review_state = 'needs_review'` | Leitura com salto estranho, sem efeito até alguém conferir |
| Portaria | `gate_entries` | Registro de chegada com km e carretas engatadas |

"Pacote" não aparece na tela; no modo SAP o código do SAP aparece ao lado ("pacote 10000KM no SAP"). Nenhuma letra ou código interno na tela.

### Fora deste plano

Telemetria (Sascar, Autotrac, Cobli) e conformidade (atrasou, adiantou, vida útil gasta) ficam no Analytics, pilar Prevenção. Ver seção 8.

## 2. Decisões que travavam código

**Aprovadas em 29/11/2026 pela dona do produto, todas no padrão recomendado abaixo.** São as cinco da seção "Para decidir" do mockup de planos.

| # | Decisão | Padrão recomendado | Trava |
| --- | --- | --- | --- |
| 1 | **Um plano por veículo** e a precedência quando um veículo cabe em dois; o que acontece na troca de conjunto | Um plano por veículo, sempre (PRV-3). Precedência **modelo de conjunto > modelo > tipo de veículo**; o salvar mostra quem muda de plano. A carreta segue o plano do conjunto em que ocupa uma posição (`trailer_set_slots`). O cavalo segue o plano do conjunto engatado e **continua nele ao desengatar**, até engatar num conjunto de outro modelo (evita o plano trocar a cada viagem solta). Ao trocar de plano, cada serviço da preventiva nova parte do último serviço do mesmo tipo e posição no histórico do veículo (mesma regra da decisão 3) | 2.15 (impacto "quem muda de plano") e 2.16 (atribuição) |
| 2 | **Uma ou duas janelas**: o "avisa antes" serve para aparecer na agenda e para juntar na parada, ou são dois números | **Janela única por preventiva** ("Avisa 3 mil km ou 10 dias antes": aparece na agenda e pode entrar junto). A linha "Juntar na mesma parada" do resumo do plano fica como liga e desliga do plano inteiro; o valor que ela mostra passa a ser o padrão das preventivas novas. Se aprovado assim, a linha do resumo no mockup muda antes da 2.15 (hoje ela edita "Até 3 mil km ou 10 dias antes" como regra própria) | 2.15 (colunas da versão) e 2.19 (o que cabe na parada) |
| 3 | **De onde começa a contar** num plano novo | **Do último serviço feito no histórico** (serviço concluído do mesmo tipo e posição, com data e km da conclusão); sem histórico, do km e da data de hoje. A confirmação mostra "5 sem histórico começam do km de hoje" e o "Mudar" permite "km de hoje para todos" | 2.15 (salvar) e 2.16 (primeiro ciclo) |
| 4 | **Preventiva avulsa** de uma preventiva do plano reinicia a contagem dela? | **Reinicia**, como o mockup já diz ("Feita, a contagem da preventiva recomeça"). "Serviços soltos" não mexem no plano | 2.18 (avulsa) e 2.16 |
| 5 | **Obrigatório** (cronotacógrafo, CIPP) no mesmo plano ou num cadastro de documentos | **No mesmo plano**, como preventiva com gatilho de certificado ("a cada 2 anos, com certificado"), selo "Obrigatório" na agenda e na OS, e o número do certificado pedido ao concluir. O cadastro de documentos à parte fica para quando o Analytics de conformidade pedir | 2.23 (e o tipo de gatilho `certificate` já nasce na 2.15) |
| 6 | **Base do veículo** (decidida em 30/11/2026, depois da 2.17): o cadastro não tinha base, e a agenda e a capacidade são por base | **Base de casa no veículo**, opcional, mudada no cadastro por quem tem `vehicle.manage`, guardada como períodos (troca é fato com quem e quando; histórico não se apaga). A migração preenche pela base da última OS (e, quando existir, da última entrada na portaria). Veículo nunca visto fica "Sem base" e aparece num filtro para atribuir. OS em outra base usa a base da OS naquela passagem, sem mudar a base de casa. O cartão da agenda usa a base da OS aberta e, sem OS, a base de casa | 2.17, 2.18, 2.20 |
| 7 | **Papel de portaria** (decidida em 02/12/2026) | Papel de sistema **Portaria** (`gate_keeper`): `vehicle.view` na empresa e `meter.record` na base, mais "Quero isso". Migration 0080 | Matriz de permissões e teste rota × papel |
| 8 | **Capacidade da oficina** (decidida em 02/12/2026) | Por ora **toda base usa os turnos da empresa** (o turno não tem base) e a capacidade do dia **fica fixa na primeira marcação**; mudar turno ou box depois não muda dias já marcados. Limitação registrada no [débito técnico](./debito-tecnico.md) | PRV-11 |
| 9 | **Sem sinal** na gaveta e na portaria (decidida em 02/12/2026) | **Espera a fila local da 2.9**; até lá as telas não mostram o estado "Sem sinal" | — |

## 3. Modelo de dados

### 3.1 O que já existe e o que falta (código em 29/11/2026)

| Peça | Situação | Onde |
| --- | --- | --- |
| `vehicles` (tipo, placa, frota, marca e modelo em texto, `body_type`) | Existe; **sem** `has_odometer` e sem catálogo de modelos | `schema.prisma`, migrations 0004/0040/0041 |
| `vehicle_axles`, `wheel_positions` | Existem (eixo por número, função, rodado duplo; posição por eixo, lado e encaixe) | 0042, 0028 |
| `trailer_set_types`, `trailer_sets`, `trailer_set_slots`, `couplings` (`start_meter`/`end_meter`) | Existem, com exclusões de período (AST-7, AST-10) | 0039 |
| `work_orders` (`kind = 'preventive'` e `origin = 'preventive'` já previstos nos checks), `work_order_vehicles` (frentes, `entry_reading_id` nulo esperando leituras, `entry_km`) | Existem | 0030, 0051 |
| `work_order_services` | Existe, **sem posição** e sem origem | 0036 |
| Sessões e designações | Existem (`work_order_service_assignments`, `work_sessions`); a 2.4 ainda aparece ⬜ no plano, mas o código já tem iniciar, pausar e concluir | 0037, 0038 |
| `service_types.location_kinds text[]` | Existe (`none, vehicle, side, directional, axle, wheel, structural`) | 0013 e seguintes |
| `part_kits` (kit com nome, peças e serviços, [ADR-023](../engenharia/adrs/adr-023-kit-de-pecas-com-nome.md)) | Existe no contexto `stock` (`part-kits`), quantidade fixa; substituiu `service_type_parts` | 0088, 0089 |
| `part_requests` | Existe | 0039 |
| `shifts`, `shift_segments`, `boxes` por base | Existem; turno **sem base** | 0009, 0033 |
| `meter_readings`, `meter_installs` | **Não existem** (só no schema v2) | |
| Outbox, fila, worker, jobs com trava | **Não existem** (task 1.6 ⬜) | |
| `external_refs`, `data_ownership` | **Não existem** (só no schema v2) | |
| Permissões `meter.record` e `meter.correct` | Existem no catálogo (`permissions.ts`), sem rota | |

Todas as tabelas novas seguem o padrão do repositório: `org_id not null` com FK, RLS habilitado e forçado com `org_id = app_current_org()`, `unique (id, org_id)` e **FKs compostas `(x_id, org_id)`** para nenhuma linha apontar para outra organização, `on delete restrict`, `timestamptz` do servidor, quantidade `numeric(14,4)`, km `numeric(12,1)` (como `couplings` e `entry_km`), `version` em todo agregado, fatos só com insert (gatilho que recusa `update`/`delete`, como em checklists), períodos em `tstzrange` com `started_at`/`ended_at`/`is_current` gerados (padrão da 0039), busca por coluna `*_search` com `immutable_unaccent` (padrão da 0025). O SQL abaixo é o desenho; cada migration o detalha com comentário em inglês.

### 3.2 Km confiável (P0, contexto `assets`)

**Entregue em 29/11/2026 (API, migration `0067_meter_readings`).** Três ajustes ao desenho abaixo, registrados no [schema de ativos](../engenharia/schema-v2/ativos.md#hodômetro-e-horímetro): a leitura não guarda `work_order_vehicle_id` (a OS aponta para a leitura, para `assets` não depender de `maintenance`); `source = 'gate'` e `gate_entry_id` entram com a portaria (2.20), quando a tabela existir para a FK; o limite de 1.500 km por dia é fixo até existir configuração da empresa.

```sql
-- Um medidor físico instalado num veículo. Troca de painel é um medidor novo (AST-5), nunca uma correção.
create table meter_installs (
  id                   uuid primary key,
  org_id               uuid not null references organizations(id),
  vehicle_id           uuid not null,
  kind                 text not null check (kind in ('odometer','hourmeter','hubodometer')),
  reason               text not null check (reason in ('initial','panel_swap','meter_swap')),
  initial_value        numeric(12,1) not null check (initial_value >= 0),
  previous_final_value numeric(12,1) check (previous_final_value >= 0),   -- última leitura do medidor retirado
  during               tstzrange not null check (not isempty(during)),
  started_at           timestamptz generated always as (lower(during)) stored,
  is_current           boolean generated always as (upper_inf(during)) stored,
  recorded_by          uuid not null references actors(id),
  recorded_at          timestamptz not null default now(),
  unique (id, org_id),
  unique (id, vehicle_id, org_id),                                         -- alvo da FK composta das leituras
  foreign key (vehicle_id, org_id) references vehicles(id, org_id),
  check ((reason = 'initial') = (previous_final_value is null)),
  exclude using gist (vehicle_id with =, kind with =, during with &&)      -- AST-6: um medidor por tipo por vez
);

-- A leitura é um fato. Nunca muda; correção é leitura nova com correction_of (AST-5, AST-17).
create table meter_readings (
  id                 uuid primary key,
  org_id             uuid not null references organizations(id),
  vehicle_id         uuid not null,
  meter_install_id   uuid not null,
  value              numeric(12,1) not null check (value >= 0),
  read_at            timestamptz not null,               -- relógio do servidor; ajuste só por importação com autor
  source             text not null check (source in ('gate','work_order','manual','import','sap','telematics')),
  gate_entry_id      uuid,                               -- FK composta quando source = 'gate'
  work_order_vehicle_id uuid,                            -- FK composta quando source = 'work_order' (km de entrada da frente)
  review_state       text not null check (review_state in ('valid','needs_review')),   -- classificado na gravação
  review_reason      text check (review_reason in ('jump_ahead','below_previous')),
  expected_value     numeric(12,1),                      -- "esperado perto de 412.400": guardado para a fila mostrar
  correction_of      uuid,
  recorded_by        uuid not null references actors(id),
  recorded_at        timestamptz not null default now(),
  unique (id, org_id),
  unique (id, meter_install_id, org_id),
  foreign key (meter_install_id, vehicle_id, org_id) references meter_installs(id, vehicle_id, org_id),
  foreign key (correction_of, meter_install_id, org_id) references meter_readings(id, meter_install_id, org_id),  -- correção no mesmo medidor
  check ((review_state = 'needs_review') = (review_reason is not null)),
  check ((source = 'gate') = (gate_entry_id is not null)),
  check ((source = 'work_order') = (work_order_vehicle_id is not null)),
  check (correction_of is null or correction_of <> id)
);
create index meter_readings_install_read_idx on meter_readings (org_id, meter_install_id, read_at desc, id desc);
create index meter_readings_review_queue_idx on meter_readings (org_id, recorded_at desc, id desc) where review_state = 'needs_review';
create unique index meter_readings_one_correction_idx on meter_readings (correction_of) where correction_of is not null;

-- Quem conferiu a leitura estranha. Uma revisão por leitura (AST-18): dois gestores ao mesmo tempo, um recebe 409.
create table meter_reading_reviews (
  id                 uuid primary key,
  org_id             uuid not null references organizations(id),
  reading_id         uuid not null,
  decision           text not null check (decision in ('confirmed','corrected')),
  correction_id      uuid,                               -- a leitura nova, quando corrigida
  reviewed_by        uuid not null references actors(id),
  reviewed_at        timestamptz not null default now(),
  unique (org_id, reading_id),
  foreign key (reading_id, org_id) references meter_readings(id, org_id),
  foreign key (correction_id, org_id) references meter_readings(id, org_id),
  check ((decision = 'corrected') = (correction_id is not null))
);
```

- **Leitura válida** é a com `review_state = 'valid'`, ou `needs_review` com revisão `confirmed`; leitura corrigida deixa de valer e vale a correção. Uma função só (`effectiveReading`) e uma view `meter_readings_effective` com essa regra; nenhum outro lugar decide.
- **Classificação na gravação** é função pura do domínio (`classifyReading(previousValid, value, readAt, kmPerDayLimit)`): acima do limite da organização por dia (padrão 1.500 km por dia, configurável) é `jump_ahead`; menor que a última válida do mesmo medidor é `below_previous`. A portaria nunca é recusada por isso: grava e segue ("Fica a conferir; a portaria segue").
- **Km de entrada da OS vira leitura:** abrir a OS e abrir uma frente grava `meter_readings` com `source = 'work_order'` e preenche `work_order_vehicles.entry_reading_id` (a coluna existe e fica nula desde a 0030). `entry_km` e `work_orders.arrival_power_unit_km` passam a ser lidos da leitura; a migration copia o histórico para leituras `import` e remove as colunas duplicadas na mesma entrega (regra "um conceito, um lugar"). **(suposição)** a cópia é segura porque ainda não há cliente real.
- **AST-13** (tratora e caminhão sempre têm hodômetro) passa a ser: cadastrar `power_unit` ou `rigid_truck` cria o `meter_install` `initial` na mesma transação; implemento só com `hubodometer`. Sem coluna `has_odometer`: o medidor instalado é o fato. A verificação diária procura tratora sem medidor.

### 3.3 Km da carreta pelo engate (P1, contexto `assets`)

**Entregue em 29/11/2026 (API, migration `0068_trailer_km`).** Ajustes ao desenho abaixo: o trecho sai de cada par de leituras seguidas que valem (não só da leitura nova), dividido pelo tempo quando o engate ou a posição mudou no meio do par; `from_reading_id` e `to_reading_id` são obrigatórios e entram na chave única (AST-20), para a confirmação de uma leitura no meio estornar o trecho longo e gravar os dois curtos; a tratora de fora fica para a 2.20, porque o engate ainda não grava placa nem km de fora. Detalhe no [schema de ativos](../engenharia/schema-v2/ativos.md).

**Decisão deste plano: fatos materializados, nunca view.** Uma view recalcularia o km de cada carreta varrendo engates e leituras a cada requisição (proibido pelo CLAUDE.md, indicadores e listas) e não daria ao SAP um valor estável para mandar como documento de medição.

```sql
-- Quanto uma carreta rodou com uma tratora, trecho por trecho. Insert-only; correção da leitura da tratora gera estorno.
create table trailer_km_segments (
  id                 uuid primary key,
  org_id             uuid not null references organizations(id),
  trailer_vehicle_id uuid not null,
  coupling_id        uuid not null,
  from_reading_id    uuid,                     -- leitura válida da tratora no começo do trecho (nula com tratora de fora)
  to_reading_id      uuid,                     -- leitura válida da tratora no fim do trecho
  km                 numeric(12,1) not null,
  during             tstzrange not null,
  reversal_of        uuid,                     -- estorno de um trecho cuja leitura foi corrigida
  recorded_at        timestamptz not null default now(),
  unique (id, org_id),
  foreign key (trailer_vehicle_id, org_id) references vehicles(id, org_id),
  foreign key (coupling_id, org_id) references couplings(id, org_id),
  foreign key (from_reading_id, org_id) references meter_readings(id, org_id),
  foreign key (to_reading_id, org_id) references meter_readings(id, org_id),
  foreign key (reversal_of, org_id) references trailer_km_segments(id, org_id),
  check (reversal_of is not null or km >= 0),
  unique nulls not distinct (org_id, trailer_vehicle_id, coupling_id, to_reading_id, reversal_of)   -- AST-20: idempotente
);
create index trailer_km_segments_trailer_idx on trailer_km_segments (org_id, trailer_vehicle_id, during);
```

- Gerado **na mesma transação** em que a leitura da tratora fica válida (gravada válida ou confirmada na fila): um trecho para cada carreta em posição no conjunto engatado (`couplings` × `trailer_set_slots` no instante da leitura). É o que a portaria mostra na hora: "As 3 carretas ganharam 480 km pelo engate". Leitura a conferir não gera trecho ("Esperam a conferência").
- Tratora de fora: um trecho no desengate, com `end_meter - start_meter` do `couplings`.
- **Km atual da carreta** = última leitura válida do hubodômetro (se tiver) + soma dos trechos depois dela. Fica numa tabela de leitura `vehicle_km_current (org_id, vehicle_id, km, as_of, km_per_day, source)` atualizada na mesma transação; a média de km por dia (projeção) sai de `daily_vehicle_facts.km` dos últimos 30 dias **(suposição: 30 dias; o mockup só mostra "640 km por dia")**.
- A aba do veículo mostra os trechos ("+2.140 km · 18/11 até hoje · com QRT4B22") e nenhum campo de digitar para a carreta.

### 3.4 Posição no serviço (P2, contexto `maintenance`)

**Entregue em 29/11/2026 (API, migration `0069_service_positions`), como decidido; detalhe no [schema de manutenção](../engenharia/schema-v2/manutencao.md#posição-no-serviço-214). O nível de posição continua em `service_types.location_kinds` (sem coluna `position_level` nova, para não haver dois lugares).** **Decidido em 29/11/2026 pela dona do produto:** (1) um serviço cobre várias posições e **cada posição tem andamento próprio** (quem fez, quando, tempo pelas sessões marcadas com a posição); o serviço só conclui quando todas as posições concluem; posição não feita volta para a agenda como preventiva feita em parte; (2) `directional` e `structural` continuam como níveis próprios; (3) a quantidade por posição fica na peça (`request_by`). Histórico de decisão abaixo.

~~Decisão aberta (29/11/2026), trava a 2.14.~~ Este desenho foi escrito sobre o código até a migration 0053. Depois dele, a 3.2.3 (não conformidade vira serviço, migrations 0059 e 0060) entregou outro modelo, já em uso nas telas de tipo de serviço, de serviços da OS e de falhas do checklist:

- `service_types.location_kinds` com sete tipos (`none`, `vehicle`, `side`, `directional`, `axle`, `wheel`, `structural`), e o serviço grava **um lugar** em colunas próprias (`axle_no`, `side`, `wheel`, `direction`, `structural_position`);
- CHK-4 revisado: "Soldar ciclista" do lado esquerdo e do direito são **dois serviços**;
- a peça já diz como o mecânico pede, por roda ou por eixo (`parts.request_by`, migration 0064).

O desenho abaixo e a [proposta aprovada](../produto/propostas/posicao-no-servico.md) (decisão 3) pedem o contrário: **um serviço cobre várias posições** ("eixo 2, os dois lados"), uma linha por posição, com vínculo ao eixo e à roda reais e fotografia; e a conversão abaixo junta `directional` e `structural` em `side`, perdendo sentido e posição estrutural já gravados.

Para decidir:

1. Um serviço com várias posições (proposta, decisão 3), ou um serviço por lugar (3.2.3 e CHK-4 como estão)?
2. `directional` e `structural` continuam como níveis próprios, ou viram `side` como está abaixo?
3. A quantidade de peça por posição fica na peça (`request_by`, como está) ou no kit (`service_type_parts.per_position`, como está abaixo)?

**Padrão recomendado:** um serviço com várias posições, como na proposta aprovada (é o que dá tempo e custo de "eixo 2, os dois lados" como um serviço só), mantendo `directional` e `structural` como níveis próprios para não perder o que já foi gravado, e a quantidade por posição na peça, que já existe. Com isso, CHK-4 passa a valer por posição (a mesma posição não entra duas vezes para o mesmo tipo na mesma falha). A troca mexe nas três telas que já usam o lugar e espera o `AxlePlan` do DS 1.47 publicado.

```sql
-- O tipo de serviço diz quanto de posição pede (posição no serviço, decisão 2). Substitui location_kinds.
alter table service_types add column position_level text not null default 'none'
  check (position_level in ('none','side','axle','axle_side','wheel'));
-- a migration converte location_kinds (side → side, axle → axle, wheel → wheel, directional/structural → side,
-- vehicle/none → none) e remove a coluna antiga na mesma entrega.

alter table work_order_services add column position_state text not null default 'not_required'
  check (position_state in ('not_required','set','vehicle_without_axles'));   -- "sem posição" registrado, nunca inventado
alter table work_order_services add constraint work_order_services_id_vehicle_org_key unique (id, vehicle_id, org_id);
alter table vehicle_axles add constraint vehicle_axles_id_vehicle_org_key unique (id, vehicle_id, org_id);

-- Uma linha por posição coberta pelo serviço, com a fotografia do dia (posição, decisão 4).
create table work_order_service_positions (
  id                    uuid primary key,
  org_id                uuid not null references organizations(id),
  work_order_service_id uuid not null,
  vehicle_id            uuid not null,
  axle_id               uuid,                    -- vínculo com o eixo real
  wheel_position_id     uuid,                    -- vínculo com a roda real (nível wheel)
  side                  text check (side in ('left','right')),
  axle_no_snapshot      smallint,                -- congelado: mudar o veículo não reescreve o histórico
  axle_function_snapshot text,
  wheel_slot_snapshot   text check (wheel_slot_snapshot in ('single','inner','outer')),
  created_at            timestamptz not null default now(),
  foreign key (work_order_service_id, vehicle_id, org_id) references work_order_services(id, vehicle_id, org_id),
  foreign key (axle_id, vehicle_id, org_id) references vehicle_axles(id, vehicle_id, org_id),   -- SVC-13: eixo do mesmo veículo
  foreign key (wheel_position_id, org_id) references wheel_positions(id, org_id),
  check (axle_id is null or axle_no_snapshot is not null),
  unique nulls not distinct (work_order_service_id, axle_no_snapshot, side, wheel_slot_snapshot)  -- SVC-14
);

-- Quantas peças por posição (kit, decisão 2 da proposta): "2 por lado", "4 por eixo", "1 por cubo".
alter table service_type_parts add column per_position text not null default 'service'
  check (per_position in ('service','side','axle','wheel'));

-- Último serviço feito por veículo, tipo e posição: base do "começa do último serviço" e do "Última 14/06 · 372.900 km".
create table service_last_done (
  org_id                uuid not null references organizations(id),
  vehicle_id            uuid not null,
  service_type_id       uuid not null,
  axle_no               smallint,
  side                  text,
  wheel_slot            text,
  completed_at          timestamptz not null,
  km                    numeric(12,1),           -- leitura de entrada da frente
  work_order_service_id uuid not null,
  primary key (org_id, vehicle_id, service_type_id, axle_no, side, wheel_slot)   -- nulls not distinct via índice único
);
```

- A coerência entre `position_level` e as colunas preenchidas (side sem eixo, axle sem lado, axle_side com os dois, wheel com a roda) é validada no domínio (`ServicePosition.of(level, picked)`) e por um gatilho que lê o nível congelado do serviço; o gatilho também recusa `update` no snapshot.
- `service_last_done` é estado derivado, atualizado pela mesma função na transação que conclui o serviço (SVC-1), nunca escrito à mão.
- **Coordenação com checklists 3.2.3:** o lugar da falha (CHK-4) usa a mesma escala; a troca de `location_kinds` por `position_level` acontece uma vez, na 2.14, com os testes de CHK-4 rodando juntos.

### 3.5 Planos (P3, contexto novo `preventive`)

A preventiva é módulo contratável ("Gestão avançada", [módulos e planos](../produto/modulos-e-planos.md)): vira **contexto próprio** `modules/preventive`, ligado por **entitlement** ([padrões de arquitetura](../../padroes/arquitetura.md)), conversando com `assets` e `maintenance` só pelas portas públicas e por evento. Registrar no **ADR-020** (contexto preventivo e transação compartilhada entre contextos, seção 4.2).

```sql
create table maintenance_plans (
  id                 uuid primary key,
  org_id             uuid not null references organizations(id),
  name               text not null check (length(btrim(name)) between 1 and 160),
  name_search        text generated always as (immutable_unaccent(lower(name))) stored,
  target_kind        text not null check (target_kind in ('set_type','vehicle_model','vehicle_type')),
  -- modelo de conjunto: tipo de conjunto e, opcionalmente, a carroceria das carretas ("Bitrem florestal")
  trailer_set_type_id uuid,
  set_body_type      text,
  -- modelo: marca e modelo como estão no cadastro ("Volvo FMX 500"), normalizados
  model_key          text,
  -- tipo de veículo: tipo do CTB, tração e carroceria ("Cavalo 6×4", "Carreta graneleira 3 eixos")
  vehicle_kind       text check (vehicle_kind in ('power_unit','rigid_truck','semi_trailer','full_trailer','dolly')),
  axle_count         smallint check (axle_count between 1 and 9),
  drive_layout       text,                       -- '4x2','6x2','6x4','8x4'
  body_type          text,
  target_key         text not null,              -- chave normalizada do alvo, para a unicidade abaixo
  owner_system       text not null default 'truck' check (owner_system in ('truck','sap')),
  status             text not null check (status in ('active','archived')),
  current_version_id uuid,                       -- FK diferida para a última versão publicada
  archived_at        timestamptz,
  archived_by        uuid references actors(id),
  created_by         uuid not null references actors(id),
  created_at         timestamptz not null default now(),
  version            int not null default 0,
  unique (id, org_id),
  foreign key (trailer_set_type_id) references trailer_set_types(id),
  check (target_kind <> 'set_type' or trailer_set_type_id is not null),
  check (target_kind <> 'vehicle_model' or model_key is not null),
  check (target_kind <> 'vehicle_type' or vehicle_kind is not null),
  check ((status = 'archived') = (archived_at is not null))
);
create unique index maintenance_plans_one_per_target_idx on maintenance_plans (org_id, target_kind, target_key) where status = 'active';  -- PRV-2
create index maintenance_plans_list_idx on maintenance_plans (org_id, status, target_kind, name_search, id);

-- Cada salvar publica uma versão. Versão publicada não muda (PRV-1, gatilho como CHK-1).
create table maintenance_plan_versions (
  id                 uuid primary key,
  org_id             uuid not null references organizations(id),
  plan_id            uuid not null,
  number             int not null check (number >= 1),
  based_on_number    int,                         -- a versão sobre a qual o rascunho foi feito
  join_enabled       boolean not null,            -- "Juntar na mesma parada" ligado (decisão aberta 2)
  start_basis        text not null check (start_basis in ('history','today')),   -- decisão aberta 3, escolhida no salvar
  published_by       uuid not null references actors(id),
  published_at       timestamptz not null default now(),
  unique (id, org_id),
  unique (org_id, plan_id, number),
  foreign key (plan_id, org_id) references maintenance_plans(id, org_id)
);

create table plan_preventives (
  id                 uuid primary key,
  org_id             uuid not null references organizations(id),
  plan_version_id    uuid not null,
  lineage_key        uuid not null,               -- a mesma preventiva atravessa versões com a mesma chave: a contagem continua
  vehicle_role       text not null check (vehicle_role in ('power_unit','trailer','dolly','vehicle')),  -- "Cavalo", "Cada carreta", "Dolly", "Caminhão"
  name               text not null check (length(btrim(name)) between 1 and 120),
  warn_km            numeric(12,1) check (warn_km > 0),       -- "Avisa 2 mil km ou 7 dias antes"
  warn_days          int check (warn_days > 0),
  warn_hours         numeric(10,1) check (warn_hours > 0),
  includes_lineage_key uuid,                      -- "Inclui outra preventiva": a incluída conta como feita (PRV-15)
  mandatory          boolean not null default false,         -- selo "Obrigatório" (decisão aberta 5)
  sort_order         smallint not null,
  unique (id, org_id),
  unique (org_id, plan_version_id, lineage_key),
  foreign key (plan_version_id, org_id) references maintenance_plan_versions(id, org_id),
  check (includes_lineage_key is null or includes_lineage_key <> lineage_key)
);

-- Gatilhos: "o que vier primeiro" entre as linhas (OU). Um de cada tipo por preventiva.
create table plan_preventive_triggers (
  id                 uuid primary key,
  org_id             uuid not null references organizations(id),
  plan_preventive_id uuid not null,
  kind               text not null check (kind in ('km','days','engine_hours','calendar','certificate')),
  every_km           numeric(12,1) check (every_km > 0),
  every_days         int check (every_days > 0),
  every_hours        numeric(10,1) check (every_hours > 0),
  calendar_month     smallint check (calendar_month between 1 and 12),   -- "todo ano em outubro"
  calendar_day       smallint check (calendar_day between 1 and 28),     -- "no dia 1º"
  certificate_months smallint check (certificate_months between 1 and 120),  -- "ele vale 2 anos"
  unique (org_id, plan_preventive_id, kind),
  foreign key (plan_preventive_id, org_id) references plan_preventives(id, org_id),
  check (
    (kind = 'km'           and num_nonnulls(every_km) = 1 and num_nonnulls(every_days, every_hours, calendar_month, certificate_months) = 0) or
    (kind = 'days'         and num_nonnulls(every_days) = 1 and num_nonnulls(every_km, every_hours, calendar_month, certificate_months) = 0) or
    (kind = 'engine_hours' and num_nonnulls(every_hours) = 1 and num_nonnulls(every_km, every_days, calendar_month, certificate_months) = 0) or
    (kind = 'calendar'     and num_nonnulls(calendar_month, calendar_day) = 2 and num_nonnulls(every_km, every_days, every_hours, certificate_months) = 0) or
    (kind = 'certificate'  and num_nonnulls(certificate_months) = 1 and num_nonnulls(every_km, every_days, every_hours, calendar_month) = 0)
  )
);

create table plan_preventive_services (
  id                 uuid primary key,
  org_id             uuid not null references organizations(id),
  plan_preventive_id uuid not null,
  service_type_id    uuid not null,
  position_scope     text not null check (position_scope in ('none','all','listed')),   -- "Sem posição", "todas as rodas", "eixos 1 a 3"
  estimated_minutes  int not null check (estimated_minutes between 1 and 1440),          -- "leva 1 h 10"
  sort_order         smallint not null,
  unique (id, org_id),
  unique (org_id, plan_preventive_id, service_type_id),
  foreign key (plan_preventive_id, org_id) references plan_preventives(id, org_id),
  foreign key (service_type_id, org_id) references service_types(id, org_id)
);

-- Posição relativa ao desenho do alvo ("eixo 2, lado esquerdo"); vira posição real na OS.
create table plan_service_positions (
  id                 uuid primary key,
  org_id             uuid not null references organizations(id),
  plan_preventive_service_id uuid not null,
  axle_no            smallint not null check (axle_no between 1 and 9),
  side               text check (side in ('left','right')),
  wheel_slot         text check (wheel_slot in ('single','inner','outer')),
  foreign key (plan_preventive_service_id, org_id) references plan_preventive_services(id, org_id),
  unique nulls not distinct (plan_preventive_service_id, axle_no, side, wheel_slot)
);

-- "Nova exceção": outro intervalo ou não fazer, para um veículo e uma preventiva, com motivo.
create table plan_exceptions (
  id                 uuid primary key,
  org_id             uuid not null references organizations(id),
  plan_id            uuid not null,
  vehicle_id         uuid not null,
  lineage_key        uuid not null,
  kind               text not null check (kind in ('other_interval','skip')),
  every_km           numeric(12,1) check (every_km > 0),
  every_days         int check (every_days > 0),
  every_hours        numeric(10,1) check (every_hours > 0),
  reason             text not null check (length(btrim(reason)) between 1 and 200),   -- PRV-14
  created_by         uuid not null references actors(id),
  created_at         timestamptz not null default now(),
  revoked_at         timestamptz,
  revoked_by         uuid references actors(id),
  unique (id, org_id),
  foreign key (plan_id, org_id) references maintenance_plans(id, org_id),
  foreign key (vehicle_id, org_id) references vehicles(id, org_id),
  check ((kind = 'skip') = (num_nonnulls(every_km, every_days, every_hours) = 0)),
  check ((revoked_at is null) = (revoked_by is null))
);
create unique index plan_exceptions_active_idx on plan_exceptions (org_id, plan_id, vehicle_id, lineage_key) where revoked_at is null;

-- Qual plano cada veículo segue, em que período (decisão aberta 1). Resolvido pelo sistema, nunca digitado.
create table vehicle_plan_assignments (
  id                 uuid primary key,
  org_id             uuid not null references organizations(id),
  vehicle_id         uuid not null,
  plan_id            uuid not null,
  via                text not null check (via in ('set_type','vehicle_model','vehicle_type')),
  trailer_set_id     uuid,                        -- o conjunto que trouxe o plano, quando via = set_type
  during             tstzrange not null check (not isempty(during)),
  is_current         boolean generated always as (upper_inf(during)) stored,
  reason             text not null check (reason in ('plan_published','plan_archived','coupling_changed','slot_changed','vehicle_changed')),
  recorded_at        timestamptz not null default now(),
  foreign key (vehicle_id, org_id) references vehicles(id, org_id),
  foreign key (plan_id, org_id) references maintenance_plans(id, org_id),
  exclude using gist (vehicle_id with =, during with &&)          -- PRV-3: um plano por veículo por vez
);
create index vehicle_plan_assignments_plan_current_idx on vehicle_plan_assignments (org_id, plan_id, vehicle_id) where is_current;
```

- **Rascunho fica no aparelho**, como nos modelos de checklist (3.2.1): o mockup mostra "O rascunho fica guardado neste computador" e "O rascunho não foi salvo". O servidor só conhece versões publicadas. Salvar é um comando que publica a versão inteira sobre `based_on_number`; se outra pessoa publicou antes, 409 com a diferença (seção 4).
- **Regras do domínio da versão** (função pura `PlanVersion.validate`, com teste unitário): toda preventiva tem ao menos um gatilho e um serviço (PRV-4); "inclui outra" aponta para uma preventiva da mesma versão, do mesmo papel de veículo, sem ciclo e no máximo um nível de cada vez (PRV-5); posição listada existe no desenho do alvo (eixos do tipo de conjunto ou do tipo de veículo); carreta não tem gatilho de horas de motor; o gatilho "Data no calendário" não combina com "a cada" dias no mesmo item (como no mockup, que esconde as opções que não cabem). A versão inteira é gravada em uma transação, com `insert ... select` por lote (nada de laço com `await`).
- **Plano do SAP** tem `owner_system = 'sap'`; o domínio recusa qualquer comando de edição (PRV-13) e o código do SAP fica em `external_refs` (`entity = 'maintenance_plan'` e `'plan_preventive'`, que dão o "plano 31207 no SAP" e o "pacote 20000KM no SAP").
- **Modelo e tipo de veículo** como alvo **(suposição)**: o cadastro não tem catálogo de modelos; o alvo "modelo" usa a marca e o modelo normalizados (coluna gerada `vehicles.model_key = immutable_unaccent(lower(brand || ' ' || model))`, com índice), e o alvo "tipo" usa tipo do CTB, número de eixos e tração (de `vehicle_axles`) e carroceria. Se a empresa escrever o modelo de dois jeitos, aparecem dois modelos; o importador da 1.12 normaliza.

### 3.6 Vencimento (P3, contexto `preventive`)

A unidade que conta é a **linha da preventiva no veículo**: veículo + `lineage_key` + tipo de serviço. É o que permite "OS feita em parte": o que foi feito recomeça a contar, o que faltou continua vencido (PRV-16). A preventiva na tela é o agrupamento das suas linhas.

```sql
-- Um ciclo por linha da preventiva no veículo. Chave natural: rodar duas vezes não cria nada a mais (PRV-6).
create table preventive_cycles (
  id                 uuid primary key,
  org_id             uuid not null references organizations(id),
  vehicle_id         uuid not null,
  plan_id            uuid not null,
  lineage_key        uuid not null,
  service_type_id    uuid not null,
  cycle_no           int not null check (cycle_no >= 1),
  opened_by_version_id uuid not null,
  start_at           timestamptz not null,       -- data em que o serviço anterior foi concluído (ou hoje)
  start_km           numeric(12,1),
  start_hours        numeric(10,1),
  start_basis        text not null check (start_basis in ('completion','history','today','one_off','nested')),
  start_work_order_service_id uuid,               -- o serviço cuja conclusão abriu este ciclo
  closed_at          timestamptz,
  close_reason       text check (close_reason in ('completed','nested_completed','plan_left','exception_skip')),
  closed_by_work_order_service_id uuid,
  version            int not null default 0,
  unique (id, org_id),
  unique (org_id, vehicle_id, lineage_key, service_type_id, cycle_no),
  foreign key (vehicle_id, org_id) references vehicles(id, org_id),
  foreign key (plan_id, org_id) references maintenance_plans(id, org_id),
  foreign key (opened_by_version_id, org_id) references maintenance_plan_versions(id, org_id),
  check ((closed_at is null) = (close_reason is null)),
  check (closed_at is null or closed_at >= start_at)
);
create unique index preventive_cycles_one_open_idx on preventive_cycles (org_id, vehicle_id, lineage_key, service_type_id) where closed_at is null;  -- PRV-6

-- Tabela de leitura do vencimento, atualizada por evento e pelo job diário. Nunca calculada na requisição.
create table preventive_due (
  org_id             uuid not null references organizations(id),
  cycle_id           uuid not null,
  vehicle_id         uuid not null,
  plan_id            uuid not null,
  lineage_key        uuid not null,
  base_id            uuid,                        -- base do veículo, para o filtro e o escopo B
  trailer_set_id     uuid,                        -- conjunto atual (cartão por conjunto)
  carrier_id         uuid,                        -- "Todas as transportadoras"
  has_km_trigger     boolean not null,
  current_km         numeric(12,1),               -- km válido de agora (null = sem leitura)
  due_km             numeric(12,1),
  due_on             date,                        -- pelo gatilho de dias, calendário ou certificado
  due_hours          numeric(10,1),
  first_trigger      text check (first_trigger in ('km','days','engine_hours','calendar','certificate')),
  projected_on       date,                        -- data prevista pelo km médio por dia
  km_per_day         numeric(10,1),
  overdue_km         numeric(12,1),               -- "Venceu há 1.850 km"
  overdue_days       int,
  remaining_km       numeric(12,1),               -- "Vence em 1.200 km"
  status             text not null check (status in ('overdue','this_week','upcoming','ok','no_km')),
  in_window          boolean not null,            -- dentro do "avisa antes": aparece e pode juntar
  deferred_until     jsonb,                       -- o "quando lembrar" vigente, para esconder até lá
  computed_at        timestamptz not null,
  primary key (org_id, cycle_id),
  foreign key (cycle_id, org_id) references preventive_cycles(id, org_id),
  check (not has_km_trigger or current_km is not null or status = 'no_km')   -- PRV-9: sem km nunca é "em dia"
);
create index preventive_due_agenda_idx on preventive_due (org_id, base_id, status, coalesce(projected_on, due_on), vehicle_id);
create index preventive_due_vehicle_idx on preventive_due (org_id, vehicle_id);

-- O cartão do quadro: um por conjunto ou veículo solto, com a pior situação. Atualizado junto com preventive_due.
create table agenda_cards (
  org_id             uuid not null references organizations(id),
  id                 uuid not null,               -- trailer_set_id ou vehicle_id
  target_kind        text not null check (target_kind in ('trailer_set','vehicle')),
  base_id            uuid,
  stage              text not null check (stage in ('to_schedule','scheduled','in_shop')),
  worst_status       text not null check (worst_status in ('overdue','this_week','upcoming','no_km')),
  urgency_rank       int not null,                -- "Mais urgente primeiro"
  headline_cycle_id  uuid not null,               -- a preventiva que aparece no cartão
  more_count         int not null,                -- "+2 preventivas"
  where_state        text not null check (where_state in ('yard','road','base')),
  open_work_order_id uuid,
  visit_id           uuid,
  estimated_minutes  int not null,                -- "leva 5 h 10"
  refs_search        text not null,               -- placas e códigos sem acento e sem caixa (padrão da 0053)
  plan_ids           uuid[] not null,
  carrier_ids        uuid[] not null,
  computed_at        timestamptz not null,
  primary key (org_id, id)
);
create index agenda_cards_board_idx on agenda_cards (org_id, base_id, stage, urgency_rank, id);
create index agenda_cards_search_idx on agenda_cards using gin (refs_search gin_trgm_ops);
```

- **Cálculo numa função só** (`evaluateDue(cycle, triggers, exception, currentKm, currentHours, kmPerDay, today, warnWindow)`), domínio puro, com teste unitário por gatilho e pela combinação "o que vier primeiro". Status: `overdue` passou do vencimento; `this_week` vence até domingo da semana corrente no fuso da organização (vence hoje conta como esta semana, como no mockup); `upcoming` está dentro da janela de aviso; `ok` fora da janela (não aparece na agenda); `no_km` quando há gatilho de km e não há leitura válida, ou a última leitura está a conferir ("Previsão pausada até conferir").
- **Recorre pela execução real (PRV-8):** o evento `work_order_service.completed` de um serviço com `preventive_cycle_id` fecha o ciclo com a data da conclusão (última sessão) e o km de entrada da frente, e abre o próximo com `start_basis = 'completion'`, na mesma transação do consumidor, pela chave natural. Concluir uma preventiva que inclui outra fecha também os ciclos das linhas da incluída (`nested_completed`, PRV-15).
- **Job diário** (`preventive-due-daily`, 02h no fuso de cada organização, trava por advisory lock por organização, uma organização por vez e falha isolada): recalcula o que muda com a data (dias, calendário, certificado, projeção), marca "Não veio no dia" e recompõe `agenda_cards`. Idempotente pela chave natural dos ciclos.

### 3.7 Agenda, visitas, adiamentos e capacidade (P4 e P5)

```sql
-- "Marcar dia": um dia (e hora) na oficina para um conjunto ou veículo, com o que vai ser feito.
create table preventive_visits (
  id                 uuid primary key,
  org_id             uuid not null references organizations(id),
  base_id            uuid not null,
  vehicle_id         uuid,
  trailer_set_id     uuid,
  planned_day        date not null,
  planned_time       time,                         -- "sáb 28/11 · 8h"
  estimated_minutes  int not null check (estimated_minutes > 0),
  kind               text not null check (kind in ('plan','one_off')),   -- one_off = preventiva avulsa
  status             text not null check (status in ('planned','arrived','no_show','canceled')),
  notify_carrier     boolean not null default false,   -- "Avisar a transportadora JSL por e-mail" (depende da 1.8)
  created_by         uuid not null references actors(id),
  created_at         timestamptz not null default now(),
  version            int not null default 0,
  unique (id, org_id),
  foreign key (base_id, org_id) references bases(id, org_id),
  check (num_nonnulls(vehicle_id, trailer_set_id) = 1)
);
create unique index preventive_visits_one_planned_idx on preventive_visits (org_id, coalesce(trailer_set_id, vehicle_id)) where status = 'planned';  -- PRV-12
create index preventive_visits_calendar_idx on preventive_visits (org_id, base_id, planned_day, id) where status = 'planned';

create table preventive_visit_items (            -- ciclos do plano ou serviços soltos da avulsa
  id                 uuid primary key,
  org_id             uuid not null references organizations(id),
  visit_id           uuid not null,
  cycle_id           uuid,
  vehicle_id         uuid not null,
  service_type_id    uuid,                         -- "Serviços soltos"
  foreign key (visit_id, org_id) references preventive_visits(id, org_id),
  foreign key (cycle_id, org_id) references preventive_cycles(id, org_id),
  check (num_nonnulls(cycle_id, service_type_id) = 1)
);

create table preventive_visit_events (           -- insert-only: marcou, remarcou, chegou, não veio, desmarcou
  id                 uuid primary key,
  org_id             uuid not null references organizations(id),
  visit_id           uuid not null,
  kind               text not null check (kind in ('planned','rescheduled','arrived','no_show','canceled','undone')),
  from_day           date,
  to_day             date,
  actor_id           uuid references actors(id),   -- null no "não veio" do job
  occurred_at        timestamptz not null default now(),
  foreign key (visit_id, org_id) references preventive_visits(id, org_id)
);

-- Horas livres por dia na base: o que o calendário de marcar dia mostra ("6 h", "cheio", "fechado").
create table shop_day_capacity (
  org_id             uuid not null references organizations(id),
  base_id            uuid not null,
  day                date not null,
  capacity_minutes   int not null check (capacity_minutes >= 0),   -- 0 = fechado
  booked_minutes     int not null default 0 check (booked_minutes >= 0),
  version            int not null default 0,
  primary key (org_id, base_id, day),
  check (booked_minutes <= capacity_minutes)                         -- PRV-11: nunca passa do que cabe
);

-- "Adiar": motivo e quando lembrar, por linha. Adiar vencida conta como atraso (PRV-10).
create table preventive_deferrals (
  id                 uuid primary key,
  org_id             uuid not null references organizations(id),
  batch_id           uuid not null,                -- "Adiar todas" grava um lote; desfazer age no lote
  cycle_id           uuid not null,
  reason             text not null check (reason in ('missing_part','no_time','set_leaving','no_mechanic','other')),
  note               text check (note is null or length(note) <= 200),
  remind_kind        text not null check (remind_kind in ('next_stop','days','km','date')),
  remind_days        int check (remind_days > 0),
  remind_km          numeric(12,1) check (remind_km > 0),
  remind_on          date,
  counts_as_late     boolean not null,             -- gravado no momento: estava vencida?
  deferred_by        uuid not null references actors(id),
  deferred_at        timestamptz not null default now(),
  reversal_of        uuid,                          -- desfazer é um estorno, nunca delete
  foreign key (cycle_id, org_id) references preventive_cycles(id, org_id),
  foreign key (reversal_of, org_id) references preventive_deferrals(id, org_id),
  check ((remind_kind = 'days') = (remind_days is not null)),
  check ((remind_kind = 'km') = (remind_km is not null)),
  check ((remind_kind = 'date') = (remind_on is not null)),
  check (reason <> 'other' or note is not null)
);
```

- **Capacidade (suposição):** o turno não tem base no código; a capacidade inicial do dia é `boxes ativos da base × minutos de trabalho dos trechos do turno daquele dia da semana` (`shift_segments` de trabalho), domingo sem trecho vira "fechado". `booked_minutes` soma as visitas marcadas e o tempo previsto das OS abertas da base. Marcar dia faz `update shop_day_capacity set booked_minutes = booked_minutes + $m where ... and booked_minutes + $m <= capacity_minutes`; zero linhas vira 409 `VISIT_DAY_FULL` (mesmo padrão do estoque). Ajuste manual da capacidade por base fica para depois.
- **Onde o veículo está** (`where_state`): `yard` com OS aberta ou parada registrada sem liberação; `base` com entrada na portaria sem OS; `road` no resto. Vem das portas públicas de `maintenance` e `assets`.

### 3.8 Ligação com a OS (P4, contexto `maintenance`)

```sql
alter table work_order_services add column origin text not null default 'manual'
  check (origin in ('manual','checklist','preventive','sap_order'));
alter table work_order_services add column preventive_cycle_id uuid;
alter table work_order_services add column preventive_inclusion_id uuid;   -- o lote do "Incluir 3 preventivas", para desfazer
alter table work_order_services add constraint work_order_services_cycle_fk
  foreign key (preventive_cycle_id, org_id) references preventive_cycles(id, org_id);
alter table work_order_services add constraint work_order_services_preventive_origin_check
  check ((origin = 'preventive') = (preventive_cycle_id is not null));
-- PRV-7: uma linha de preventiva entra em no máximo um serviço ativo de OS
create unique index work_order_services_one_active_cycle_idx on work_order_services (org_id, preventive_cycle_id)
  where preventive_cycle_id is not null and status <> 'canceled';
```

- **Incluir na OS** cria um serviço por linha marcada, com a posição do plano convertida para os eixos e rodas reais do veículo (`work_order_service_positions`, `position_state = 'set'`, ou `vehicle_without_axles` quando o veículo não tem eixos: "entra sem posição até cadastrar"). As peças aparecem como **peças sugeridas** na OS pelo kit do tipo de serviço (`part-kit-for-service.ts`, contexto `stock`), multiplicadas por `per_position`; o pedido continua sendo feito na OS. "Pular um serviço ou mexer nas peças acontece na OS (Tirar da OS, peças sugeridas)", como diz o mockup.
- A OS vira `kind = 'preventive'` só quando abre por preventiva ("Abrir OS nova com as 2"); incluir numa corretiva aberta mantém o tipo da OS e cada serviço carrega `origin = 'preventive'` (é o que alimenta o indicador 12 por serviço).

### 3.9 SAP (P6)

- `data_ownership (org_id, entity = 'maintenance_plan', owner_system)` decide o modo: `sap` é o modo A (o SAP planeja), `truck` é o modo B.
- `external_refs`: veículo ↔ equipamento (EQUNR), medidor ↔ ponto de medição, leitura ↔ documento de medição, plano ↔ plano de manutenção, preventiva ↔ pacote, OS ↔ ordem (`entity = 'work_order'`).
- `integration_jobs (org_id, system, kind, entity, entity_id, attempt, status, last_error_code, next_attempt_at)` com retenção definida, para o "Leituras com erro" e o "Tentar de novo".
- Modo A: leituras válidas (inclusive o km da carreta pelo engate) saem pelo outbox como documento de medição; ordens do IP30 entram por um job de leitura e viram OS com as operações como serviços (`origin = 'sap_order'`), sem plano no Truck. Ler de volta o documento depois de gravar (o SAP às vezes responde 201 sem gravar). API exata de confirmação e mecanismo de evento **não verificados**: confirmar com a TI do cliente antes da 3.9.

### 3.10 Invariantes novos

Entram em [invariantes](../engenharia/invariantes.md) na fatia que os cria, com o teste que tenta quebrar cada um.

| Id | Invariante | Garantia | O que impede | Fatia |
| --- | --- | --- | --- | --- |
| AST-6 | (existente) Um medidor por tipo por veículo por vez | Banco (exclude em `meter_installs`) | Três hodômetros que não batem (v1) | 2.12 |
| AST-17 | Leitura nunca muda nem some; correção é leitura nova no mesmo medidor, uma por leitura; leitura a conferir não move km, carreta, vencimento nem projeção até ser confirmada | Banco (gatilho sem update/delete, FK composta, unique parcial) + domínio | O motorista erra e o próximo é obrigado a errar também | 2.12 |
| AST-18 | Uma leitura a conferir recebe no máximo uma revisão | Banco (unique) | Dois gestores confirmando e corrigindo a mesma leitura | 2.12 |
| AST-20 | Cada leitura válida da tratora gera no máximo um trecho por carreta engatada; trecho só sai de leitura válida | Banco (unique) + domínio | Km de carreta contado duas vezes ou vindo de leitura errada | 2.13 |
| SVC-13 | A posição do serviço respeita o nível do tipo e pertence ao veículo do serviço; a fotografia não muda | Banco (FK composta, gatilho) + domínio | "Trocar lona" sem eixo; histórico reescrito ao mudar o veículo | 2.14 |
| SVC-14 | Uma posição aparece uma vez por serviço | Banco (unique nulls not distinct) | Eixo 2 esquerdo contado duas vezes no kit | 2.14 |
| PRV-1 | Versão publicada do plano não muda; versão nova só sobre a última | Banco (gatilho, `where version`) | Mudar o plano reescrever o passado; duas pessoas salvando por cima | 2.15 |
| PRV-2 | Um alvo tem no máximo um plano ativo | Banco (unique parcial) | Dois planos para "Bitrem florestal" | 2.15 |
| PRV-3 | Um veículo segue no máximo um plano por vez, histórico sem sobreposição | Banco (exclude) | Lembrete duplicado do mesmo serviço | 2.16 |
| PRV-4 | Toda preventiva tem ao menos um gatilho e um serviço, gatilhos de tipos distintos | Domínio + banco (unique, check) + verificação | Preventiva que nunca vence | 2.15 |
| PRV-5 | "Inclui outra" fica na mesma versão e no mesmo papel de veículo, sem ciclo | Domínio + verificação | Laço de reinício | 2.15 |
| PRV-6 | Um ciclo por (veículo, linha, número) e no máximo um aberto por linha | Banco (unique + unique parcial) | Gerar duas vezes duplicar (v1) | 2.16 |
| PRV-7 | Uma linha de preventiva está em no máximo um serviço ativo de OS | Banco (unique parcial) | Duas pessoas incluindo a mesma preventiva | 2.19 |
| PRV-8 | O ciclo fecha só pela conclusão real do serviço, com data e km da conclusão; o próximo parte dali | Domínio (único caminho) | Recorrer pela abertura da OS (v1) | 2.16 |
| PRV-9 | Com gatilho de km e sem leitura válida, a situação é "Sem km" | Banco (check em `preventive_due`) + domínio | Caminhão de 195 mil km "em dia" (v1) | 2.16 |
| PRV-10 | Adiar tem motivo e quando lembrar; adiar vencida conta como atraso | Banco (check) | Adiamento sem rastro e conformidade falsa | 2.19 |
| PRV-11 | O tempo marcado num dia da base nunca passa da capacidade | Banco (check + update condicional) | Dois planejadores lotando o mesmo sábado | 2.18 |
| PRV-12 | Um conjunto ou veículo tem no máximo uma visita marcada em aberto | Banco (unique parcial) | Dois dias marcados para o mesmo conjunto | 2.18 |
| PRV-13 | Plano do SAP não é editado no Truck | Domínio + `data_ownership` | Dois motores no mesmo plano | 2.15, 3.9 |
| PRV-14 | Exceção vale para um veículo e uma preventiva, com motivo; no máximo uma ativa por par | Banco (check, unique parcial) | Exceção esquecida sem porquê | 2.15 |
| PRV-15 | Concluir uma preventiva que inclui outra fecha os ciclos das incluídas na mesma transação | Domínio | A 20 mil vencendo logo depois da 60 mil | 2.16 |
| PRV-16 | Concluir em parte reinicia só as linhas feitas; a que faltou segue no ciclo aberto | Domínio | Buchas "em dia" sem terem sido trocadas | 2.16 |

## 4. API

### 4.1 Comandos (rotas de ação, `POST` com `Idempotency-Key` em tudo que cria ou move)

| Rota | Permissão | O que faz | Erros |
| --- | --- | --- | --- |
| `POST /vehicles/:id/meter-readings` | `meter.record` | Registrar km (notebook e "Registrar km" do menu Novo); classifica, grava, gera trechos das carretas se válida | `VEHICLE_HAS_NO_METER` (carreta sem hubodômetro: "Carreta soma pelo engate, sem campo"), `METER_VALUE_INVALID` |
| `POST /vehicles/:id/meter-installs` | `meter.correct` | Troca de painel ou de medidor, com valor inicial e final do antigo | `METER_INSTALL_START_IN_FUTURE` |
| `POST /meter-readings/:id/confirm` | `meter.review` (nova) | "Confirmar" na fila de km a conferir | `METER_READING_NOT_PENDING_REVIEW`, `METER_READING_ALREADY_REVIEWED` (409) |
| `POST /meter-readings/:id/correct` | `meter.correct` | "Corrigir": leitura nova com `correction_of` e revisão `corrected` numa transação | os mesmos, `METER_VALUE_INVALID` |
| `POST /gate-entries` | `meter.record` | Portaria: veículo (ou placa de fora com transportadora), km opcional para veículo de fora, carretas conferidas; uma intenção, uma chamada; aceita reenvio da fila offline | `GATE_VEHICLE_NOT_FOUND`, `GATE_TRAILER_NOT_IN_SET` |
| `POST /work-orders/:id/services` (existente) | `work_order.add_service` | Ganha `positions[]` | `SERVICE_POSITION_LEVEL_MISMATCH`, `SERVICE_POSITION_NOT_ON_VEHICLE` |
| `POST /work-orders/:id/preventives` | `work_order.add_service` + `preventive.view` | "Incluir N preventivas na OS" e "Adiantar e juntar": linhas marcadas, linhas adiadas no mesmo lote (motivo e quando), devolve `inclusionId` | `PREVENTIVE_ALREADY_IN_WORK_ORDER` (409, com número da OS e quem incluiu: "Mariana incluiu 2 destas"), `PREVENTIVE_CYCLE_CLOSED`, `PREVENTIVE_NOT_FOR_WORK_ORDER_VEHICLE`, `WORK_ORDER_NOT_OPEN` ("Carlos concluiu a OS 1042") |
| `POST /work-orders/:id/preventive-inclusions/:inclusionId/undo` | `work_order.add_service` | "Desfazer · 10 s": cancela os serviços do lote enquanto nenhum começou | `PREVENTIVE_INCLUSION_ALREADY_STARTED` |
| `POST /work-orders` (existente) | `work_order.open` | Ganha `preventiveCycleIds[]`: "Abrir OS nova com as 2" numa chamada | os de abrir OS + os de incluir |
| `POST /maintenance-plans` | `maintenance_plan.manage` (nova) | Publica a versão 1 com alvo, preventivas e `startBasis`; cria atribuições e primeiros ciclos em lote | `PLAN_TARGET_TAKEN`, `PLAN_PREVENTIVE_WITHOUT_TRIGGER`, `PLAN_PREVENTIVE_WITHOUT_SERVICES`, `PLAN_NESTING_INVALID`, `PLAN_POSITION_NOT_IN_LAYOUT` |
| `POST /maintenance-plans/:id/versions` | `maintenance_plan.manage` | "Salvar versão 4" sobre `basedOnNumber` | `PLAN_VERSION_CONFLICT` (409 com a versão nova e o que mudou), `PLAN_OWNED_BY_SAP`, `PLAN_ARCHIVED` |
| `POST /maintenance-plans/suggestions/apply` | `maintenance_plan.manage` | "Usar os 4 planos" | `PLAN_TARGET_TAKEN` |
| `POST /maintenance-plans/:id/archive` | `maintenance_plan.manage` | Arquivar, com `moveToPlanId` ou nenhum | `PLAN_MOVE_TARGET_INCOMPATIBLE`, `PLAN_VERSION_CONFLICT` |
| `POST /maintenance-plans/:id/restore` | `maintenance_plan.manage` | "Desfazer" do arquivar | `PLAN_TARGET_TAKEN` |
| `POST /maintenance-plans/:id/exceptions` | `maintenance_plan.manage` | "Salvar exceção" (também pela aba do veículo) | `PLAN_EXCEPTION_EXISTS`, `PLAN_EXCEPTION_REASON_REQUIRED`, `PLAN_EXCEPTION_VEHICLE_NOT_IN_PLAN` |
| `POST /plan-exceptions/:id/revoke` | `maintenance_plan.manage` | Tirar a exceção | `PLAN_EXCEPTION_ALREADY_REVOKED` |
| `POST /preventive-visits` | `preventive.schedule` (nova) | "Marcar dia" (um alvo) e "Preventiva avulsa" (`kind = 'one_off'`, ciclos do plano ou serviços soltos) | `VISIT_DAY_FULL`, `VISIT_DAY_CLOSED`, `VISIT_DAY_IN_PAST`, `VISIT_ALREADY_PLANNED` |
| `POST /preventive-visits/batch` | `preventive.schedule` | "Marcar seg 30/11 para os 3": tudo ou nada | os mesmos, por alvo |
| `POST /preventive-visits/:id/reschedule` | `preventive.schedule` | "Remarcar" e arrastar no calendário | `VISIT_DAY_FULL`, `VISIT_VERSION_CONFLICT` |
| `POST /preventive-visits/:id/cancel` e `/undo` | `preventive.schedule` | Desmarcar e "Desfazer" do dia marcado | `VISIT_NOT_PLANNED` |
| `POST /preventive-deferrals` | `preventive.defer` (nova) | "Adiar" uma ou "Adiar todas", com motivo e quando lembrar | `DEFERRAL_REASON_REQUIRED`, `DEFERRAL_REMIND_INVALID`, `PREVENTIVE_CYCLE_CLOSED` |
| `POST /preventive-deferrals/:batchId/undo` | `preventive.defer` | Desfazer o adiar | `DEFERRAL_ALREADY_UNDONE` |
| `POST /integrations/sap/retry` | `integration.manage` (nova, 3.9) | "Tentar de novo" das leituras que não chegaram | `INTEGRATION_NOT_CONFIGURED` |

Todos os erros seguem RFC 9457 com código estável; a web traduz em `errors.*` e coloca no campo o que é de campo (`placeProblemOnField`). Nenhum comando aceita status, autor, data oficial ou número de ciclo no DTO.

### 4.2 Transação entre contextos (ADR-020)

Incluir na OS muda o agregado da OS (`maintenance`) e reserva linhas de preventiva (`preventive`). Uma intenção, uma transação: o comando mora em `maintenance` e chama a porta pública `PreventiveCyclesPort.reserve(tx, cycleIds, workOrderServiceIds)` **dentro da mesma transação**, que confere `closed_at is null` e devolve a fotografia (nome, posições, tempo). Hoje `RequestParts` faz duas transações (valida a OS e depois cria a requisição no estoque); o ADR-020 define a porta com transação compartilhada (`forOrg` aceitando a transação aberta) e corrige o `RequestParts` no mesmo ciclo. O vencimento (`preventive_due`, `agenda_cards`) é atualizado pelo consumidor do evento, com o cartão da gaveta lido da própria resposta do comando para a tela não esperar a fila.

### 4.3 Consultas (tabelas de leitura; cursor, limite 100)

| Rota | Tela | Observação |
| --- | --- | --- |
| `GET /preventive/agenda/summary?baseId&planIds` | Resumo do topo ("13 preventivas vencidas em 9 veículos, 2 já no pátio"), contagens dos chips e das etapas, "2 veículos sem km" | de `agenda_cards` e `preventive_due`; contagens mantidas por evento, nunca `count(*)` por requisição |
| `GET /preventive/agenda/cards?baseId&stage&status&planId&carrierId&q&sort&cursor` | Coluna do quadro (8 por coluna e "Ver as 11 até 24/12"), lista agrupada por situação, "Feita (7 dias)" | busca em `refs_search` com `normalizeSearch`; plano de consulta sem seq scan |
| `GET /preventive/agenda/by-service?baseId&stage` | "Por serviço": preventiva com os veículos que precisam, para comprar peças | agregação de `preventive_due` por linha; mesma paginação |
| `GET /preventive/agenda/calendar?baseId&from&to` | Mês (5 semanas, mês inteiro), semana com horários, celular por dia | visitas marcadas (chip cheio), previstas pelo km por dia (chip tracejado) e horas livres |
| `GET /preventive/targets/:kind/:id` | Gaveta do conjunto | onde está (pátio, estrada, base, OS), Atraso, Peças, Duração; preventivas por veículo com regra, quanto leva, prazo e "o que tem dentro" (serviços, posição, kit e disponibilidade); o que cabe na mesma parada com o custo de adiantar ("usa 6% da lona antes"); últimas manutenções; `availableActions` |
| `GET /preventive/search?q` | Busca sem resultado na base ("RTX4A10 está na Base Ponta Grossa", "em outras bases") | só nas bases que a pessoa pode ver; sem escopo, responde como "nada" |
| `GET /preventive/no-km?baseId&cursor` | "2 veículos sem km": a conferir e sem leitura | leituras `needs_review` sem revisão e veículos com `no_km` |
| `GET /bases/:id/shop-capacity?from&to` | `dayInfo` do calendário ("6 h", "cheio", "fechado", primeiro dia com espaço) | de `shop_day_capacity` |
| `GET /maintenance-plans?status&group&filter&q&cursor` | Lista de planos agrupada (Modelos de conjunto, Tipos de veículo, Modelos), "Com vencidas", "Do SAP", "Ver mais" | `name_search` e placa (planos que valem para a placa) |
| `GET /maintenance-plans/coverage` | "Veículos cobertos 104 de 118", "Sem plano", "Com preventiva vencida", "Sem km" | tabela de agregação por organização |
| `GET /maintenance-plans/:id` | Editor e "Só ver": versão em uso, grupos por papel de veículo, resumo (Vale para, Juntar, Exceções, Versão), `availableActions` | SAP: só leitura com "Como mudar no SAP" |
| `GET /maintenance-plans/:id/versions` | "Histórico" das versões | cursor |
| `GET /maintenance-plans/:id/vehicles?cursor` | "Ver os veículos do plano": 14 conjuntos, 42 veículos, com a situação | |
| `POST /maintenance-plans/proposals` | "Criar rascunho": sugerido, copiado ("1 preventiva ficou de fora") ou em branco | só leitura, sem gravar; `POST` pelo corpo |
| `POST /maintenance-plans/impact` | "Conferir e salvar": quem passa a seguir, quem sai de outro plano, já vencidas, na agenda esta semana, quantos começam do km de hoje, quantos conjuntos podem juntar | só leitura; mesma função de domínio que o salvar usa |
| `POST /maintenance-plans/:id/versions/merge-preview` | "Marina salvou enquanto você editava": as duas mudanças, juntar e salvar a versão 5; "Mudaram a mesma preventiva" | junção de três vias no domínio (`mergePlanDrafts`), nunca na tela |
| `GET /maintenance-plans/suggestions` | Primeira vez: com histórico ("a lona tem durado 58 mil km aqui") e sem histórico (manual do fabricante) | 2.22 |
| `GET /vehicles/:id/preventive` | Aba Preventiva: próxima parada, próximos 90 dias, preventivas do plano com a última, km com as leituras ou trechos, exceções, histórico | |
| `GET /vehicles/:id/meter-readings?cursor` | Aba "Leituras de km" e bloco Km | |
| `GET /gate/arriving?baseId` e `GET /gate/search?q` | Portaria: "Chegando agora", "Registrados hoje", busca com a carreta levando ao cavalo | ver seção 8 sobre "voltou de viagem" |
| `GET /integrations/sap/status` | "Troca com o SAP": km enviados hoje, ordens que viraram OS, leituras com erro | 3.9 |

**`availableActions`** (a tela pergunta o que é possível, nunca decide): no cartão e na gaveta `include`, `defer`, `schedule`, `reschedule`, `open_work_order`, `join`; na coluna, `accepts_drop` por etapa (Agendada aceita; Na oficina recusa veículo na estrada com o motivo `on_road`; Feita nunca aceita: "Feita vem da OS concluída"); no plano `edit`, `archive`, `add_exception`, `view_only_reason` (`role` ou `sap`).

### 4.4 Permissões novas

Entram em `permissions.ts`, `system-roles.ts` e na [matriz](../produto/papeis-e-permissoes.md) no mesmo PR, com o teste rota × papel.

| Permissão | O que permite | Adm | Ges | Sup | Pla | Mec | Alm | Ins | Lei |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `maintenance_plan.view` | Ver planos e a aba Preventiva do veículo | E | E | B | B | — | — | — | E |
| `maintenance_plan.manage` | Criar, mudar, arquivar plano e exceções | E | E | — | — | — | — | — | — |
| `preventive.view` | Ver a agenda | E | E | B | B | — | — | — | E |
| `preventive.schedule` | Marcar dia, remarcar, preventiva avulsa | E | E | B | B | — | — | — | — |
| `preventive.defer` | Adiar com motivo | E | E | B | B | — | — | — | — |
| `meter.review` | Confirmar leitura a conferir | E | E | B | — | — | — | — | — |
| `integration.manage` | Configurar e reenviar a integração (3.9) | E | — | — | — | — | — | — | — |

O Supervisor (chefe de oficina) vê o plano e adianta pela gaveta, sem mudar a regra, como no mockup ("Não muda a regra"). Incluir na OS usa `work_order.add_service`, que Sup e Pla já têm. **Portaria (suposição):** não há papel de portaria; o padrão é dar `meter.record` (que Ins, Pla e Sup já têm) e criar o papel de sistema "Portaria" só com `vehicle.view` e `meter.record` na 2.20, se a dona do produto aprovar.

### 4.5 Eventos (outbox) e consumidores

| Evento | Quem publica | Consumidores |
| --- | --- | --- |
| `meter_reading.accepted` (válida ou confirmada) | assets | vencimento do veículo e das carretas; `daily_vehicle_facts`; SAP (documento de medição) |
| `meter_reading.needs_review` | assets | `agenda_cards` (Sem km, "Previsão pausada"); fila de km |
| `coupling.started`, `coupling.ended`, `trailer_set_slot.changed` | assets | atribuição de plano (decisão 1); `agenda_cards` (cartão por conjunto) |
| `vehicle.registered`, `vehicle.changed` | assets | atribuição de plano |
| `gate_entry.recorded` | assets | visita `arrived`; `where_state = 'base'` |
| `work_order.opened`, `work_order.finished`, `work_order_front.closed` | maintenance | visita `arrived`; etapa "Na oficina"; capacidade |
| `work_order_service.completed`, `work_order_service.canceled` | maintenance | fecha e abre ciclos (PRV-8, PRV-15, PRV-16); `service_last_done`; "Feita (7 dias)" |
| `maintenance_plan.version_published`, `maintenance_plan.archived`, `maintenance_plan.restored` | preventive | atribuição; ciclos; `agenda_cards` |
| `preventive_visit.*`, `preventive_deferral.recorded` | preventive | capacidade; `agenda_cards`; e-mail à transportadora (1.8) |

Consumidores idempotentes (chave do evento gravada junto com o efeito), retry exponencial, dead-letter monitorada. **A 1.6 (outbox, fila e jobs com lock) é pré-requisito da 2.16**; a 2.12 e a 2.13 já gravam eventos no outbox (a tabela entra na 2.12 se a 1.6 atrasar, e o relay vem com ela).

### 4.6 Busca e planos de consulta

- Colunas `*_search` com `immutable_unaccent`: `maintenance_plans.name_search`, `agenda_cards.refs_search` (placas, frota, código do conjunto), `vehicles.model_key`. Termo normalizado por `normalizeSearch` no servidor. Teste de acento em cada uma ("rodotrem" acha "Rodotrem", "qrt4" acha "QRT4B22").
- Teste de plano (`test/support/query-plans.ts`, `EXPLAIN` sem `Seq Scan` e sem `Sort` em memória) para: cartões por etapa, lista por situação, por serviço, calendário por intervalo, fila de km, lista de planos, veículos do plano, leituras do veículo, trechos da carreta, busca da portaria, capacidade. Índice nasce na mesma migration da consulta.

## 5. Web

### 5.1 Rotas e menu

Rotas em inglês, como as demais (`/work-orders`, `/vehicles`), todas com `lazy()`.

| Rota | Tela | Cabeçalho |
| --- | --- | --- |
| `/preventive` | redireciona para `/preventive/agenda` | |
| `/preventive/agenda?view=board\|list\|calendar&stage&status&plan&carrier&q` | Agenda | **Modo console**: barra com "Preventiva" e "Agenda", controle da base ("Base Curitiba") na barra; no corpo as abas Agenda e Planos |
| `/preventive/plans` | Planos | **Sem modo console:** `PageHeader` "Planos de preventiva" com "Planos sugeridos" e "Novo plano", e as abas Agenda e Planos logo abaixo (exceção como a lista de OS de 18/11/2026; registrar em interface-e-ux seção 14 no PR da 2.15) |
| `/preventive/plans/:id` | Editor e "Só ver" | Modo console ("Planos" e o nome do plano); o nome editável no corpo é conteúdo (edição em linha, como no Jira) |
| `/preventive/gate` | Portaria | Modo console ("Registrar km" e "Portaria"); no celular e tablet, topo em primary com a busca grande |
| `/vehicles/:id/preventive` | Aba Preventiva do detalhe do veículo | Rota filha do detalhe (1.15), carregada à parte para o tablet do mecânico não baixar a preventiva |

Menu: grupo **Preventiva** (ícone do kit, seção `plan`) com Agenda, Planos e Portaria, cada um pela sua permissão; quem só tem `meter.record` vê só Portaria. No celular, o `MobileNav` 1.45.0 (cinco lugares e "Mais"). O módulo some do menu e da API quando o entitlement estiver desligado (3.4).

### 5.2 Pastas

```
apps/web/src/features/
  preventive-agenda/
    agenda-api.ts               chaves [orgId,'preventive',...], queries, comandos (useIdempotentMutation)
    agenda-filters.ts           filtros e visão da URL (puro, com teste)
    board-drop.ts               o que cada coluna aceita, a partir de availableActions (puro, com teste)
    drawer-selection.ts         marcar e desmarcar linhas e preventivas, tri-estado, total de tempo (puro, com teste)
    defer-form.ts               motivo e quando lembrar (zod com shared/form-fields)
    schedule-form.ts            dia, hora, avisar a transportadora
    one-off-form.ts             preventiva avulsa
    use-agenda-board.ts, use-agenda-list.ts, use-agenda-calendar.ts, use-set-drawer.ts,
    use-include-preventives.ts, use-defer.ts, use-schedule-visit.ts, use-undo-window.ts, use-km-review.ts
    components/  pages/agenda-page.tsx
  preventive-plans/
    plans-api.ts
    plan-draft.ts               rascunho no aparelho, chave por usuário, organização e plano (puro, com teste)
    trigger-sentence.ts         "a cada 20 mil km ou 3 meses, o que vier primeiro" com Intl e i18n (puro, com teste)
    preventive-form.ts, exception-form.ts, cover-form.ts, archive-form.ts
    axle-sides.ts               lados escolhidos na planta → texto e quantidade (puro, com teste)
    use-plans-list.ts, use-plan-editor.ts, use-preventive-drawer.ts, use-service-drawer.ts,
    use-impact-preview.ts, use-save-plan.ts, use-plan-conflict.ts, use-leave-guard.ts
    components/  pages/plans-page.tsx  pages/plan-editor-page.tsx
  gate/
    gate-api.ts  km-entry.ts (teclado, formato)  use-gate-flow.ts  components/  pages/gate-page.tsx
  meter-readings/
    meter-readings-api.ts  register-km-form.ts  use-register-km.ts  components/register-km-dialog.tsx
  vehicles/  (aba Preventiva: pages/vehicle-preventive-tab.tsx com hook próprio; sem importar telas da agenda)
```

Tipos sempre de `packages/contracts`. Nada de `zod`, `react-hook-form`, React Query ou cliente da API em `components/` e `pages/`. A fila offline (portaria e "Sem sinal" da gaveta) usa a fila local da 2.9; até ela existir, a fatia mostra "Na fila para enviar" só se a 2.9 estiver pronta, senão a fatia espera (seção 6).

### 5.3 Telas, quadros e estados (1 para 1 com o canvas)

**Agenda** (`preventiva-agenda/flow.json`):

| Faixa do canvas | Quadros | Componentes | Hook |
| --- | --- | --- | --- |
| Visões | Quadro; Lista como a de OS; Lista com o conjunto aberto; Calendário 5 semanas, mês, semana; abrir pelo calendário; Por serviço; notebook 1180 | `KanbanV2` (ajustado no DS), `SegmentedControl` só ícone com tooltip (Quadro, Lista, Calendário), `FilterChip` (Todas em muted, Vencidas, Esta semana, Próximas, Sem km), menu "Mais urgente primeiro", calendário grande novo no DS, linha da lista de OS | `use-agenda-board`, `use-agenda-list`, `use-agenda-calendar` |
| Caminho principal | 0 Criar (menu Novo: plano, avulsa, registrar km); 1 Quadro; 2 Abrir o conjunto; 3 Ver as peças; 4 Escolher o que fazer (botão espera a escolha); 5 Feito (o que entrou, o que ficou, desfazer) | `DropdownMenu` (Novo), gaveta lateral (`Sheet` lado direito no notebook), `Checkbox` tri-estado, linhas de kit que abrem, `Toast` com desfazer de 10 s | `use-set-drawer`, `use-include-preventives`, `use-undo-window` |
| Gaveta | 4 serviços e 5 peças (o conteúdo troca a gaveta, a seta volta); desmarcar; adiar motivo; lembrar de novo; outra data (calendário do DS); adiar todas; feito; preventivas variadas (inclui outra, obrigatório, anual, horas); modo SAP | pílulas de motivo e de quando, `MonthCalendar` com `marked` (próxima parada) | `drawer-selection`, `use-defer` |
| Juntar na mesma parada | O que cabe (com o custo de adiantar); adiantou e juntou; celular | seção na gaveta, `Button` secondary "Adiantar e juntar", ghost "Deixar para depois" | `use-include-preventives` |
| E se não der | Adiar uma; adiar todas; conjunto saiu; OS fechada por outra pessoa; duas pessoas ao mesmo tempo; sem sinal; OS feita em parte; km para conferir (notebook e celular) | `NoticeBar` (aviso) no topo da gaveta, fila de km na gaveta | `use-km-review` |
| Marcar dia | Arrastando; soltou em Agendada; dia marcado; recusado na estrada; não veio no dia; marcar dia na oficina; marcar para vários (`SelectionBar`); escolher o dia para vários; calendário remarcando; dia cheio | `KanbanV2` com estados de soltar, `MonthCalendar` com `dayInfo` e dia desabilitado com motivo, `SelectionBar` | `use-schedule-visit`, `board-drop` |
| Estados da tela | Carregando (skeleton com o desenho); nada vencendo ("Frota em dia esta semana"); primeira vez ("A agenda começa com um plano"); busca em outra base, várias bases, nada; sem permissão ("Pedir acesso à Marina"); erro ("Não deu para atualizar a agenda. Mostrando o que estava aqui às 9h10"); calendário carregando e vazio | `Skeleton`, `EmptyState surface="canvas"`, `NoticeBar` de erro com o que tinha | |
| Estresse | Frota grande (38 vencidas, 8 por coluna e "Ver todas"); textos e números longos (reticências com tooltip); 11 preventivas e 37 peças ("Não cabe nesta parada"); 320 px; zoom de 200% | truncar com `Tooltip`, `text-pretty`, colunas com página | |
| Celular | Quadro com etapas em abas e contagem; toque no cartão; folha de baixo do conjunto com a ação no pé; ver as peças; escolher; feito; conteúdo; adiar; marcar dia; puxar para atualizar; rolando (cabeçalho preso e aba acompanha); deslizar o cartão (Adiar, Marcar dia); etapas com colunas que deslizam; deslizou para Agendada; erro; 320 px; lista em cartão de OS; calendário com faixa da semana e agenda por dia; botão + com a folha das três opções | `Sheet` de baixo, `MobileNav`, `Fab`, abas presas, `GridPattern variant="lines"` no topo em primary, gesto de deslizar e puxar (DS) | |
| Tablet | Deitado e em pé: quadro, conjunto, lista, calendário | container queries; em pé, calendário vira semana | |
| Escuro | Quadro, gaveta, lista, calendário, marcar dia, tablet em pé, celular | só tokens do tema | |

**Planos** (`preventiva-planos/flow.json`):

| Faixa do canvas | Quadros | Componentes | Hook |
| --- | --- | --- | --- |
| Planos | Lista agrupada; versão 4 salva (toast "Ver a agenda"); na agenda filtrada pelo plano com as novas marcadas; frota grande (30 planos, 6 por grupo e "Ver mais"); nomes longos | `PageHeader`, `Tabs`, `StatStrip` (Veículos cobertos com barra, Sem plano, Com preventiva vencida, Sem km), `SearchField` `type="search"`, `FilterChip` (Todos, Com vencidas, Do SAP), cartões de plano, `Toast` | `use-plans-list` |
| Primeira vez | Com histórico; sem histórico (manual e eixos); rascunho pelos manuais; usar os 4 planos (o que muda); 4 planos na agenda; celular | cartão de sugeridos, `ActionDialog` grande | 2.22 |
| Criar plano | O que cobre (conjunto inteiro, tipo, modelo; quem muda de plano aparece antes de seguir); como começar (sugerido recomendado, copiar, em branco); copiar escolher e o que muda; rascunho copiado; cobre um tipo; rascunho sugerido; conferir e salvar; mudar plano em uso (o que mudou à vista, selo "Mudou"); salvar versão 4; exceção por veículo | `ActionDialog` em dois passos (passo 1 de 2), `ChoiceCards`, `ChoiceList` com desabilitado e motivo, resumo do plano ao lado (Vale para, Juntar, Exceções, Versão), `Switch` | `use-plan-editor`, `use-impact-preview`, `use-save-plan` |
| Preventiva | Quando fazer, aviso, serviços e peças; data no calendário ("todo ano em outubro"); obrigatório (vence com o certificado); horas de motor (munck 250 h ou 6 meses) | gaveta lateral, valores editáveis em linha, chips "+ Horas de motor", "+ Data no calendário", "O que vier primeiro" aparecendo sozinho, prévia "Na agenda fica assim" | `use-preventive-drawer`, `trigger-sentence` |
| Serviço e posição | A posição na planta, lados que ligam e desligam, kit pela quantidade de lados, "Aqui dura 58 mil km · média de 112 trocas", "O kit vem do tipo de serviço" | planta de eixos selecionável (DS), `ItemRow` de peças | `use-service-drawer`, `axle-sides` |
| Avulsa | Veículo ou conjunto, "Preventiva do plano" ou "Serviços soltos", o dia com horas livres; consequência "Feita, a contagem da preventiva recomeça" | `ActionDialog` grande, `SegmentedControl`, `MonthCalendar` com `dayInfo` | `use-schedule-visit` |
| Registrar km no notebook | Registrar km ("As 3 carretas do C-320 ganham 480 km pelo engate"); km a conferir ("Registrar mesmo assim") | `ActionDialog` pequeno, `NumberInput` | `use-register-km` |
| Portaria | Chegando agora; busca com caracteres marcados (carreta leva ao cavalo); km com último e esperado e teclado compacto; carretas engatadas em chips; engate mudou (Trocar engate, Está certo); registrado (o que disparou, Próximo veículo, Ver o veículo, Desfazer); placa não encontrada (você quis dizer, veículo de fora, buscar pela frota); veículo de fora; km a conferir; registrado a conferir; sem sinal; 320 px; tablet em pé; escuro | topo em primary com `GridPattern variant="lines"`, busca grande com "Ler placa", teclado numérico grande (DS), `Sheet` de baixo, chips de carreta | `use-gate-flow`, `km-entry` |
| Abrir o veículo | Gaveta da agenda com cada placa como link; ver os veículos do plano; km a conferir pela placa; portaria "Ver o veículo" | links para `/vehicles/:id/preventive` | |
| Plano no veículo | Plano no cavalo (próxima parada primeiro, 90 dias numa linha com datas, plano, km ao lado); na carreta (km pelo engate, engate por engate); celular; 1180 escuro; tablet em pé | linha do tempo horizontal com datas (DS), cartões, `Tabs` do detalhe (Resumo, OS, Conjunto e engates, Eixos e pneus, Leituras de km, Preventiva, Custos, Histórico) | `use-vehicle-preventive` |
| SAP | Plano do SAP só leitura ("Muda no SAP, no plano 31207"); SAP com erro ("2 leituras de km não chegaram ao SAP") | `NoticeBar`, resumo "Troca com o SAP" | 3.9 |
| E se não der | Outra pessoa salvou (juntar e salvar a versão 5); sair sem salvar; sair sem salvar com plano em uso; mudaram a mesma preventiva (escolher qual vale); sem sinal (rascunho guardado, salvar espera); preventiva nova começa perguntando quando; salvar sem quando (aviso só depois de tentar); intervalo estranho ("Era 40 mil km?", sem travar); sem eixos cadastrados; não salvou; arquivar; arquivar escolhendo o plano (Nenhum plano em cinza); passar para outro plano; desfazer; só ver | `ConfirmDialog` com hierarquia (o que se perde em negrito, linha de tranquilidade, três ações numa linha), `Select` com opção neutra em muted | `use-plan-conflict`, `use-leave-guard` |
| Estados | Carregando (skeleton da lista); sem resultado ("Nenhum plano para QRX9A11"); sem permissão; erro ("Os planos continuam salvos") | `Skeleton`, `EmptyState surface="canvas"` | |
| Celular, tablet, escuro | Planos, plano para consultar ("mudar é no computador"), preventiva na folha, Novo pelo +, o que cobre e como começar em folha inteira, salvar em folha inteira, plano no veículo, avulsa na folha; 320; tablet deitado e em pé (rascunho, serviço); 1180; escuro | `Sheet` tela inteira, `Fab` | |

Formulários (`preventive-form`, `exception-form`, `defer-form`, `schedule-form`, `register-km-form`, `one-off-form`) com `mode: 'onChange'`, `canSubmit`, campos de `shared/form-fields` e mensagem própria de cada regra; o `form-fields.spec.ts` descobre cada um sozinho. Exceção que o mockup pede: a preventiva nova **não** mostra erro enquanto a pessoa não tenta salvar ("O aviso só depois de tentar salvar"); o hook segura a exibição até a primeira tentativa, a validação continua ao vivo para o `canSubmit`.

### 5.4 Design system: o que fazer primeiro (2.11)

| Item | Onde no mockup | Situação no DS (`facter-design-system`, 1.45.0 local; npm em 1.44.1; Truck pede `^1.43.1`) |
| --- | --- | --- |
| Publicar 1.45.0 (`MobileNav` com cinco lugares e "Mais") e subir o Truck para `^1.45.0` | menu do celular em todas as telas | Commit `0f77096` feito, não publicado. Atualizar a linha do DS no `CLAUDE.md` do Truck no mesmo PR |
| `MonthCalendar` com `dayInfo` (texto por dia: "6 h", "cheio", "fechado") e dia desabilitado com motivo (tooltip e `aria`), destaque "primeiro dia com espaço" | marcar dia, avulsa, calendário remarcando | Proposta do mockup; hoje só `min`, `max` e `marked` |
| `GridPattern variant="lines"` | topo em primary do celular e da portaria | Proposta do mockup; hoje só pontos |
| `KanbanV2`: `CardShell` sem borda, cabeçalho da coluna sem degradê (o `ColumnShell` hoje usa `bg-gradient-to-r`, contra a regra de não usar gradiente), estados de soltar (aceita, por cima, recusa com motivo dentro da coluna), rodapé da coluna ("Ver as 11 até 24/12") | quadro | Proposta do mockup |
| Calendário grande (mês de 5 semanas, mês inteiro, semana com horários; chip cheio e tracejado; carga do dia; arrastar para remarcar com recusa; celular com faixa da semana e agenda por dia) | calendário | Não existe; "nasce no DS a partir do desenho da v1" (mockup) |
| `EmptyState surface="canvas"` | todos os vazios | Existe (1.42); nada a fazer |
| `Checkbox` tri-estado | preventiva com parte dos serviços | **(suposição)** hoje sem `indeterminate` |
| Planta de eixos selecionável (lados e rodas), a mesma de pneus | serviço e posição; posição na OS | **(suposição)** hoje vive no app (`features/vehicles/components/axle-plan.tsx`, `features/tires/components/plan-schematic.tsx`); sobe para o DS como `AxlePlan` com modo de seleção |
| Teclado numérico grande sem máscara (52 px no 320) | portaria | **(suposição)** `PinPad` é de tamanho fixo e com pontos; variante numérica livre |
| Linha do tempo horizontal com datas | aba Preventiva, "Próximos 90 dias" | **(suposição)** `Timeline` é vertical |
| Desfazer com contagem ("Desfazer · 10 s") | gaveta feito, dia marcado | **(suposição)** `Toast` inverso tem 8 s e sem contagem |
| Deslizar o cartão e puxar para atualizar | celular | **(suposição)** não existem |

Os itens marcados como suposição saem da leitura do mockup contra o DS; cada um vira um PR pequeno no DS com o desenho do mockup. Nada disso é feito local no Truck.

### 5.5 Tradução, dispositivos, escuro, acessibilidade

- **Chaves** em `pt-BR.json` sob `preventive.agenda.*`, `preventive.plans.*`, `preventive.gate.*`, `preventive.vehicleTab.*`, `meterReadings.*`; enums com rótulo (`preventive.status.overdue`, `preventive.stage.to_schedule`, `preventive.deferReason.missing_part`, `preventive.remind.next_stop`, `preventive.trigger.km`); erros em `errors.*`. A regra em português sai de `trigger-sentence.ts` com plural do i18next e `Intl.NumberFormat` ("20 mil km", "3 meses", "250 horas de motor", "todo ano em outubro"); nenhuma frase montada por concatenação. O `translations.spec.ts` cobre os enums novos.
- **Notebook** denso e comparativo (as quatro etapas lado a lado na primeira tela); **tablet** com alvos de 44 px e as mesmas telas com container queries (a largura decide, como dizem os quadros "Mesma tela, a largura decide"); **celular** com folhas de baixo, abas presas, `Fab` do Novo que não colide com o voltar ao topo, formulário longo em tela inteira, campo de digitar com 16 px. Montar plano é no computador; no celular o plano é para consultar.
- **Escuro:** só tokens (`--danger` só no vencido, `--warning` só nesta semana e na peça que falta, `--success` só em estoque), conferido nos quadros da faixa Escuro.
- **Acessibilidade:** quadro e calendário operáveis por teclado (mover cartão sem arrastar: "Marcar dia" no cartão), anúncio do desfazer em `role="status"`, botões só com ícone com tooltip, `prefers-reduced-motion` no deslizar e na troca de etapa, foco no campo ao abrir (preventiva nova põe o foco em "Quando fazer").

## 6. Fatias

Prazos em dias de trabalho da arquiteta em par com o Claude, em ordem de grandeza. Cada fatia é vertical (API, tela e testes) e só fecha com os quadros listados batendo com o mockup, `pnpm verify` com o DS do npm, notebook e celular conferidos, copy revisada e a página de produto e de engenharia atualizadas.

| ID | Fatia | Proposta | Pronto quando | Depende de | Dias |
| --- | --- | --- | --- | --- | --- |
| 2.11 | Design system para a preventiva | | 1.45.0 publicada e o Truck nela; `MonthCalendar` com `dayInfo` e motivo, `GridPattern` linhas, `KanbanV2` sem borda e sem degradê com estados de soltar, `Checkbox` tri-estado publicados; calendário grande, planta selecionável, teclado e linha do tempo desenhados no DS e publicados antes das fatias que os usam | | 6 (+4 do calendário grande antes da 2.17) |
| 1.6 | Outbox, fila e jobs com lock (task existente) | | Evento gravado na mesma transação; reenvio não duplica; job diário roda uma vez por organização | | 4 |
| 2.12 | Km confiável | P0 | `meter_installs`, `meter_readings`, revisões; km de entrada da OS vira leitura (colunas duplicadas removidas); "Registrar km" no notebook e o km a conferir que não trava; fila "Km para conferir" (Confirmar, Corrigir) na gaveta da agenda e no celular; AST-6, AST-13, AST-17, AST-18 com teste. Quadros: `km`, `kmjump`, `nokm`, `p-nokm` | 1.11 (veículos), 2.3 (frentes) | 7 |
| 2.13 | Km da carreta pelo engate | P1 | Trechos por engate, km atual e km por dia por veículo; "ganharam 480 km pelo engate"; AST-12 e AST-20 com teste | 2.12, engate (já no código) | 4 |
| 2.14 | Posição no serviço | P2 | `position_level` no tipo de serviço (catálogo), posição na OS escolhida na planta, "sem posição" registrado, kit por posição, `service_last_done`; SVC-13, SVC-14 com teste; CHK-4 continua verde | 2.3, 2.11 (planta), 3.2.3 coordenada | 6 |
| 2.15 | Planos | P3 | Lista, criar (o que cobre, como começar: copiar e em branco), editor, preventiva, serviço e posição, conferir e salvar com impacto, versão nova, conflito e junção, sair sem salvar, exceção, arquivar e desfazer, só ver, intervalo estranho, sem eixos, sem sinal, estados, celular e tablet; PRV-1, 2, 4, 5, 13, 14; ADR-020 escrito. Quadros da faixa Planos, Criar plano, Preventiva, E se não der, Estados, Celular, Tablet, Escuro | 2.14, decisões 1, 2, 3 e 5 (padrão se não decididas) | 12 |
| 2.16 | Motor de vencimento | P3 | Atribuição pela precedência, ciclos pela chave natural, `preventive_due` e `agenda_cards` por evento e pelo job diário, projeção pelo km por dia, conclusão pelas sessões, aninhadas, conclusão em parte; PRV-3, 6, 8, 9, 15, 16 com teste e concorrência | 1.6, 2.13, 2.15, 2.4 (sessões, já no código) | 9 |
| 2.17 | Agenda | P5 | Quadro, lista, calendário (5 semanas, mês, semana), por serviço, resumo, filtros, busca com outra base, todos os estados, estresse, celular (abas, folha, puxar, deslizar), tablet e escuro. Quadros da faixa Visões, Estados, Estresse, Celular, Tablet, Escuro | 2.16, 2.11 (calendário grande) | 11 |
| 2.18 | Marcar dia e avulsa | P5 | Capacidade por dia, marcar dia, para vários, arrastar com recusa, remarcar no calendário, dia cheio, não veio no dia, preventiva avulsa, menu Novo e botão +; PRV-11, PRV-12 com concorrência. Quadros da faixa Marcar dia, `avulsa`, `p-avulsa`, `c-menu`, `c-sheet` | 2.17, decisão 4 | 7 |
| 2.19 | Gaveta e OS | P4 | Incluir na OS com posição e peças sugeridas, adiar uma e todas, lembrar de novo, juntar na mesma parada com o custo, desfazer em 10 s, duas pessoas ao mesmo tempo, OS fechada por outra pessoa (abrir OS nova), conjunto saiu, sem sinal, OS feita em parte, preventivas variadas; selo na OS e no "Precisa de atenção" do detalhe; PRV-7, PRV-10 com concorrência. Quadros da faixa Caminho principal, Gaveta, Juntar, E se não der | 2.17, 2.14, 2.6 (disponibilidade das peças), 2.9 (sem sinal) | 9 |
| 2.20 | Portaria | P4 | Chegando agora, busca, km com teclado, carretas engatadas, engate mudou, registrado com o que disparou, placa não encontrada, veículo de fora, km a conferir, sem sinal, 320, tablet, escuro. "Ler placa" depende do estudo (seção 8) | 2.12, 2.13, 2.11 (teclado), 2.9 | 7 (+2 de estudo do "Ler placa") |
| 2.21 | Aba Preventiva no veículo | | Próxima parada, 90 dias, preventivas do plano, km, exceções, histórico, no cavalo e na carreta, celular, tablet, escuro; portas de entrada (gaveta, veículos do plano, fila de km, portaria). Quadros da faixa Plano no veículo e Abrir o veículo | 1.15 (detalhe do veículo), 2.16 | 4 |
| 2.22 | Planos sugeridos | | Primeira vez com histórico ("a lona tem durado 58 mil km aqui") e sem histórico (manual do fabricante e eixos), rascunho pelos manuais, usar os 4 planos; durabilidade por tipo e posição numa tabela de agregação | 2.15, 2.14, catálogo de intervalos do fabricante (conteúdo da plataforma, ADR-016) | 7 |
| 2.23 | Obrigatório com certificado | | Gatilho de certificado, selo "Obrigatório" na agenda e na OS, número do certificado pedido ao concluir o serviço | 2.16, decisão 5 | 2 |
| 3.9 | SAP modo A e modo B | P6 | Modo A: plano do SAP só leitura, leituras como documento de medição (com o km da carreta), ordens do IP30 viram OS, "SAP com erro"; modo B: OS fechada com custo para custeio; `external_refs`, `data_ownership`, `integration_jobs` | 2.16, 1.6, contrato com a TI do cliente | 12 |

Total: cerca de 107 dias (perto de 21 semanas de uma dupla), mais a 1.6. Pelo [roadmap](./roadmap.md) a preventiva entra logo depois do lançamento; **a 2.12 e a 2.14 cabem antes**, para a preventiva nascer com histórico de km e de posição. A ordem acima é a de dependência; 2.20 pode correr em paralelo com 2.17 depois da 2.13.

## 7. Testes

Toda fatia entrega unitário e integração; sem teste a task não fecha.

| Fatia | Integração (Postgres real, papel sem BYPASSRLS) | Restrições (uma por invariante, tentando quebrar) | Concorrência | Unitário (domínio puro) |
| --- | --- | --- | --- | --- |
| 2.12 | Registrar, confirmar, corrigir, trocar painel, km de entrada da OS; idempotência da mesma chave e da chave com outro corpo | AST-6 (dois medidores), AST-17 (update e delete recusados, correção em outro medidor), AST-18 | Dois gestores conferindo a mesma leitura: um 200, outro 409 | `classifyReading` (salto, abaixo, limite por dia), `effectiveReading` |
| 2.13 | Leitura da tratora gera trechos das carretas em posição; tratora de fora no desengate; correção gera estorno | AST-20 (trecho repetido), trecho de leitura a conferir | Duas leituras da mesma tratora ao mesmo tempo | soma dos trechos, km por dia |
| 2.14 | Adicionar serviço com posição; veículo sem eixos; kit por posição; `service_last_done` na conclusão | SVC-13 (eixo de outro veículo, lado sem eixo no nível `axle_side`, update no snapshot), SVC-14 | | `ServicePosition.of`, quantidade por `per_position` |
| 2.15 | Criar, publicar versão, conflito com diferença, junção, arquivar e restaurar, exceção, plano do SAP recusando edição, impacto igual ao salvo | PRV-1 (update em versão publicada), PRV-2, PRV-4, PRV-5, PRV-14 | Duas pessoas salvando o mesmo plano: a segunda recebe 409 (`PLAN_VERSION_CONFLICT`) | `PlanVersion.validate`, `mergePlanDrafts`, impacto |
| 2.16 | Primeiro ciclo pelo histórico e por hoje, conclusão pelas sessões, aninhada, parcial, troca de conjunto, job diário duas vezes sem duplicar | PRV-3, PRV-6, PRV-9 (check de "sem km") | Conclusão do serviço e publicação de versão ao mesmo tempo; dois workers no mesmo evento | `evaluateDue` por gatilho e combinação, projeção, `resolvePlan` pela precedência, reinício das aninhadas, reinício parcial |
| 2.17 | Resumo e cartões batendo com o cenário do mockup (`_data/preventiva.js`) | | | `agenda-filters`, ordenação por urgência |
| 2.18 | Marcar, para vários, remarcar, não veio no dia pelo job, avulsa | PRV-11, PRV-12 | Dois planejadores marcando as últimas horas do mesmo sábado: um 409 `VISIT_DAY_FULL` | capacidade do dia, `board-drop` |
| 2.19 | Incluir com posição e peças sugeridas, adiar, juntar, desfazer, abrir OS nova com as preventivas | PRV-7, PRV-10 | **Duas pessoas incluindo no mesmo conjunto** (uma inclui 2, a outra recebe 409 com quem e qual OS e decide a que sobrou); incluir enquanto a OS é concluída | `drawer-selection` (tri-estado, tempo), custo de adiantar |
| 2.20 | Portaria completa, veículo de fora, salto, engate mudou, reenvio offline com a mesma chave | | Duas portarias registrando o mesmo cavalo | `km-entry` |
| 3.9 | Exportação com retry e leitura de volta; importação de ordem idempotente (mock só na fronteira do SAP) | | Reenvio do mesmo documento | tradução para documento de medição |

Em todas: teste gerado de isolamento e permissão para cada rota nova (PLT-2, PLT-4), teste rota × papel com as permissões novas, PLT-13 onde houver custo (custo de adiantar e peças só com `cost.view`), teste de plano de cada lista e busca, teste de acento em cada busca, `translations.spec.ts` com os enums novos e `form-fields.spec.ts` descobrindo os formulários novos. Todo bug achado começa com um teste que falha.

**Playwright (só jornadas críticas, 4.5):**

1. Portaria registra km com salto, a leitura fica a conferir, o gestor confirma na fila e a previsão volta.
2. Abrir o conjunto no pátio pela agenda, incluir 2 de 3 preventivas, adiar 1 com motivo, desfazer, incluir de novo; a OS mostra os serviços com a posição.
3. Concluir a OS em parte pelas sessões; o feito recomeça a contar e o que faltou volta em "A agendar".
4. Criar o plano Bitrem florestal pelo sugerido, conferir e salvar, ver a agenda filtrada.

## 8. Riscos, débitos e o que fica fora

### Riscos

| Risco | Efeito | O que fazer |
| --- | --- | --- |
| Sem outbox, fila e worker (1.6 ⬜) | O motor de vencimento não tem como rodar sozinho, como no v1 | 1.6 antes da 2.16; a 2.12 já grava o outbox |
| Volume do salvar plano (1.240 conjuntos, 3.720 veículos no estresse) | Transação longa e lenta | Inserção em lote por `insert ... select`; meta de comando < 300 ms vale para planos até 500 veículos **(suposição)**; acima disso o salvar responde rápido e a criação dos ciclos sai por evento, com o impacto já mostrado antes |
| Duas transações no `RequestParts` | Padrão errado copiado para incluir na OS | ADR-020 e correção no mesmo ciclo da 2.19 |
| `location_kinds` × `position_level` | Quebrar o lugar da falha dos checklists (CHK-4) | Troca única na 2.14 com os testes de checklist juntos |
| Turno sem base | Horas livres erradas por base | Capacidade por boxes × trechos de trabalho (suposição da 3.7); ajuste por base depois |
| "Chega quinta" na peça que falta | Não existe compra com previsão de chegada | A tela mostra "Falta 1" sem a data até existir compra; **atualizar o mockup antes da 2.19** ou decidir de onde vem a data |
| "Voltou de viagem" e "chega hoje" na portaria | Não há dado de viagem sem telemetria | "Chegando agora" = visitas marcadas para hoje e veículos com parada sem entrada; **atualizar o texto do mockup antes da 2.20** |
| "Ler placa" pela câmera | Reconhecimento de placa no aparelho não está no stack | Estudo de 2 dias na 2.20 (biblioteca no aparelho, sem custo por chamada); sem solução boa, o botão sai do mockup antes do código |
| "Avisar a transportadora por e-mail" | E-mail transacional (1.8) não existe | O campo aparece só quando a 1.8 estiver pronta, senão o mockup muda |
| Sem sinal na gaveta e na portaria | Depende da fila local (2.9) | 2.19 e 2.20 depois da 2.9, ou sem o estado "Sem sinal" até lá, com o mockup ajustado |
| Modelo em texto livre no cadastro | Plano por modelo não pega veículos escritos diferente | Chave normalizada; normalização na importação (1.12) |
| Planos do SAP e API de confirmação não verificados | 3.9 pode mudar de forma | Reunião com a TI do cliente antes da 3.9 |
| Título da lista de planos | O mockup mostra "Planos" na barra e "Planos de preventiva" no corpo | Seguir a exceção da lista de OS (sem modo console) e registrar em interface-e-ux |

### Débitos que nascem conscientes

- Capacidade da oficina sem ajuste manual por base e sem feriados (`org_holidays` não está no código).
- Custo de adiantar ("usa 6% da lona antes") calculado pelo intervalo do plano; pela vida real da peça só depois da 2.22.
- Durabilidade "Aqui dura 58 mil km" só com histórico suficiente; antes disso a linha não aparece (seção sem dado some).
- Rascunho do plano só no aparelho: trocar de computador perde o rascunho (igual aos modelos de checklist).

### Fora deste plano

- **Telemetria** (Sascar, Autotrac, Cobli): só com API real em mãos; a fonte `telematics` já existe em `meter_readings`.
- **Conformidade** (atrasou quanto, adiantou quanto, vida útil gasta, corretiva × preventiva no tempo): Analytics, pilar Prevenção. A preventiva grava os fatos que ele precisa (`counts_as_late`, km e data de cada conclusão, origem do serviço).
- Notificação ativa do vencido fora do pátio (push, e-mail): depois da 1.8.
- Cadastro de documentos do veículo (decisão 5).


## Guia da tela (aprovado em 29/11/2026)

Componente novo do DS (`ScreenGuide`), usado primeiro na Agenda e em Planos e depois em qualquer tela nova ou complexa do ecossistema.

- **Onde abre:** ícone **?** na barra do topo, ao lado do avatar (celular: no topo azul); tecla `?`. Não é botão flutuante.
- **Não incomoda:** convite pequeno só na primeira visita àquela tela, dispensável e que não volta; quem já viu só recebe o ponto de "mudou" quando a tela muda de verdade. Memória por pessoa e por tela (servidor, não `localStorage`, no app real).
- **Passeio:** no máximo 6 passos; cada passo ilumina um elemento só; título diz o que significa, corpo diz por que importa; **nunca repete valores da tela** (o texto é fixo, nos arquivos de tradução); ação como botão; **Dica** opcional dizendo qual decisão aquilo ajuda.
- **Fim:** "O que é cada coisa" (glossário com a amostra visual real) e "Isso ajudou?" (liga com a proposta Aprender com o cliente).
- **Fonte do desenho:** os dois mockups aprovados (grupo "Guia da tela" na barra de estados) e `static/mockups/truck/_kit/guide.js`.

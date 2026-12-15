---
title: "Analytics"
sidebar_position: 8
tags: [schema, v2, analytics, indicadores, agregacoes, ativos]
---

# Analytics

Modelo de leitura do Analytics ([ADR-025](../adrs/adr-025-modelo-de-leitura-do-analytics.md)), migration 0099. Tudo aqui é derivado: cada dia de veículo é recalculado inteiro a partir das portas de fatos (KPI-5), então as linhas são substituídas e apagadas livremente e nada aqui é histórico. Todas as tabelas têm `org_id`, RLS habilitado e forçado.

## Tabelas

| Tabela | Chave | O que guarda |
| --- | --- | --- |
| `analytics_dirty_days` | `(org_id, vehicle_id, day)` | Dias de veículo esperando recálculo; marcados pelo consumidor e pelo job de relógio, tirados pelo drain (`for update skip locked`) |
| `asset_day_facts` | `(org_id, vehicle_id, day)` | Um veículo num dia do calendário da organização, só para dias com ao menos um minuto na frota |
| `asset_day_failures` | único `(org_id, vehicle_id, work_order_id, system_component_id)` com `nulls not distinct` | Uma falha por veículo, OS corretiva e sistema (raiz do componente); sem componente = sistema nulo |
| `fleet_day_rollup` | único `(org_id, day, base_id, carrier_id, workshop_id, asset_type, currency)` com `nulls not distinct` | A frota do dia somada pelos cortes dos filtros; refeita inteira para cada dia tocado |
| `asset_current_state` | `(org_id, vehicle_id)` | Onde o veículo está agora (parados agora) |

### `asset_day_facts`

| Coluna | Tipo | Significado |
| --- | --- | --- |
| `vehicle_kind`, `asset_type` | text | Tipo do veículo e tipo de ativo derivado (`assetTypeOf`: semirreboque leva o tipo do conjunto, solto fica `semi_trailer`) |
| `base_id`, `carrier_id`, `trailer_set_id`, `set_type_code` | uuid/text | Retrato no último minuto do dia na frota (ou agora, para hoje); `carrier_id` nulo = frota própria |
| `workshop_id` | uuid | Oficina responsável; nulo até a fatia 3 (check `is null` até a FK existir) |
| `brand`, `model`, `manufacture_year` | | Cadastro atual do veículo (sem histórico) |
| `reserve` | boolean | Reserva com histórico; nulo até o cadastro da reserva |
| `period_min` | int | Minutos do dia no calendário (para hoje, até o cálculo) |
| `planned_min` | int | Minutos do dia com o veículo na frota (status `active`); denominador da disponibilidade |
| `downtime_corrective_min`, `downtime_waiting_part_min`, `downtime_roadside_min`, `downtime_preventive_min` | int | Baldes de parado que não se sobrepõem; soma ≤ `planned_min` (check) |
| `corrective_stops`, `roadside_breakdowns`, `failures` | smallint | Paradas não planejadas que começaram no dia, quebras na estrada que começaram no dia, falhas do dia |
| `km`, `km_estimated`, `moved` | numeric(12,1), boolean, gerado `km > 0` | Km do dia; nulo sem leitura que cubra o dia |
| `cost_parts`, `cost_labor`, `currency` | numeric(14,2), char(3) | Peças (entregue − devolvido, custo congelado) e mão de obra (custo congelado da sessão) do dia |
| `computed_at` | timestamptz | Quando o dia foi calculado; dia anterior calculado antes de terminar é refeito |

## Portas de fatos

| Porta | Módulo | Lê |
| --- | --- | --- |
| `AssetFacts` | assets | Status no tempo (AST-16), base, transportadora, slot no conjunto e tipo do conjunto; leituras efetivas de odômetro e hubodômetro; trechos de km do engate não estornados; membros do conjunto |
| `MaintenanceFacts` | maintenance | Paradas (veículo ou conjunto), OS com frentes e fim (finalizada/cancelada), transições (pausas por peça), serviços com o sistema (raiz do componente), mão de obra congelada |
| `StockFacts` | stock | Entregas e devoluções das requisições das OS, com custo congelado |
| `PreventiveFacts` | preventive | Visitas agendadas criadas antes de uma parada; alvo de uma visita |

## Consumidor e jobs

| Peça | Quando | O que faz |
| --- | --- | --- |
| `analytics-facts` (consumidor) | Eventos de veículo, conjunto, OS, serviço, parada, sessão, estoque, leitura, medidor, km do engate e visita remarcada | Marca os dias de cada veículo atingido, do início do fato até hoje (ou até a próxima leitura, para km) |
| `analytics-facts-drain` | `*/5 * * * *` | Lotes de 200 dias de veículo por transação, até 50 lotes por organização |
| `analytics-facts-clock` | `*/15 * * * *` | Marca hoje para quem está parado e hoje e ontem para a frota sem linha ou com ontem calculado antes de terminar; depois drena |
| `pnpm analytics:rebuild --org --from --to` | Manual, e ao trocar a regra de disponibilidade | Recalcula todos os dias do intervalo, 25 veículos × 31 dias por transação |

Índices novos nas tabelas de origem, na mesma migration: `trailer_set_slots (org_id, vehicle_id, started_at)`, `vehicle_stoppages (org_id, trailer_set_id, stopped_at desc, id desc)`, `vehicle_operators (org_id, vehicle_id, started_at)`, `preventive_visits` por veículo e por conjunto com `created_at`, `vehicles (org_id, id)`, `meter_installs (org_id, vehicle_id)`. Teste de plano: `test/analytics/facts.query-plans.spec.ts`.

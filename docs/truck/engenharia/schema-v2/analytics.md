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
| `asset_day_failures` | único `(org_id, vehicle_id, work_order_id, system_component_id)` com `nulls not distinct` | Uma falha por veículo, OS corretiva e sistema (raiz do componente); sem componente = sistema nulo, e só quando nenhum serviço da OS tem sistema (`failuresOfOrder`, `vehicle-day.spec.ts` e `facts.http.spec.ts`) |
| `asset_day_part_replacements` | `(org_id, vehicle_id, day, work_order_service_id)` | Um serviço que recebeu peça no dia (migration 0115): sistema, componente logo abaixo dele, a peça de maior valor no dia (empate pelo menor id) e a marca dela, com o retrato do dia como `asset_day_failures`; lido em sequência por `asset_day_part_replacements_sequence_idx` |
| `fleet_day_rollup` | único `(org_id, day, base_id, carrier_id, workshop_id, asset_type, currency)` com `nulls not distinct` | A frota do dia somada pelos cortes dos filtros, inclusive por oficina (`workshop_id` com FK desde a 0102); refeita inteira para cada dia tocado |
| `asset_month_facts` | único `(org_id, month, vehicle_id, base_id, carrier_id, workshop_id, asset_type, manufacture_year, currency)` com `nulls not distinct` | Os dias de cada veículo somados por mês e pelos cortes dos dias (migration 0104), para as páginas de análise lerem os meses inteiros de um período em uma linha por veículo e só as pontas em `asset_day_facts`; o motor refaz os meses de todo veículo-dia que recalcula. Dias calculados antes da 0104 só entram aqui com `pnpm analytics:rebuild` |
| `asset_current_state` | `(org_id, vehicle_id)` | Onde o veículo está agora (parados agora) |
| `asset_day_part_waits` | `(org_id, vehicle_id, day, pause_id)` | Minutos em que cada pausa de OS esperando peça segurou o veículo no dia (migration 0112), com o retrato do dia (tipo, base, transportadora); cada minuto do balde `downtime_waiting_part_min` vai para a pausa mais antiga que o cobre, então as pausas somam o balde. FK para o dia e para a transição. Escrita pelo motor junto com o dia |
| `asset_day_downtime_causes` | único `(org_id, vehicle_id, day, cause, system_component_id)` com `nulls not distinct` | O que segurou o veículo em cada minuto do balde `downtime_corrective_min` do dia (migration 0116): `repair` com o sistema, `before_first_work`, `waiting_bay_or_staff` e `other`, com o retrato do dia (tipo, base, transportadora, oficina); as causas de um dia somam o balde corretivo. FK para o dia e para o componente. Escrita pelo motor junto com o dia; dias calculados antes da 0116 só ganham causas com `pnpm analytics:rebuild` (até lá viram Outros). Lida só pelo motor, por veículo e dia, para a causa principal de cada parada em `asset_stops` (o índice por dia saiu na 0119, junto com a `asset_month_downtime_causes`) |
| `asset_stops` | chave `(org_id, vehicle_id, start_day)`, FK para `vehicles` | Cada parada não planejada lida dos dias como a Ficha lê (migration 0118): do primeiro ao último dia, quantas paradas começaram, minutos, se esperou peça e a causa principal (`waiting_part`, `repair`, `waiting_shop`, `roadside`, `other`; `other` sem minutos). O motor refaz as paradas em volta de todo veículo-dia que recalcula, da fronteira anterior ao primeiro dia tocado à seguinte (parada corretiva nova ou dia sem parada não planejada) |
| `asset_stop_months` | único `(org_id, vehicle_id, start_day, month, dims)` com `nulls not distinct`; índice `(org_id, month, main_cause)` | Os minutos de cada parada por mês e pelas dimensões dos seus dias (tipo, unidade, transportadora, oficina), com a causa principal copiada para o chip filtrar no SQL. Meses inteiros vêm daqui; as pontas do período, dos dias |
| `part_wait_parts` | `(org_id, pause_id, part_request_item_id)` | Os itens de requisição que cada pausa esperou (vínculo WO-11), com peça e depósito; reescrita pelo motor para as pausas dos dias que recalcula |
| `part_stock_days` | `(org_id, depot_id, part_id, day)` | Saldo de fechamento de uma peça num depósito por dia local, só nos dias com movimentação (`numeric(14,4)`); refeito inteiro do razão a cada `stock_movement.recorded` daquele par e no `analytics:rebuild` |

### `asset_day_facts`

| Coluna | Tipo | Significado |
| --- | --- | --- |
| `vehicle_kind`, `asset_type` | text | Tipo do veículo e tipo de ativo derivado (`assetTypeOf`: semirreboque leva o tipo do conjunto, solto fica `semi_trailer`) |
| `base_id`, `carrier_id`, `trailer_set_id`, `set_type_code` | uuid/text | Retrato no último minuto do dia na frota (ou agora, para hoje); `carrier_id` nulo = frota própria |
| `workshop_id` | uuid | Oficina responsável no retrato do dia (`vehicle_workshops`, sem os cancelados), FK para `workshops` desde a migration 0102; nulo = oficina própria |
| `brand`, `model`, `manufacture_year` | | Cadastro atual do veículo (sem histórico) |
| `reserve` | boolean | Veículo na reserva no retrato do dia (`vehicle_reserve_periods`, sem os cancelados) |
| `period_min` | int | Minutos do dia no calendário (para hoje, até o cálculo) |
| `planned_min` | int | Minutos do dia com o veículo na frota (status `active`); denominador da disponibilidade |
| `downtime_corrective_min`, `downtime_waiting_part_min`, `downtime_roadside_min`, `downtime_preventive_min` | int | Baldes de parado que não se sobrepõem; soma ≤ `planned_min` (check) |
| `corrective_stops`, `roadside_breakdowns`, `failures` | smallint | Paradas não planejadas que começaram no dia, quebras na estrada que começaram no dia, falhas do dia |
| `km`, `km_estimated`, `moved` | numeric(12,1), boolean, gerado `km > 0` | Km do dia; nulo sem leitura que cubra o dia |
| `cost_parts`, `cost_labor`, `currency` | numeric(14,2), char(3) | Peças (entregue − devolvido, custo congelado) e mão de obra (custo congelado da sessão) do dia |
| `computed_at` | timestamptz | Quando o dia foi calculado; dia anterior calculado antes de terminar é refeito |

## Metas, contratos e políticas com vigência

Migration 0100 ([ADR-026](../adrs/adr-026-metas-contratos-e-politicas-com-vigencia.md)). Ao contrário do modelo de leitura, aqui é histórico: só insert e fechamento do período aberto (gatilho `goal_period_guard`, que recusa apagar e qualquer outra mudança com `GOAL_PERIOD_IMMUTABLE`), sem `delete` para o usuário da aplicação. Cada dono numera os seus períodos com `version`; a escrita fecha o período lido com `where version = $v and upper(valid) = 'infinity'` e insere o próximo, na mesma transação. Sem linha, vale o padrão do Facter.

| Tabela | Dono do período | Vigência | O que guarda |
| --- | --- | --- | --- |
| `analytics_setting_periods` | `(org_id, setting, subject)` | `tstzrange`, para a chave poder mudar duas vezes no mesmo dia | Meta geral de disponibilidade (`percent` 50 a 100), regra (`exclude_planned` ou `count_all`), meta de km entre falhas (`amount` 1.000 a 500.000), dias para ocioso (1 a 90), cada alerta (`enabled`, `subject` = tipo do cartão) e os papéis do resumo de segunda (`roles`) |
| `partner_commitments` | `(org_id, partner_kind, partner_key)` | `daterange` | Disponibilidade contratada (50 a 100) por transportadora (`carrier_id` com FK), por oficina parceira (`workshop_id` com FK, `partner_kind = 'workshop'`, desde a 0102) ou da frota própria (`own_fleet`); um parceiro por linha (check `num_nonnulls(carrier_id, workshop_id) <= 1`); `partner_key` gerada (`coalesce(carrier_id, workshop_id, uuid nulo)`) para o índice e a exclusão |
| `asset_type_policies` | `(org_id, asset_type)` | `daterange` | Idade de renovação (1 a 40 anos), valor da hora parada e custo de manter por mês (`numeric(14,2)` com `currency`, opcionais) |
| `base_reserve_targets` | `(org_id, base_id)` | `daterange` | Quantos ativos a unidade deve ter na reserva (0 a 999), FK composta para `bases` |

Cada tabela tem `exclude using gist (org_id, dono, valid with &&)` (GOAL-1) e único `(org_id, dono, version)` (GOAL-2); `created_by` e `closed_by` apontam para `actors`. Índices novos: `vehicles (org_id, kind)` e `trailer_sets (org_id, type_id)` sem os apagados, para a lista de tipos do quadro. Trocar a regra de disponibilidade grava `analytics.availability_rule_changed` no outbox; o consumidor `analytics-availability-rule` marca todos os dias já calculados para o drain. Teste de plano: `test/analytics/goals.query-plans.spec.ts`; restrições: `test/analytics/goals.constraints.spec.ts`.

## Resumo de Ativos (leitura)

`GET /analytics/assets/summary?period&from&to&scope&baseId&assetType` (`indicator.view`), fatia 4.1.6. Lê só o modelo de leitura: `fleet_day_rollup` (disponibilidade, km, falhas, minutos parados por motivo), `asset_day_facts` de um dia (idade) e `asset_current_state` (parados agora). Escopo B aplicado no SQL; base fora do alcance é `403 BASE_OUT_OF_SCOPE`; período inválido é `422 INVALID_PERIOD` (personalizado até 731 dias).

| Bloco | Regra |
| --- | --- |
| Período e comparação | `comparisonRange` pura: os mesmos dias um ano antes (29 de fevereiro vira 28); mês passado compara o mês inteiro; 12 meses compara com os 12 anteriores |
| Contagem da frota | Um conjunto só na tela toda: os ativos **na frota no último dia do período** (`asset_day_facts.planned_min > 0` em `period.to`). É a base da disponibilidade, da idade (com e sem ano) e das causas, e o mesmo conjunto de "parados agora" (`asset_current_state` sem `out_of_fleet`) quando o período termina hoje |
| Disponibilidade | Pela regra da organização no fim do período (`exclude_planned` ou `count_all`), com a meta do mês, o ano anterior e a base (a contagem da frota) |
| Km entre falhas | Km sobre falhas; `firstSignal` abaixo de 20 falhas |
| Idade média | Ano do fim do período menos o de fabricação; ativos sem ano contados à parte (a tela leva a `/vehicles?sem-ano=1`, que pede `missingYear=true`); acima da idade de renovação pela política do tipo |
| Parados agora | `asset_current_state` por motivo; as partes somam o total; a barra é parte da frota (`inFleet`) |
| Utilização | `{ state: 'no_source' }` até haver telemetria ou viagens |
| Série | 12 meses com os dois anos e a meta de cada mês; o mês aberto compara os mesmos dias |
| O que explica a distância | Cada grupo explica `peso × (disponibilidade − meta)` (peso = parte dos minutos medidos), e as partes somam a distância. **Causa é parte própria da frota:** a quebra precisa de 2 grupos ou mais com ativos na frota (a contagem acima, por grupo); grupo com todos os ativos não explica nada. Tenta na ordem tipo, unidade, transportadora, oficina responsável e ano de fabricação (este lê `asset_day_facts` do período, só quando os outros não servem, e só aparece se somar o mesmo que o rollup); a primeira que servir vale; nenhuma, o bloco some. Até 3 causas, só grupos com ativos, na direção da distância; **grupo sem valor na dimensão (sem unidade, sem oficina responsável, sem ano) nunca é causa**, fica em `Outros`, e se só ele explicaria, a quebra passa para a próxima (a frota própria, sem transportadora, é grupo com nome e pode ser causa; o insight `gap_cause` da Disponibilidade segue a mesma regra); `Outros` traz `{ points, assets }` com os ativos que sobram (os minutos de quem saiu da frota no período entram nele); se as causas ficariam com todos os ativos e `Outros` sem nenhum, a menor volta para `Outros`. Cada causa traz `assets`. Regra pura em `domain/gap-causes.ts` (`explainGap`, `firstExplained`) com teste de fixtures; custo da hora parada só com `cost.view` |
| Atenção | `{ detecting: false, items: [] }` até existir detector |
| Aprendendo | `history.learning` com menos de 183 dias de histórico |

`GET /vehicles` e `GET /vehicles/counts` aceitam `missingYear=true`: só os veículos sem ano de fabricação, os que a idade deixa de fora (teste de plano em `workshops.query-plans.spec.ts`).

Índices: os da fatia 4 bastam. Teste de plano: `test/analytics/assets-summary.query-plans.spec.ts`; desempenho com 700 ativos × 2 anos (p95 ≈ 70 ms, meta 300 ms): `assets-summary.performance.spec.ts`. Para preencher o modelo de leitura de uma organização com histórico: `pnpm analytics:rebuild --org <id> --from <primeiro dia> --to <hoje>` (na demo: `--org 3333d3f6-400d-4f95-a8e6-6bd4bb38cc33 --from 2026-08-24`).

## Páginas de análise de Ativos (leitura)

Fatias 4.1.7 a 4.1.11, funcionalidade `analytics/assets-analysis`. Todas com `indicator.view`, os mesmos filtros do resumo (`period`, `from`, `to`, `scope`, `baseId`, `assetType`), escopo B no SQL, base fora do alcance `403 BASE_OUT_OF_SCOPE`, período inválido `422 INVALID_PERIOD`, `dataAsOf`, `history.learning` e `insights` só como `{ kind, params }` quando há um fato por trás (a tela escreve as palavras). Dinheiro só com `cost.view`; sem ela, `null`. Lêem só o modelo de leitura; nomes de unidade, transportadora e oficina, placa e modelo vêm de `AssetFacts.subjectNames` e `vehicleCards`, número da OS e nome do componente de `MaintenanceFacts.labels`. Os totais por veículo e por tipo e ano de um período leem os meses inteiros de `asset_month_facts` e só os dias das pontas de `asset_day_facts` (`splitByMonths`), o que deixa um ano em 12 linhas por veículo. As listas por trás de um número ordenam a frota em memória (no máximo 20 mil linhas, sem `Sort` no banco) e paginam por cursor (id do veículo, limite 100); cursor de um veículo que saiu da lista é `409 LIST_CHANGED`.

| Rota | O que entrega |
| --- | --- |
| `GET /analytics/assets/availability?by=carrier\|workshop\|base\|asset_type&subject` | Total da frota (valor, ano anterior, meta geral com `validFrom`, ativos no último dia, horas paradas não planejadas); uma linha por transportadora, oficina, unidade ou tipo (`key` nulo = própria, oficina própria ou sem unidade) com valor, ano anterior, referência (`contract` do parceiro que valia no fim do período, senão `fleet_goal`), ativos e horas paradas; as linhas somam os ativos do total. `subject` (id, código do tipo ou `none`) devolve os 12 meses da linha contra a referência de cada mês. Parados agora por motivo. Insights: `gap_cause` (a linha que mais explica a distância da meta geral, como no resumo) e `waiting_part_now` (parados esperando peça na linha mais abaixo da referência) |
| `GET /analytics/assets/availability/stops?by&subject&month&cause&cursor&limit` | As paradas do recorte, da linha e do mês, a mais longa no período primeiro (cursor `vehicleId_dia`, limite até 100; o cartão pede 5): horas e paradas do recorte, a média dos 12 meses anteriores do mesmo recorte (`againstAverage` só fora da faixa de 5% e com 20 paradas ou mais), os chips de causa com horas (maior resto inteiro, Outros por último) e, por parada, início, fim, minutos no período e inteiros, causa, transportadora do dia em que começou, OS e peças. A Ficha lê `asset_stops` também e devolve a causa principal de cada parada |
| `GET /analytics/assets/availability/stops/export` | A mesma lista em planilha (`writeXlsx`, em blocos de 500, mesma ordem), com os filtros na primeira linha e a aba Como ler; o motivo no texto das telas ("Esperando lona de freio", "Reparo de pneus e rodagem"); acima de `MAX_EXPORT_ROWS`, `422 EXPORT_TOO_LARGE` |
| `GET /analytics/assets/stopped?by&subject&bucket&cursor&limit` | Os parados agora (`asset_current_state`), por motivo e do mais antigo ao mais novo, com placa, tipo, ano, OS, transportadora, unidade e custo da espera (horas desde o início × hora parada do tipo); total e contagem por motivo de toda a lista |
| `GET /analytics/assets/reliability?system` | Km entre falhas do período contra a meta (com `validFrom`) e os mesmos dias do ano anterior, falhas, `firstSignal` abaixo de 20 falhas; 12 meses com a meta de cada mês; a ponte da meta à frota por tipo e ano de fabricação (contribuição ponderada `(km − meta·falhas)/falhas da frota`, arredondada pelo maior resto para os passos somarem exatamente total − meta; no máximo 6 passos, o resto vira "Outros" do tipo ou da frota); falhas por sistema (5 + Outros, com ano anterior) e o sistema pedido, ou o de mais falhas, por componente (4 + Outros; `key` nulo = sem componente; `system=none` abre as falhas sem sistema). Insights: `system_up` e `worst_group` |
| `GET /analytics/assets/failing?system&group=tipo:ano&cause=returned\|preventive_overdue&cursor&limit` | Os veículos por trás de um sistema ou grupo (com `cause`, só os que tiveram falha que voltou ou com a preventiva vencida, os mesmos que `why` conta), mais falhas primeiro, com placa, tipo e ano do dia da última falha, transportadora, unidade, os componentes distintos com a contagem (ou os sistemas, sem sistema escolhido), quantas vezes a falha voltou e em quantos dias no mínimo, e onde está agora com as peças que espera (para o link de Faltas); total de veículos, falhas e parados agora da lista inteira |
| `GET /analytics/assets/failing/export?system&group` | A lista de Ativos com falha em XLSX, com os filtros e a ordem da página: linha de contexto (empresa, sistema, período, filtros, quando foi gerada), cabeçalho travado e com filtro, uma linha por ativo com número e data como tipo, e a aba "Como ler". Lê a ordem uma vez e os detalhes em blocos de 500 veículos, cada um na sua transação, e escreve em stream; acima de 10 mil ativos responde 422 `EXPORT_TOO_LARGE` antes de escrever. Medido: 10 mil ativos em 0,5 s, arquivo de 631 KB e +49 MB de pico de RSS (`failing-export.performance.spec.ts`) |
| `GET /analytics/assets/failing/overview?system&group&by=carrier\|base\|workshop\|age` | A análise de Ativos com falha (4.1.8b): as falhas do sujeito contra os mesmos dias do ano anterior; ativos com falha contra a frota do último dia; quem tem mais de uma falha e quantas; quantos ativos tiveram falha que voltou em menos de 30 dias do reparo; onde concentra (componentes do sistema, ou sistemas), somando o total com a linha sem componente; e a quebra por transportadora, unidade, oficina ou idade (dentro, acima da idade de renovação, sem ano) com parte das falhas e parte dos ativos em inteiros que somam 100, no máximo 5 linhas e Outros. `firstSignal` abaixo de 20 falhas (`firmFailures`): sem conclusão de grupo; a partir de 20, `overShare` quando a parte das falhas passa de 1,5 vez a dos ativos e `standout` é a linha com o maior excesso. Com um sistema nomeado, `why`: as falhas que voltaram e as que começaram com a preventiva do sistema vencida ou adiada, cada uma com os ativos; e quanto o componente do sistema mais trocado no período durou entre trocas (km de `asset_day_facts` entre a troca anterior e esta, do mesmo veículo e componente, olhando 730 dias para trás), com as duas marcas de mais trocas (3 ou mais cada) a partir de 20 falhas |
| `GET /analytics/assets/renewal?chartType` | Idade média da frota no último dia do período (ano de referência menos o ano de fabricação, sem ano fica de fora e é contado à parte) contra o mesmo dia do ano anterior; ativos acima da idade de renovação do tipo (política vigente no último dia, senão o padrão do tipo) e os pontos de disponibilidade que eles tiram contra os do mesmo tipo dentro da idade; custo a mais por mês (custo por ativo acima da idade menos o dos dentro da idade, vezes os ativos, nos meses do período; só com `cost.view`); menu de tipos da frota com quantos passaram; o gráfico do tipo pedido, ou do que tem mais acima, com paradas corretivas por ativo em cada faixa de idade (de 1 em 1 ano, de 2 em 2 acima de 10 anos de renovação) e as transportadoras de cada faixa; os acima da idade por tipo e transportadora (anos, paradas e horas paradas por ativo, custo a mais), os grupos somando o tipo. Insight: `above_age_stops` |
| `GET /analytics/assets/above-renewal-age?carrier&cursor&limit` | Os ativos acima da idade de renovação, mais caros no período primeiro, com placa, modelo, ano, idade, transportadora, unidade, paradas, horas paradas, custo (`cost.view`) e onde está agora; `carrier=none` é a frota própria |
| `GET /analytics/assets/utilization` | Km por ativo do período (km lido dividido pelos ativos da frota no último dia que tiveram km; os sem km contados à parte, `estimated` quando parte do km é estimada) contra os mesmos dias do ano anterior, por unidade e por tipo; reserva de cada unidade (ativos marcados como reserva no último dia) contra a reserva planejada que valia no último dia, com o total, o planejado e quantas unidades estão abaixo. Utilização e ociosos voltam `{ state: 'no_source' }` até o Truck gravar as horas em operação. Insights: `lowest_km_per_asset` e `reserve_short` |
| `GET /analytics/assets/vehicles/:vehicleId` | Ficha do ativo (fatia 4.1.11): os 12 meses que terminam no fim do período; os filtros dizem com quem ele é comparado (a média dos ativos do recorte). Disponibilidade, paradas corretivas, custo de manutenção por km (só com `cost.view`) e idade contra o recorte; a série dos 12 meses com o recorte e a referência de cada mês (contrato da transportadora, senão a meta geral); onde está agora com a OS; `window.measuredFrom` quando o histórico do ativo começa depois; `firstSignal` abaixo de 30 dias medidos (sem custo e sem insights). Insights: `asset_cost_per_km_above`, `asset_availability_below`, `asset_stops_above`, `asset_repeated_part` (a peça com 2 OS ou mais) e `asset_longest_stop_now`. Veículo de outra empresa, de base fora do alcance ou sem dias para quem tem escopo B: `404 ANALYTICS_ASSET_NOT_FOUND` |
| `GET /analytics/assets/vehicles/:vehicleId/stops?cursor&limit` | As paradas não planejadas do ativo na mesma janela, a mais nova primeiro: dia de início, dias parados somados até a próxima parada ou um dia sem parada, se esperou peça, se foi pane na estrada, se ainda está parado, as OS e as peças (componente, senão o sistema); cursor pelo dia de início |

A falha guarda o componente abaixo do sistema (`asset_day_failures.component_id`, migration 0103): o ramo mais frequente entre os serviços da mesma OS e sistema, empate pelo menor id; nulo quando o serviço é do próprio sistema. Linhas gravadas antes da 0103 ficam sem componente até `pnpm analytics:rebuild`.

A falha guarda também o dia em que a parada que ela abriu terminou (`asset_day_failures.repaired_on`, migration 0114; nulo enquanto parado) e o retrato do dia (tipo, unidade, transportadora, oficina, ano), como `asset_day_part_waits`, para que Ativos com falha corte e quebre as falhas sem juntar `asset_day_facts`. "Voltou": nova falha do mesmo veículo e sistema com menos de 30 dias entre o reparo e o dia da falha (`dia − reparo − 1 < 30`), lida com `lag` sobre `asset_day_failures_sequence_idx`, na ordem do índice, olhando 120 dias para trás. A 0114 preenche o retrato das linhas existentes na mesma transação, com o RLS forçado desligado nas duas tabelas durante o preenchimento; o reparo das linhas antigas chega com `pnpm analytics:rebuild`. Teste: `test/platform/newest-migration-on-data.spec.ts` roda a migration mais nova sobre dados.

A falha guarda se a preventiva do sistema estava vencida ou adiada quando a parada começou (`asset_day_failures.preventive_overdue`, migration 0115): o motor pede à porta da preventiva os ciclos do veículo (dia de vencimento pela regra do ciclo aberto, intervalo de km, primeiro adiamento sem estorno) e conta o km desde o início do ciclo pelos trechos de km; o sistema do ciclo é a raiz do componente padrão do tipo de serviço. Exceções do plano não se aplicam ao passado. Linhas antigas ficam `false`, e as trocas de peça vazias, até `pnpm analytics:rebuild`.

Teste de plano: `test/analytics/assets-analysis.query-plans.spec.ts`; desempenho com 700 ativos × 2 anos de dias, buffers frios, p95 por página abaixo de 300 ms: `assets-analysis.performance.spec.ts`.

### O que segurou o veículo (causas do balde corretivo)

Cada minuto corretivo de uma parada não planejada vai para uma causa só (`correctiveCauses` em `vehicle-day.ts`; a parada mais antiga é dona do minuto), nesta ordem: em sessão de trabalho → `repair` com o sistema do serviço (a sessão começada por último; empate pelo menor serviço); OS pausada sem box ou sem mecânico, até a próxima transição → `waiting_bay_or_staff`; do início da parada até o primeiro trabalho (primeira sessão, ou o fim das OS) → `before_first_work`; outras pausas não planejadas e depois do fim de todas as OS → `other`; o que sobra entre sessões fica com o reparo da sessão que terminou por último. Fechar uma sessão marca o veículo desde o início dela (KPI-5). Testes: `vehicle-day.spec.ts`, `value-assurance.http.spec.ts` (referência minuto a minuto independente), `value-indicators.http.spec.ts` (grupos = total, = Resumo, = ponto do gráfico; ativos de cada grupo), `assets-availability-loss.http.spec.ts` (números à mão, mês, linha, papel por base, permissão, outra empresa), plano em `assets-analysis.query-plans.spec.ts` e p95 em `assets-analysis.performance.spec.ts` (64 ms no pior corte com 700 ativos e 2 anos, cache frio, lendo os meses de `asset_month_downtime_causes`; o mês = soma dos dias em `value-assurance.http.spec.ts`).

## Precisa de atenção

Fatia 4.1.12, funcionalidade `analytics/attention`, migrations 0109 (tabelas), 0110 (custo) e 0111 (peça, efeito e resposta, fatias 4.1.12a e 4.1.15).

| Tabela | Chave | O que guarda |
| --- | --- | --- |
| `attention_items` | único `(org_id, kind, subject_key)` | Um problema da empresa toda: `waiting_part_stops` (transportadora e tipo esperando peça), `over_renewal_age` (tipo acima da idade de renovação, só quando já tira 0,1 p.p. ou mais da disponibilidade em 30 dias; os outros ficam em Idade e renovação), `carrier_below_contract` (transportadora abaixo do contrato). Estado `new`, `in_progress`, `returned` ou `resolved`, pontos de disponibilidade em 30 dias, custo por mês (`cost numeric(14,2)` com `currency`, os dois nulos juntos) e `version` |
| `attention_item_transitions` | `(org_id, item_id, at)` | Cada mudança de estado, só insert |
| `attention_actions` | `(org_id, item_id, created_at desc)`, `(org_id, created_at desc, id desc)` | O que vamos fazer, quem cuida (`owner_actor_id`) e prazo; só insert |
| `attention_effects` | único `(org_id, action_id, seq)` | Cada medição de uma ação: indicador (`availability` ou `stops_per_asset`), antes e depois, os mesmos dias de um ano antes, efeito, comparação (`last_year` ou `before_after`), veredito, `final`, dia em que a condição sumiu, custo da espera antes e depois. Só insert; a última é a de maior `seq` |
| `attention_action_answers` | único `(org_id, action_id)` | "Foi feita" (`done`) ou "Não precisou" (`not_needed`), uma vez, com autor; só insert |

- **Ciclo (ATT-1):** o job `analytics-attention-detect` (`40 * * * *`, uma vez por organização) abre `new`, volta `returned` quando um resolvido reaparece e só resolve depois de 3 dias seguidos com a condição desligada. "Vamos agir" passa de `new`/`returned` para `in_progress` com escrita condicional (`where state in (...) and version = $v`); zero linhas é `409 ATTENTION_ITEM_CHANGED`/`ATTENTION_ITEM_ALREADY_IN_PROGRESS`.
- **Custo:** minutos parados que o item explica × valor da hora parada da política do tipo (centavos). Abaixo do contrato não tem custo. Sai na API só com `cost.view`; sem ela o campo não existe.
- **Leitura:** `GET /analytics/attention` (`indicator.view`), lista da empresa toda (não segue os filtros), os 20 mais pesados; transportadora abaixo do contrato some enquanto a mesma transportadora tem espera de peça viva. `GET /analytics/attention/in-progress` por cursor. `GET /analytics/attention/owners` e `POST /analytics/attention/:id/act` (`indicator.act`, `Idempotency-Key`). Quem tem escopo B vê `reach: 'bases'` e lista vazia.
- **Peça (4.1.12a):** o item de espera guarda `part_name` (só quando é uma peça só), `parts` e `waiting_since` (o ativo que espera há mais tempo; cada ativo espera desde o pedido mais antigo de peça que a OS dele ainda espera, ou, sem peça nomeada, desde o início da parada: `waitingSinceOf`, a mesma regra do cartão e de Ver por quê). Vem das esperas abertas da Manutenção (`MaintenanceFacts.openWaits`) e da interface pública do Estoque (`PartRequestQueries.awaitedItemFacts`); o título conta os dias desde o pedido, o rodapé do cartão a idade da parada.
- **Visibilidade:** a lista mostra só o que a última rodada dos detectores ainda vê (`clear_since` nulo); os 3 dias limpos decidem quando o item resolve, não se aparece. "Dentro da meta" não cita a idade de renovação enquanto houver ativo acima dela, mesmo sem alerta.
- **Decisão e efeito (4.1.15):** D = dia da ação no calendário da empresa, N = 30 dias (espera e contrato) ou 90 (renovação). Antes = D−N..D−1, depois = D..D+N−1; o resultado sai em D+N, até lá "Ainda é cedo". Indicador: disponibilidade da transportadora (p.p.) ou paradas corretivas por ativo do tipo (%; menor é melhor). Efeito = (depois − antes) − (o mesmo em 2025) quando há histórico do ano anterior; sem ele, só antes e depois. Limiares: disponibilidade ±1,0 p.p.; paradas por ativo ±10%. "Voltou antes da ação" quando o item resolve entre o dia da ação e o prazo sem resposta: "Foi feita" devolve aos números, "Não precisou" encerra e sai da lista. Medido pelo job de hora em hora depois dos detectores (uma vez por dia por ação, ou quando o veredito muda), ao agir e ao responder; lê `fleet_day_rollup` e `asset_day_facts`, nunca o histórico de OS. Em andamento lista ações: medindo e com resultado (o resultado fica 30 dias); o resumo mostra os resultados dos últimos 7 dias (até 3). `GET /analytics/attention/actions/:id` (`indicator.view`), `POST /analytics/attention/actions/:id/answer` (`indicator.act`, `Idempotency-Key`). Custo da espera antes e depois só com `cost.view`.
- **Dev:** `pnpm db:seed-dev-attention` dá à demo um caso de cada detector (só local, recusa `NODE_ENV=production`, idempotente).

## Ver por quê

Fatia 4.1.16, funcionalidade `analytics/attention-why`, sem migration (os índices de `asset_day_facts` e `asset_day_failures` já cobrem as leituras). A tela fica em `/analytics/assets/why/:attentionItemId?q=<pergunta>`: a pergunta atual mora no endereço, e o link copiado volta ao mesmo ponto.

- **Perguntas por tipo:** abaixo do contrato `when` → `why` → `os`; espera de peça `part` → `os`; acima da idade `aged` → `why` (barras em par, acima e dentro da idade) → `os` (só as paradas do sistema achado).
- **Leituras (`indicator.view`):** `GET /analytics/attention/:id/why` (item, janela, quem já cuida), `/assets` (por cursor, 5 por página, mais parados primeiro; dias a dia por ativo, dias que o contrato aceita, idades e comparação com os do tipo dentro da idade), `/systems` (dias por sistema somando o total por maior resto, "voltou N dias depois do conserto", "Só N paradas até agora" abaixo de 20 paradas), `/work-orders` (por cursor, mais antigas primeiro, `system` opcional; retrabalho por `rework_of_id`, a linha de foco e o ativo com mais paradas), `/waits` (só espera de peça: peça, pedido, fornecedor do cadastro da peça, dias de diagnóstico e de espera). Quem lê só algumas unidades recebe `403 ATTENTION_OUT_OF_REACH`; pergunta que não vale para o tipo, `404 ATTENTION_STEP_NOT_AVAILABLE`.
- **Janela:** a mesma dos detectores (últimos 30 dias até hoje); paradas que começaram antes são lidas com 90 dias de folga para achar o início.
- **Custo de manutenção:** peças e mão de obra dos `asset_day_facts` nos dias de cada parada, só com `cost.view` (sem ela o campo não sai). Não é o custo da espera do cartão.
- **Dados de outros módulos** só pelas portas: `MaintenanceFacts.notes/openWaits`, `StockFacts.requestedParts`, `AssetFacts.vehicleCards`. Não existe previsão de entrega do fornecedor; a resposta da peça diz o fornecedor do cadastro.
- **Testes:** `attention-why.http.spec.ts` (números exatos, retrabalho, cursor, sem `cost.view`, escopo de base, outra organização), `attention-why.query-plans.spec.ts` (sem seq scan e sem sort) e `attention-why.performance.spec.ts` (700 ativos, p95 < 300 ms com o cache frio).

## Peças · Faltas

Fatia 4.1.13, funcionalidade `analytics/part-shortages`, migration 0112. A tela fica em `/analytics/parts/shortages`.

- **Falta:** um item de requisição que uma pausa da OS esperando peça esperou; pausa sem item ligado é uma falta sem peça. Pausa de serviço não entra (o balde de espera é por OS).
- **Leituras (`indicator.view`):** `GET /analytics/parts/shortages` (filtros do período, `depotId`, `partId`, `carrier` = uuid ou `none` para a frota própria): totais (faltas, minutos de espera e ativos, cada pausa e veículo contado uma vez), custo da espera = minutos × hora parada da política do tipo no fim do período, só com `cost.view` (`waitCostComplete` falso quando algum tipo não tem valor), faltas por peça, opções de depósito e peça contadas sob o outro filtro, o estoque semanal da peça no depósito (quando há peça e um depósito só) contra o mesmo dia da semana do ano anterior e o mínimo no fim do período, e os insights `shortages_top_part` e `stock_below_minimum`. `GET /analytics/parts/shortages/list` por cursor (`pauseId:itemId`, limite 100; maior espera primeiro), com as colunas que variam; cursor que saiu da lista é `409 LIST_CHANGED`.
- **Ficha do ativo:** `shortage` diz a peça e o depósito da última pausa do veículo com peça nomeada nos 12 meses da ficha e quantas vezes ela faltou ali para a transportadora do veículo; o card relacionado abre Faltas com o mesmo recorte.
- **Escopo B** no SQL pelas bases do dia; nomes de peça e depósito por `StockFacts.partLabels/depotLabels`, número da OS por `MaintenanceFacts.labels`.
- **Testes:** `part-shortages.http.spec.ts` (números exatos, filtros, cursor, sem `cost.view`, escopo de base, outra organização, ficha), `facts.http.spec.ts` (pausa → `asset_day_part_waits` e `part_wait_parts`, estoque pelo evento e pelo rebuild, KPI-5), `part-shortages.query-plans.spec.ts` e `part-shortages.performance.spec.ts` (700 ativos em 12 meses, p95 < 300 ms com o cache frio).
- **Demo local:** `pnpm db:seed-dev-shortages` (só banco local, idempotente) e depois `pnpm analytics:rebuild`.

## Custo (plano, 4.2.1 a 4.2.7)

Plano de engenharia do pilar Custo, começando pelo Resumo do mockup aprovado (`static/mockups/truck/analytics-custo/`, seção R). As perguntas de produto foram respondidas em 17/12/2026 (Decisões, no fim desta seção).

### O que o Resumo pede

| Bloco | Número | Regra |
| --- | --- | --- |
| Número grande | Gasto com manutenção no período | Peças + mão de obra + pneus + serviços de fora + socorro, o que o dono paga; comparado com os mesmos dias de um ano antes (`comparisonRange`, igual a Ativos) |
| Frase do número | Onde o ano deve fechar | Faixa da previsão (abaixo) e, com orçamento, a distância em % para ele |
| Ao lado | Orçamento do ano ou o ano anterior | Com orçamento: o do ano, quanto sobra para os dias que faltam e quanto o gasto está acima ou abaixo do previsto até hoje (meses inteiros + o mês aberto pelos dias). Sem orçamento: o ano anterior no mesmo período e como ele fechou |
| Segunda linha | Custo de manutenção por km | Gasto ÷ km do mesmo recorte (`fleet_day_rollup`), contra o ano anterior; km rodados como contexto |
| Segunda linha | Ativos que custam mais que o grupo | Custo por km 20% ou mais acima da média do mesmo tipo e faixa de idade; quantos de quantos e o valor a mais que a média do grupo |
| Gráfico | Gasto por mês | 12 meses, cada mês em planejado e não planejado; a referência de cada mês é o orçamento do mês quando existe, senão o mesmo mês do ano anterior; o mês aberto compara os mesmos dias |
| Clique no mês | OS não planejadas do mês | Total, contagem de OS, chips por tipo (Corretiva, Socorro, Retrabalho) com o valor, a mais cara primeiro, cursor |
| Aviso embaixo do gráfico | Evitável do mês | Soma das OS não planejadas com uma causa evitável (abaixo), leva à página O que era evitável |
| Filtros | Período, unidade, tipo | Os mesmos de Ativos, com as contagens e as saídas do corte vazio; "Sem o custo de N transportadoras" quando alguma fica de fora (abaixo) |

### Fatos: o que já está gravado e o que falta

| Fato | Onde está | Situação |
| --- | --- | --- |
| Peças | `stock_movements` das requisições da OS (entregue − devolvido), `unit_cost` congelado na movimentação; `StockFacts.partCosts` já traz a OS | Gravado. Vai para o dia da movimentação |
| Mão de obra | `work_sessions.labor_cost` com `hourly_cost` congelado do cargo na data (ADR-009); `MaintenanceFacts.laborCosts` | Gravado. Vai para o dia em que a sessão termina. Falta trazer a OS e o serviço da sessão na porta (hoje só veículo e valor) |
| Serviço de fora (oficina parceira) | Nada | **Falta.** Valor cobrado por OS (ADR-011, decisão 5: o dono usa o valor cobrado). Proposta: `work_order_charges` (abaixo), lançado na OS por quem tem `cost.manage` (ou permissão nova) |
| Socorro | Nada. A quebra na estrada é reconhecida pelo motivo da parada (`breakdown`, `accident`, `tire`) | **Falta.** Mesmo `work_order_charges` com `kind = 'roadside'`, ligado à OS da parada |
| Pneus | `serialized_items.acquisition_cost` na entrada e `tire_retread_batch_items.cost` na volta da recapagem; a montagem (`serialized_item_events.installed`) não leva OS nem custo | **Falta atribuir ao ativo.** Proposta: o custo da vida do pneu (compra na vida 0, recapagem nas outras) vai para o ativo no dia da primeira montagem daquela vida; pneu que sai por requisição da OS já está em Peças e não conta duas vezes |
| Planejado × não planejado | Tipo da OS (`preventive`, `inspection`, `overhaul`, `corrective`, `emergency`), serviço de retrabalho (`work_order_services.rework_of_id`), parada na estrada | Gravado. Regra abaixo |
| Evitável: corretiva depois de preventiva vencida | `asset_day_failures.preventive_overdue` (migration 0115), por OS e sistema | Gravado. O custo é o dos serviços daquele sistema naquela OS |
| Evitável: retrabalho | `rework_of_id` e a falha que voltou da 0115 (mesmo sistema no mesmo ativo depois do conserto) | Gravado. O custo é o do serviço refeito |
| Evitável: garantia não acionada | `serialized_items.warranty_until`; troca do item (`removed`, `scrapped`) sem OS | **Falta:** o evento de garantia acionada e o vínculo da troca com a OS. Até lá a causa fica fora, com a linha apagada que diz quando entra |
| Evitável: pane com aviso aberto | Nada liga o socorro ao checklist reprovado ou à preventiva | **Falta** (já dito no mockup); fica fora nesta fase |
| Transportadora sem custo | Nada; hoje todo custo é o das OS desta organização | **Falta.** Proposta abaixo |

**Regra de classe (uma função só, pura, com teste: `classifyCost`, em `analytics/facts/domain/cost-class.ts`):** na ordem, o socorro cobrado é **não planejado** `roadside` (decisão 3: o conserto da quebra é Corretiva); o serviço com `rework_of_id` é **não planejado** `rework`, evitável por retrabalho, mesmo numa OS preventiva; a vida do pneu e todo valor de OS `preventive`, `inspection` ou `overhaul` são **planejado** (decisão 4); o resto é **não planejado** `corrective`, evitável quando uma preventiva do sistema do serviço estava vencida ou adiada no início da parada da OS (o mesmo juízo da falha, `preventiveOverdueAt`). As partes somam o total do mês.

**Tabela nova de fato (histórico, só insert, correção por estorno):**

| Tabela | Chave | O que guarda |
| --- | --- | --- |
| `work_order_charges` (migration 0120) | `id`; FK `(org_id, work_order_id, vehicle_id)` para a frente da OS | O que alguém de fora cobrou numa OS: `kind` (`external_service`, `roadside`), fornecedor ou oficina (FK, no máximo um), documento, `amount numeric(14,2)` + `currency`, `charged_at` (relógio do servidor), autor; `reverses_id` para o estorno: o valor só é negativo no estorno (check), o estorno repete OS, veículo, tipo e moeda com o valor oposto (gatilho `WORK_ORDER_CHARGE_REVERSAL_MISMATCH`) e cada cobrança tem no máximo um (índice único). A repetição do pedido é barrada pelo `Idempotency-Key` da plataforma. A aplicação só tem `select, insert`. Evento `work_order.charge_recorded` no outbox |
| `carrier_cost_sources` (migration 0120) | `(org_id, carrier_id)`, `daterange`, `version` (ADR-026) | De onde vem o custo dos ativos da transportadora: `this_org` (padrão, sem linha) ou `none`. Mesmo desenho de `partner_commitments` (exclusão por período, `goal_period_guard`) |

A montagem de pneu passa a publicar `serialized_item.installed` por gatilho em `serialized_item_events` (como `stock_movement.recorded`), para o dia do ativo ser recalculado. O custo da vida é lido na porta `StockFacts.tireLifeCosts`: a vida começa na compra (`acquisition_cost`) e de novo em cada `retreaded` (o `cost` do evento); a primeira montagem depois desse começo leva o valor; vida sem custo conhecido fica fora.

### Modelo de leitura

Mesmo motor de fatos (ADR-025): o consumidor marca os dias de placa tocados (movimentação, sessão, cobrança, montagem de pneu, mudança de classe da OS) e o drain recalcula. Nada de varredura na requisição.

| Tabela | Chave | O que guarda |
| --- | --- | --- |
| `asset_day_costs` | único `(org_id, vehicle_id, day, work_order_id, work_order_service_id, category)` com `nulls not distinct` | Cada valor do dia por OS e serviço (serviço nulo para cobrança da OS inteira): `category` (`parts`, `labor`, `tires`, `external`, `roadside`), `class` (`planned`, `unplanned`), `unplanned_kind`, `avoidable_cause` (`preventive_overdue`, `rework`, nulo), o retrato do dia (tipo, unidade, transportadora, oficina, ano) e `amount`. Refeito com o dia |
| `cost_month_rollup` | único `(org_id, month, base_id, carrier_id, workshop_id, asset_type, class, unplanned_kind, category, currency)` com `nulls not distinct` | Os dias somados por mês e corte, para o Resumo ler 24 meses em poucas linhas; as pontas do período vêm de `asset_day_costs` |
| `work_order_cost_months` | único `(org_id, month, work_order_id, vehicle_id, class, unplanned_kind, asset_type, base_id, carrier_id, workshop_id, currency)` com `nulls not distinct`; índice `(org_id, month, class, amount desc, work_order_id)` | O valor de cada OS num mês por tipo não planejado e corte (uma OS com conserto e socorro tem duas linhas, para os chips por tipo somarem), com o evitável e o primeiro dia, para a lista do mês sair ordenada do índice, sem sort |

`asset_day_facts.cost_parts` e `cost_labor` continuam como estão e passam a ser a soma de `asset_day_costs` daquelas categorias (invariante novo, KPI-6, testado no `value-assurance`); a Ficha passa a ler o total de todas as categorias, para o custo por km ser o mesmo nas duas telas. O custo por veículo no mês para "Ativos que custam mais que o grupo" vem de `asset_month_facts` com uma coluna nova `cost_other` (pneus, fora e socorro).

### Feito (4.2.2 e 4.2.3, 17/12/2026)

- **Fatos:** migration 0120; `POST /work-orders/:id/charges` (`work_order.finish` na rota e `cost.view` no caso de uso, `Idempotency-Key`; o veículo é o da OS ou o informado quando ela tem várias; socorro só em OS aberta por parada na estrada, `breakdown`, `accident` ou `tire`; OS cancelada recusa) e `POST /work-orders/:id/charges/:chargeId/reverse`. Erros: `WORK_ORDER_CHARGE_INVALID_AMOUNT`, `…_NOT_ROADSIDE`, `…_VEHICLE_REQUIRED`, `…_VEHICLE_NOT_IN_ORDER`, `…_PARTNER_NOT_FOUND`, `…_NOT_FOUND`, `…_ALREADY_REVERSED` (409, inclusive quando duas pessoas estornam juntas). `POST /carriers/:id/cost-source` (`indicator.goal_manage`) e o `costSource` de cada transportadora no quadro de Metas. As portas de mão de obra e serviço trazem a OS, o serviço e o retrabalho.
- **Modelo de leitura:** migration 0121 (`asset_day_costs`, `cost_month_rollup`, `work_order_cost_months`, `cost_other` em `asset_day_facts`, `fleet_day_rollup` e `asset_month_facts`). O motor grava os valores do dia junto com o dia e refaz os meses tocados (`rebuildCostMonths`). Os dias já calculados ganham os custos com `pnpm analytics:rebuild`.
- **Testes:** `cost-class.spec.ts` e `vehicle-day.spec.ts` (classe e soma do dia), `cost-facts.http.spec.ts` (frota conhecida com socorro, serviço de fora estornado e as duas vidas de um pneu; eventos = rebuild; RLS; restrições), `work-order-charges.http.spec.ts` (comando, permissão, idempotência, concorrência, restrições do estorno), `value-assurance` (KPI-6), testes de plano das consultas novas.
- **Falta:** a tela de lançar a cobrança (mockup antes) e as leituras do Resumo (4.2.5 em diante).
- **Ficha (17/12/2026):** a Ficha, as leituras da análise e o porquê de um item de atenção somam `cost_parts + cost_labor + cost_other`, então o custo por km é o mesmo nas duas telas (`assets-sheet.http.spec.ts`).
- **Demo e carga (4.2.7, parte de dados):** `pnpm db:seed-dev-costs` (depois de `db:seed-dev-history` e de `db:seed-dev-tires`) grava o guincho de toda OS de socorro, serviço de fora em parte das corretivas (uma lançada errada, estornada e lançada de novo), vidas de pneu novas e recapadas, o orçamento de 2026 sazonal (definido em janeiro, revisto em julho) e duas transportadoras sem custo. O gerador `db:seed-load` grava o mesmo em volume. Falta medir o p95 das leituras do Resumo, que ainda não existem.

### Orçamento (Metas e alertas)

Segue o ADR-026 (vigência, só insert e fechamento, `version`):

| Tabela | Dono do período | Vigência | O que guarda |
| --- | --- | --- | --- |
| `cost_budgets` | `(org_id, year)` | `tstzrange` | O orçamento da empresa num ano em 12 valores mensais (`months numeric(14,2)[]`, check de 12 posições, sem nulo e nenhum negativo) com `currency`. Sem orçamento por unidade nesta fase (decisão 6) |

- Escrever: `POST /analytics/goals/budgets/:year` com `{ value: [12 valores], version }` (comando é rota de ação; `indicator.goal_manage` na rota e `cost.view` no caso de uso, `Idempotency-Key`, `version` lida; vale a partir do instante salvo; fecha o período aberto e insere o novo na mesma transação). Ler: `GET /analytics/goals/budgets/:year` (`indicator.view` na rota e `cost.view` no caso de uso; sem ele, 403 `COST_VIEW_REQUIRED`, porque a resposta é só dinheiro). A resposta traz os 12 meses, o total, quem definiu, desde quando, a `version` e o histórico de versões com o fim de cada uma. Valor fora de 0 a 1 bilhão por mês, com fração de centavo, ano fora de 2000 a 2100 ou outra quantidade de meses: `GOAL_VALUE_OUT_OF_RANGE`.
- **Feito (backend, 17/12/2026):** migration 0122 (exclusão por `(org_id, year)`, versão única, `goal_period_guard`, RLS forçado); testes em `goals.http.spec.ts` (caminho feliz, revisão com histórico, recusas, permissão, outra empresa, concorrência), `goals.constraints.spec.ts`, `goals.query-plans.spec.ts`, `goal-domain.spec.ts` e a matriz de papéis. A seção no Metas e alertas espera o mockup.
- O Resumo usa o orçamento vigente no fim do período. Leitor de uma unidade compara com o ano anterior, porque o orçamento é da empresa.
- A tela de cadastro no Metas e alertas precisa de mockup antes do código.

### Previsão do fim do ano

Simples e explicável, uma função pura com teste:

- **No ritmo recente:** gasto até hoje + média por dia dos últimos 90 dias × dias que faltam.
- **Como no ano anterior:** gasto até hoje + o que o ano anterior gastou nos dias que faltam × (gasto do ano até hoje ÷ o mesmo período do ano anterior).
- A faixa vai da menor à maior das duas, arredondada a 0,1 mi (ou a 10 mil abaixo de 1 mi). Sem ano anterior, só o ritmo recente, valor único. Menos de 60 dias de custo no ano: sem previsão, a frase some.
- Com orçamento: a distância em % de cada ponta da faixa para ele ("1% a 4% acima do orçamento").

### Transportadoras sem custo

Hoje o custo vem só das OS desta organização. A transportadora que mantém a frota fora (e, depois, a que não concede o nível "valores cobrados" pelo ADR-011) deixa os ativos dela com custo zero, o que puxa o custo por km para baixo. Proposta: uma política por transportadora com vigência, `carrier_cost_sources` (`(org_id, carrier_id)`, `daterange`, `source` = `this_org` ou `none`), padrão `this_org`. Ativos de transportadora com `none` saem do gasto **e** dos km do Resumo, e a barra de filtros diz "Sem o custo de N transportadoras" com os nomes no tooltip. Quando o compartilhamento existir, a concessão com nível `billed` ou `full` passa a valer como fonte.

### API

| Rota | Permissão | O que devolve |
| --- | --- | --- |
| `GET /analytics/cost/summary?period&from&to&scope&baseId&assetType` | `indicator.view` e `cost.view` | Gasto do período e do ano anterior, como o ano anterior fechou, previsão, orçamento (anual, até hoje, sobra), custo por km e km, ativos acima do grupo, a série de 12 meses (planejado, não planejado, referência e o tipo dela), evitável do mês do fim do período, transportadoras de fora, filtros com contagem, `insights` como `{ kind, params }`, `dataAsOf` |
| `GET /analytics/cost/unplanned?month&kind&cursor&limit` | as mesmas | A lista do mês clicado: total, OS, chips por tipo com valor, linhas por cursor (placa, serviço principal, OS, dia, transportadora, valor) |
| `GET /analytics/cost/ways-out` | as mesmas | As saídas do corte vazio, como em Ativos, com o gasto como prévia |
| `GET` e `PUT /analytics/goals/budgets` | acima | Orçamento |

Sem `cost.view` o pilar inteiro responde `403` com o código `COST_VIEW_REQUIRED` (a tela mostra "O Custo mostra valores que você não pode ver"). Escopo B no SQL, base fora do alcance `403 BASE_OUT_OF_SCOPE`, período inválido `422 INVALID_PERIOD`, igual a Ativos. As rotas entram no `RouteAccessAudit` e no `role-matrix`.

### Feito (4.2.5, 17/12/2026)

Módulo `modules/analytics/cost-summary` (domínio puro com teste, repositório Prisma no `AnalyticsUnitOfWork`, três casos de uso, um controller).

- **Valores:** dinheiro sai como texto decimal com centavos (`"4095.50"`), nunca número com vírgula flutuante; custo por km com 2 casas.
- **Fatos no lugar de `insights`:** a resposta traz os fatos de que as frases precisam (`unplannedRisingSince`, `avoidable` do último mês, `aboveGroup`, `costlessCarriers`, `forecast`), e a web monta o texto pela tradução. Nenhum texto sai da API.
- **Orçamento:** só no corte da empresa inteira (sem unidade, tipo ou escopo de parceiros); com corte, a referência de cada mês é o ano anterior. Vale a versão vigente no fim do período; antes da primeira versão salva, vale a primeira (orçamento cadastrado em dezembro ainda planeja os meses anteriores). O mês aberto compara com o orçamento proporcional aos dias.
- **Transportadora sem custo:** a origem vigente no último dia do mês (ou hoje, no mês aberto) vale para o mês inteiro, no gasto, nos km, na lista e nas saídas. Assim a coluna de um mês não mistura duas regras.
- **Marcador de alta:** 3 ou mais meses seguidos, terminando no último, com não planejado acima do mesmo mês do ano anterior; `unplannedRisingSince` é o primeiro deles.
- **Card do grupo:** ativo com km e ano de fabricação, em grupo (tipo + faixa de idade 0–2, 3–5, 6–8, 9+) de 2 ou mais; acima quando o custo por km passa de 1,2× o do grupo; `extra` é o que gastou além do custo por km do grupo.
- **Lista do mês (`/unplanned`):** uma linha por OS, veículo e tipo, da mais cara para a mais barata; cursor `valor~OS~veículo~tipo`, limite até 100; chips por tipo só com os que têm valor; o mesmo mês do ano anterior (os mesmos dias, no mês aberto). Migration 0123 troca o índice da lista para levar a ordem inteira (`amount desc, work_order_id, vehicle_id, unplanned_kind`), sem sort.
- **Testes:** `cost-summary.http.spec.ts` (números à mão: classes, orçamento × corte, lista e páginas, transportadora sem custo, saídas, 403 `COST_VIEW_REQUIRED`, `BASE_OUT_OF_SCOPE`, `INVALID_PERIOD`), `cost-summary-domain.spec.ts` (previsão, arredondamento, grupo, alta, orçamento até a data), `cost-summary.query-plans.spec.ts` (todas as consultas, com e sem transportadora sem custo) e `cost-summary.performance.spec.ts` (700 ativos, 2 anos, cache frio: p95 medido de ~76 ms no Resumo e ~26 ms na lista). As rotas estão no `role-matrix` e no `RouteAccessAudit` (só dinheiro).

### Testes e desempenho

- Integração com números feitos à mão: classe de cada valor, mês que cruza o ano, OS aberta num mês e paga no outro, estorno de cobrança, pneu montado, transportadora sem custo, orçamento que muda no meio do ano, previsão sem ano anterior e com menos de 60 dias.
- Restrições: estorno soma zero, orçamento com 12 meses e sem sobreposição (GOAL-1, GOAL-2), `asset_day_costs` com FK para o dia.
- `value-assurance`: categorias somam `cost_parts` + `cost_labor` do dia (KPI-6), mês = soma dos dias, eventos + drain = rebuild; `value-indicators` com Custo.
- Plano: cada consulta nova sem seq scan e sem sort; índices na mesma migration.
- Carga: o gerador do `_load` ganha cobranças, socorro e pneus; p95 < 300 ms com o cache frio para o Resumo (este mês, 12 meses, ano) e < 200 ms para a lista do mês.
- Demo: `db:seed-dev-history` ganha cobranças de fora e socorro, o orçamento de 2026 por mês e duas transportadoras sem custo; `analytics:rebuild` depois.

### Decisões (17/12/2026, revisáveis)

As perguntas de produto do plano, respondidas. Cada uma é **decisão, revisável**: a usuária pode mudar ao ver as telas.

1. **Cobrança de fora e socorro:** lançada na OS por quem fecha o serviço de fora, não no recebimento da nota; o ERP entra depois, pelo outbox. É um campo novo de operação: mockup no `facter-docs` antes do código da tela; fatos e modelo de leitura vêm antes.
2. **Pneu:** o custo da vida vai para o ativo na primeira montagem daquela vida. O fato (montagem e custo da vida) fica gravado, então a regra de atribuição pode mudar sem perder nada.
3. **Socorro** é só o valor do guincho ou atendimento cobrado; o conserto da quebra é Corretiva.
4. **Inspeção e reforma** (`inspection`, `overhaul`) são planejado.
5. **Grupo** de "Ativos que custam mais que o grupo": tipo + faixa de idade 0 a 2, 3 a 5, 6 a 8 e 9 anos ou mais.
6. **Orçamento** só da empresa nesta fase (sem unidade).
7. **Transportadora sem custo:** marcada à mão, com vigência (`carrier_cost_sources`).
8. **Links para páginas que ainda não existem** ("Ver por que subiu", "Ver os N ativos") ficam escondidos até as páginas chegarem.
9. **Marcador "Não planejado sobe desde …":** 3 meses seguidos acima do mesmo mês do ano anterior.
10. **Permissão para lançar cobrança:** nenhuma nova; editar a OS + `cost.view`.

## Carga e desempenho (4.1.14)

Medido em 17/12/2026 num banco local separado (`facter_truck_v2_load`), com `pnpm db:seed-load`: uma organização com 700 ativos (260 cavalos, 120 caminhões, 220 semirreboques, 60 dollies, 40 reboques; 40 conjuntos rodotrem), 6 bases, 9 transportadoras, 2 oficinas, 100 mil OS em 25 meses com paradas, pausas esperando peça, sessões, requisições, movimentações de estoque e leituras de km semanais. O gerador só roda em banco local cujo nome termina em `_load` e nunca com `NODE_ENV=production`.

- **Reconstrução (`analytics:rebuild`, 25 meses, 700 ativos):** 219 s, 532.700 dias de placa, 900 pares peça × depósito; pico de memória de 494 MB (RSS). Antes de 4.1.14 o processo morria em 4,5 GB perto do ativo 525: cada `Intl.DateTimeFormat` criado por instante (`localDayIn`, `startOfLocalDay`) guarda memória do ICU fora do heap do JS, que só volta com GC completo. Agora todo formatador da API nasce em `platform/time/intl-format.ts`, um por localidade e opções, e fica guardado.

### Quando o modelo é recalculado

- **Operação normal é incremental, por evento.** O consumidor marca só os dias de placa que um fato toca (`analytics_dirty_days`); o job `analytics-facts-drain` (a cada 5 min) recalcula até 50 lotes de 200 dias de placa por organização, um lote por transação, e o `analytics-facts-clock` (a cada 15 min) fecha o dia que acabou e atualiza hoje dos parados. Nenhuma requisição recalcula nada; as telas leem só o modelo pronto. Os dois jobs rodam uma vez por período em todos os workers (lock consultivo por job e período).
- **Troca da regra de disponibilidade** ("contar todas as paradas" × "sem a preventiva planejada"): o evento marca todos os dias já calculados e o mesmo drain refaz em lotes. As marcas ficam no banco, então um worker que cai continua de onde parou; 532 mil dias de placa levam ~4 min de drain em lotes (o mesmo ritmo da reconstrução), espalhados pelas rodadas de 5 min (10 mil dias de placa por rodada, ~4,5 h para 700 ativos × 25 meses).
- **Reconstrução completa (`pnpm analytics:rebuild --org --from --to`)** só em migration que muda o que um dia grava, na primeira carga de uma organização que já tinha histórico, ou para corrigir o modelo. Página de 25 veículos por vez, cada bloco de 31 dias numa transação; ao fim de cada página grava o ponto em `analytics_rebuild_runs` (migration 0113). Rodar de novo com o mesmo período depois de uma queda continua do último veículo terminado; uma segunda reconstrução da organização é recusada (`ANALYTICS_REBUILD_RUNNING`) enquanto o batimento da primeira tem menos de 2 min.
- **Limite de memória:** `pnpm worker` e `pnpm analytics:rebuild` rodam com `--max-old-space-size=768`; o container do worker deve subir com limite de 1 GB (ainda não há manifesto de produção; vale quando ele nascer, ADR-012). O heap medido fica abaixo de 250 MB e o RSS abaixo de 500 MB.
- **Travas no CI:** `intl-format.spec.ts` falha se `Intl.DateTimeFormat`, `NumberFormat` ou outro formatador for criado fora de `intl-format.ts`, e se 100 mil instantes crescerem a memória mais de 64 MB (um formatador por chamada crescia 1,3 GB); `facts-rebuild.spec.ts` reconstrói um ano de 40 ativos parados todo dia e falha se o processo crescer mais de 256 MB (hoje ~135 MB; com um formatador por instante, ~400 MB), e prova o recomeço do ponto e a recusa da segunda execução.
- **Armazenamento do modelo de leitura:** 274 MB para 700 ativos × 25 meses (`asset_day_facts` 167 MB, `asset_day_failures` 37 MB, `fleet_day_rollup` 28 MB, `part_stock_days` 19 MB, `asset_day_part_waits` 13 MB, o resto abaixo de 6 MB). Cada página de 25 veículos da reconstrução regrava o `fleet_day_rollup` do período: depois de reconstruir tudo a tabela fica com ~17× o tamanho até o `vacuum` devolver o espaço (481 MB antes do `vacuum full`). Dá para reconstruir o rollup uma vez só no fim, se a reconstrução virar rotina.
- **p95 das leituras** (ms, de 10 a 20 chamadas com o banco tirado do cache do Postgres e 30 com ele quente; API local com o código de 17/12 depois das correções abaixo, Postgres 17):

| Leitura | Frio | Quente | Meta |
| --- | --- | --- | --- |
| Resumo, este mês | 35 | 30 | 300 |
| Resumo, 12 meses | 50 | 48 | 300 |
| Resumo, este ano, só parceiros | 53 | 71 | 300 |
| Resumo, base e tipo | 19 | 17 | 300 |
| Disponibilidade por transportadora | 29 | 7 | 300 |
| Disponibilidade por base, 12 meses | 45 | 68 | 300 |
| Disponibilidade de uma transportadora | 14 | 13 | 300 |
| Parados agora (lista) | 13 | 4 | 200 |
| Parados de uma transportadora | 4 | 4 | 200 |
| Confiabilidade | 53 | 26 | 300 |
| Confiabilidade, 12 meses por tipo | 63 | 57 | 300 |
| Ativos com falha, 12 meses (lista) | 42 | 21 | 200 |
| Falhas, 12 meses (lista) | 103 | 51 | 200 |
| Renovação | 15 | 12 | 300 |
| Acima da idade de renovação (lista) | 11 | 11 | 200 |
| Utilização | 22 | 16 | 300 |
| Utilização, 12 meses | 58 | 42 | 300 |
| Ficha, 30 dias | 39 | 34 | 100 |
| Ficha, 12 meses | 36 | 40 | 100 |
| Paradas da ficha, 12 meses | 11 | 5 | 200 |
| Faltas, 30 dias | 18 | 6 | 300 |
| Faltas, 12 meses | 30 | 25 | 300 |
| Lista de faltas, 12 meses | 53 | 46 | 200 |
| Lista de faltas de uma peça | 23 | 22 | 200 |
| Metas | 13 | 3 | 300 |
| Precisa de atenção e Em andamento | 8 | 4 | 300 |
| Ver por quê (resumo, ativos, OS, esperas, sistemas) | 14 | 5 | 300 |

- **O que estava acima da meta e mudou:** Confiabilidade em 12 meses (316 ms frio) e a lista de ativos com falha (151 ms) contavam as falhas juntando `asset_day_facts` mesmo sem recorte; a FK de `asset_day_failures` para o dia já garante a linha, então a junção só entra quando o recorte lê colunas do dia. Teste em `assets-analysis.query-plans.spec.ts`.
- **Faltas no CI:** a página de 12 meses passou de 300 ms no CI (316 ms) com SQL rápido (~19 ms frio): o tempo era do Node lendo ~12,8 mil linhas de pausa × veículo e os itens por uma lista de milhares de ids. A página agora lê as faltas já contadas por peça, depósito e dia (`shortageGroups`) e os totais por tipo e ativos únicos (`shortageTotals`); a lista é ordenada, dividida entre as peças da mesma pausa, arredondada pelo maior resto e paginada no banco (`shortageList`), e só a página sai do Postgres. No teste de carga do CI (12,8 mil pausas num ano) a página caiu de ~98 para ~25 ms locais; a lista fica em ~70 ms de SQL. `part-shortages.http.spec.ts` percorre a lista página a página contra as regras de `domain/shortages.ts` (`shortagesOf`, `splitShared`, `listOrder`, `apportionDays`, que a ficha ainda usa) e confere que página e lista somam as mesmas faltas, minutos e dias. Os testes de plano agora leem também consultas que começam com `with`.
- **Acessos:** `analytics-access.http.spec.ts` varre as rotas `GET /analytics` do `RouteAccessAudit` (toda rota nova entra na lista ou o teste falha), confere que sem `cost.view` nenhum campo de dinheiro sai em nenhuma delas e que um leitor de uma base só não recebe ativo, nem base, nem ficha de fora dela (o quadro de metas lista as bases da organização). Nenhum papel padrão tem `indicator.view` sem `cost.view`: o "gestor sem custo" só existe em papel criado pela empresa.
- **E2E (`apps/web/e2e/analytics.e2e.ts`, notebook e celular):** gestor do resumo aos filtros e Limpar, disponibilidade por transportadora, ficha, Faltas a partir da ficha e volta; Confiabilidade em tabela; leitor de uma base só vê a base dele e não abre a ficha de outra.

## Garantia de valores (4.1.14)

Cada número de Ativos e de Faltas é conferido de quatro jeitos, todos no CI (`apps/api/test/analytics/value-*.ts`):

| Teste | O que garante |
| --- | --- |
| `value-golden.http.spec.ts` | Uma frota de 7 ativos com cada caso (parada que cruza a virada do mês, parada aberta hoje, socorro, OS sem parada, retrabalho, serviço sem sistema, pausa por 1 e 2 peças, reserva, sem base, sem ano, meta que muda no meio do mês, ano anterior parcial) com os valores feitos à mão no teste: resumo, disponibilidade por transportadora e base, papel por base, confiabilidade, utilização e Faltas |
| `value-assurance.http.spec.ts` | Uma referência minuto a minuto (`value-reference.ts`) recalcula cada dia de veículo, falha, estado atual e espera por peça a partir dos fatos crus de frotas aleatórias (`value-scenario.ts`, 6 sementes) e compara com o read model; rollup e mês = soma dos dias; rebuild duas vezes dá o mesmo; eventos + drain = rebuild |
| `value-indicators.http.spec.ts` | Cada número das páginas (6 períodos × 3 escopos × base e tipo) contra a definição, 4 sementes; partes somam o todo (linhas, horas paradas, sistemas + Outros, ponte, Faltas por linha e por peça); papel por base = filtro de base; card de espera por peça = Ver por quê = Faltas |
| `scripts/check-dev-analytics.mjs` | No demo, contra a API rodando: 748 relações entre todos os endpoints de analytics (mesmo número com o mesmo valor em cada tela, partes somando o todo) |

Regras que saíram daqui: km somado em décimos exatos (`sumKm`); horas paradas das linhas repartidas por maior resto até o total; distância em p.p. medida entre os valores escritos (`pointsBetween`, API e web); as OS de uma parada entram no cálculo do dia mesmo abertas depois do fim da janela. Demo com 18 meses: `pnpm db:seed-dev-history` (aditivo, idempotente).

## Portas de fatos

| Porta | Módulo | Lê |
| --- | --- | --- |
| `AssetFacts` | assets | Status no tempo (AST-16), base, transportadora, oficina responsável e reserva (AST-23), slot no conjunto e tipo do conjunto; leituras efetivas de odômetro e hubodômetro; trechos de km do engate não estornados; membros do conjunto |
| `MaintenanceFacts` | maintenance | Paradas (veículo ou conjunto), OS com frentes e fim (finalizada/cancelada), transições (pausas por peça) e os itens que cada pausa esperou (`pauseWaits`), serviços com o sistema (raiz do componente), mão de obra congelada |
| `StockFacts` | stock | Entregas e devoluções das requisições das OS, com custo congelado; saldo líquido por dia de um par depósito × peça, pares com movimentação, mínimo vigente numa data, nomes de peça e depósito |
| `PreventiveFacts` | preventive | Visitas agendadas criadas antes de uma parada; alvo de uma visita |

## Consumidor e jobs

| Peça | Quando | O que faz |
| --- | --- | --- |
| `analytics-facts` (consumidor) | Eventos de veículo (inclusive `vehicle.workshop_changed` e `vehicle.reserve_changed`), conjunto, OS, serviço, parada, sessão, estoque, leitura, medidor, km do engate e visita remarcada | Marca os dias de cada veículo atingido, do início do fato até hoje (ou até a próxima leitura, para km) |
| `analytics-part-stock` (consumidor) | `stock_movement.recorded` | Refaz `part_stock_days` do par depósito × peça inteiro a partir do razão |
| `analytics-facts-drain` | `*/5 * * * *` | Lotes de 200 dias de veículo por transação, até 50 lotes por organização |
| `analytics-facts-clock` | `*/15 * * * *` | Marca hoje para quem está parado e hoje e ontem para a frota sem linha ou com ontem calculado antes de terminar; depois drena |
| `analytics-attention-detect` | `40 * * * *` | Roda os detectores de Precisa de atenção de cada organização (ATT-1) |
| `pnpm analytics:rebuild --org --from --to` | Manual, e ao trocar a regra de disponibilidade | Recalcula todos os dias do intervalo, 25 veículos × 31 dias por transação |

Índices novos nas tabelas de origem, na mesma migration: `trailer_set_slots (org_id, vehicle_id, started_at)`, `vehicle_stoppages (org_id, trailer_set_id, stopped_at desc, id desc)`, `vehicle_operators (org_id, vehicle_id, started_at)`, `preventive_visits` por veículo e por conjunto com `created_at`, `vehicles (org_id, id)`, `meter_installs (org_id, vehicle_id)`. Teste de plano: `test/analytics/facts.query-plans.spec.ts`.

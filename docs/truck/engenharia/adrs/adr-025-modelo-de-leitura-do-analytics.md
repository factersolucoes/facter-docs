# ADR-025 — Modelo de leitura do Analytics: tabelas próprias, portas de fatos e eventos

**Status:** aceito · 2026-12-15
**Contexto do schema:** [`analytics.md`](../schema-v2/analytics.md)
**Plano:** 4.1.4 (motor de fatos), fatias seguintes do Analytics Ativos

## Contexto

Os indicadores de Ativos (disponibilidade, falhas, km entre falhas, idade, parados agora, ocioso, km por ativo) cruzam fatos de quatro contextos: ativos (status, base, transportadora, conjunto, km), manutenção (paradas, OS, pausas, serviços, mão de obra), estoque (peças entregues e devolvidas) e preventiva (visitas agendadas). A regra 2 do repositório proíbe um módulo de ler a tabela de outro, e a regra de API 6 proíbe indicador que varre o histórico na requisição.

## Decisão

1. **O contexto `analytics` é dono das próprias tabelas** (`analytics_dirty_days`, `asset_day_facts`, `asset_day_failures`, `fleet_day_rollup`, `asset_current_state`, migration 0099). Só ele escreve nelas; as telas de análise leem só delas.
2. **Cada contexto expõe uma porta de fatos** (`AssetFacts`, `MaintenanceFacts`, `StockFacts`, `PreventiveFacts`), com o SQL tipado (consulta crua validada por zod) **dentro do próprio módulo**, por veículo ou conjunto e janela de tempo, para muitos veículos de uma vez. O analytics chama as portas; a regra 2 continua valendo.
3. **Eventos marcam, o motor recalcula.** O consumidor `analytics-facts` (idempotente por `consumed_events`) traduz cada evento de fato em dias de veículo "sujos"; um intervalo que atravessa vários dias marca cada um. O job `analytics-facts-drain` (a cada 5 min, com trava) recalcula **o dia inteiro** de cada veículo marcado, nunca por incremento, e refaz as linhas do `fleet_day_rollup` dos dias tocados. O job `analytics-facts-clock` (a cada 15 min) marca hoje para quem está parado e fecha o dia anterior da frota.
4. **Reconstrução é o mesmo caminho.** `pnpm analytics:rebuild --org --from --to` recalcula todos os dias do intervalo pelas mesmas funções; incremental e reconstrução dão as mesmas linhas (KPI-5).
5. **O dia é o da organização** (`organizations.time_zone`, KPI-3) e todo instante é truncado no minuto, para os baldes de um dia somarem exatamente.

## Consequências

- Recalcular um dia inteiro custa mais do que somar um delta, mas nunca diverge do histórico: correção de leitura, estorno de peça e OS reaberta entram sozinhos.
- O worker ganha dois jobs e um consumidor; o custo de servir está em [economia do produto](../../projeto/economia-do-produto.md).
- Índices novos nas tabelas de origem (slots por veículo, paradas por conjunto, visitas por veículo e conjunto, medidores por veículo) nascem na migration do analytics, com teste de plano.
- A moeda dos custos é a da organização (BRL até a 3.5); movimentação em outra moeda fica de fora até lá.

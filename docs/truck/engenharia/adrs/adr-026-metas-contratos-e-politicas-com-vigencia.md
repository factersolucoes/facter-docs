# ADR-026 — Metas, contratos e políticas com vigência, no registro dono do valor

**Status:** aceito · 2026-12-15
**Contexto do schema:** [`analytics.md`](../schema-v2/analytics.md)
**Mockups:** Metas e alertas (`analytics-ativos-fluxos`, quadros flmetasW/flmetasP) e cadastros (`truck-metas-cadastros`)

## Contexto

O Analytics Ativos compara cada número com uma meta: disponibilidade da frota, de cada transportadora e oficina parceira, custo e idade por tipo de ativo, reserva por base. Se a meta morar numa tabela solta de "metas", ela se separa do contrato que a criou e o passado é recalculado com a meta de hoje.

## Decisão

1. **O valor mora no registro dono dele**: contrato da transportadora (`partner_commitments`, tipo `carrier`), contrato da oficina parceira (mesmo registro, tipo `workshop`, com a FK quando a tabela de oficinas existir), política do tipo de ativo (`asset_type_policies`), meta de reserva da base (`base_reserve_targets`). A tela **Metas e alertas lista e edita os mesmos valores** e cada linha leva ao registro.
2. **Toda meta tem vigência**: período em `daterange`, sem sobreposição por dono (`exclude using gist`), dias no fuso da organização. Mudar um valor fecha o período atual e abre outro; nada é apagado e cada período tem autor e momento (GOAL-1).
3. **Escrita condicional**: toda edição leva a `version` lida; zero linhas vira 409, e a tela mostra o conflito como no mockup (GOAL-2).
4. **Configurações da organização** (`analytics_settings`): meta geral de disponibilidade, regra de disponibilidade (`exclude_planned`, padrão, ou `count_all`), meta de km entre falhas, dias para considerar ocioso, alertas ligados e papéis do e-mail de segunda. **Trocar a regra de disponibilidade não regrava fatos**: os fatos guardam os baldes separados e a regra é aplicada na leitura; o que é recalculado por inteiro (`analytics:rebuild` da organização) são os resumos que dependem dela.
5. **Itens de atenção** (`attention_items`) têm ciclo próprio: `new` → `in_progress` (alguém agiu) → some quando a condição deixa de valer; volta como `returned` se a condição reaparecer. Para não piscar, a condição precisa ficar resolvida **3 dias seguidos** antes de o item sair (histerese, ATT-1).
6. Permissão de gestão: `indicator.goal_manage` (Administrador e Gestor).

## Consequências

- O passado é medido contra a meta que valia no dia, não contra a de hoje.
- Oficina parceira também é dona de um contrato de disponibilidade (`partner_commitments.workshop_id`, fatia 4.1.3, migration 0102), com a mesma vigência e o mesmo histórico do contrato de transportadora.
- Editar o cadastro e o valor datado dele (contrato da transportadora ou da oficina, reserva planejada da base) é **um comando, uma transação**: o comando de Ativos chama a porta pública `DatedTargets` do Analytics (interface em `analytics/goals/application`, adaptador em `analytics/goals/infra`), e um valor recusado desfaz a mudança do cadastro. Teste: `test/assets/record-dated-values.http.spec.ts`.
- A tela de metas não tem estado próprio: é uma leitura dos registros com vigência.

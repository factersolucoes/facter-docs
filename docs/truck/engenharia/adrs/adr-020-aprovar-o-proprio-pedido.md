# ADR-020 — Aprovar o próprio pedido de peça com permissão

**Status:** aceito · 2026-11-30
**Contexto do schema:** [`estoque.md`](../schema-v2/estoque.md) (requisição de peça)
**Invariantes:** PLT-5 ([invariantes](../invariantes.md))

## Contexto

A PLT-5 dizia que quem pede peça nunca aprova o próprio pedido, garantido no banco (`check (approved_by <> requested_by)` em `part_requests`) e no domínio. Na prática a oficina pequena trava: o gestor ou o almoxarife que abre o pedido para um serviço é a mesma pessoa que aprova, e não há outra para aprovar. O pedido fica parado.

## Decisão

1. **Permissão própria.** Nova permissão `part_request.approve_own` (aprovar o próprio pedido de peça). Quem tem `part_request.approve` e também `approve_own` pode aprovar o pedido que fez; sem ela, continua recusado com `PART_REQUEST_SELF_APPROVAL`.
2. **Padrão dos papéis do sistema.** Administrador e Gestor (empresa) e Almoxarife (base) recebem `approve_own`. Supervisor de manutenção aprova pedidos, mas não os próprios. A empresa ajusta duplicando o papel.
3. **A regra sai do banco e fica no domínio.** O banco não conhece permissão, então o `check` de `part_requests` sai (migration 0075). `planApproval` recebe se o aprovador pode aprovar o próprio pedido; a aprovação em lote segue a mesma regra, por pedido.
4. **Rastro.** `requested_by` e `approved_by` continuam gravados; um pedido aprovado por quem pediu se reconhece por serem iguais.

## Consequências

- A PLT-5 passa a ser "quem pede não aprova, salvo com permissão", garantida no domínio para pedido de peça. Pedido de pneu, ajuste de estoque e baixa de pneu continuam como estavam.
- Teste de integração cobre os dois lados: o supervisor não aprova o próprio pedido (sozinho ou em lote) e o almoxarife aprova, com os dois nomes gravados.
- Quem audita encontra as autoaprovações com `approved_by = requested_by`.

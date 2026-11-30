# ADR-021 — Aprovar mais peça do que foi pedido, com permissão

**Status:** aceito · 2026-11-30
**Contexto do schema:** [`estoque.md`](../schema-v2/estoque.md) (requisição de peça)
**Invariantes:** STK-4, STK-13 ([invariantes](../invariantes.md))

## Contexto

A STK-4 dizia que, em cada item, a quantidade aprovada nunca passa da pedida, garantido no banco (`check (approved_qty <= requested_qty)` em `part_request_items`). Na oficina, quem aprova muitas vezes sabe que o serviço vai usar mais (o mecânico pediu uma lona, o eixo pede duas) e hoje precisa recusar ou esperar um pedido novo.

## Decisão

1. **Permissão própria.** Nova permissão `part_request.approve_above`. Com ela, quem aprova pode mandar mais do que foi pedido; sem ela, a API recusa com `PART_REQUEST_ABOVE_REQUESTED`.
2. **Padrão dos papéis do sistema.** Administrador e Gestor (empresa) e Almoxarife (base). Supervisor de manutenção aprova só até o pedido.
3. **Limite: o estoque livre.** Não há teto além do estoque: a reserva (STK-13) só passa se o depósito tem a quantidade livre; senão `PART_REQUEST_INSUFFICIENT_STOCK`. Na tela, o + vai até o saldo que a pessoa pode ver e mostra "N a mais que o pedido".
4. **A regra sai do banco e fica no domínio.** O banco não conhece permissão: o `check` vira `approved_qty >= 0` (migration 0076) e `planApproval` recebe o que o aprovador pode (`ApprovalRights`). Aprovar acima do pedido conta como aprovado por inteiro.
5. **Rastro.** Ficam gravados a quantidade pedida, a aprovada, quem aprovou (`approved_by`) e a transição do item com a quantidade; o que passou do pedido se lê pela diferença.

## Consequências

- STK-4 passa a ser "aprovada ≤ solicitada, salvo com `approve_above`", no domínio; entregue ≤ aprovada e devolvida ≤ entregue continuam no banco.
- Testes: o supervisor é recusado acima do pedido, o almoxarife aprova acima até o estoque e é recusado além dele, e a tela deixa passar do pedido só com a permissão.

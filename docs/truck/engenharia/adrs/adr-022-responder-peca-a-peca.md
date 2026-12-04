# ADR-022 — Responder e entregar o pedido de peça peça a peça

**Status:** aceito · 2026-12-03
**Contexto do schema:** [`estoque.md`](../schema-v2/estoque.md) (requisição de peça)
**Invariantes:** STK-3, STK-4, STK-13 ([invariantes](../invariantes.md))

## Contexto

Quem pede peça para um serviço pede várias de uma vez e não sabe o que tem no estoque. Até aqui, a requisição era respondida inteira: aprovar ou recusar valia para todas as peças, e o almoxarife que tinha só parte do pedido precisava recusar tudo ou segurar tudo. O mesmo valia para entregar: o que já estava separado esperava o resto.

## Decisão

1. **Cada item tem a sua resposta.** `approved_qty` nulo é item esperando; `0` é recusado; maior que zero é aprovado (no todo ou em parte). O status da requisição deixa de ser gravado por comando e passa a ser **derivado dos itens** numa função só (`statusOf`): nenhum respondido e algum esperando → `pending`; todos recusados → `rejected`; algum aprovado e tudo entregue → `delivered`; todos aprovados por inteiro → `approved`; o resto → `partially_approved`.
2. **Aprovar e recusar nomeiam os itens.** `POST /part-requests/:id/approve` responde só os itens enviados; os não nomeados **continuam esperando**. `POST /part-requests/:id/reject` aceita `items` (sem itens, recusa todos os que esperam). Responder de novo um item já respondido é `PART_REQUEST_ITEM_DECIDED` (409).
3. **Entregar por item.** `POST /part-requests/:id/deliver` aceita `items`; entrega só esses, e cada um precisa estar aprovado e ainda por entregar (`UNKNOWN_ITEM`, `NOT_APPROVED`). Devolver é aceito enquanto outros itens da mesma requisição ainda esperam.
4. **Recusa em lote por item.** `POST /part-requests/reject` recebe `requests: [{ id, items? }]` e um motivo; o antigo `ids` sai.
5. **Quadro por etapa do item.** Os filtros "Para aprovar" e "Para separar" do quadro de solicitações olham os itens (`exists` em `part_request_items`): uma requisição aparece em "Para aprovar" enquanto tiver item esperando, mesmo com outros já aprovados.
6. **Tela.** Na tabela de solicitações (mockup "Solicitações mais densas", modelo B) cada peça tem caixa de marcar; a faixa do serviço tem "Aprovar (N)" e "Recusar (N)" para as peças marcadas ou, sem marca, todas as que esperam; "Entregar (N)" faz o mesmo com as aprovadas. O painel (mockup "Cabeçalho da solicitação", modelo C) mostra só as peças escolhidas.

## Consequências

- STK-3 vale por item: cada item é respondido uma vez (update condicional em `approved_qty is null`); a requisição não tem transição própria, só o status derivado.
- STK-4 e STK-13 não mudam: a reserva e a baixa acontecem por item, na mesma transação.
- A nota da recusa vai no item; a nota da requisição fica para o que vale para o pedido todo.
- Testes: domínio (`statusOf`, `planApproval` com itens não nomeados, `planDelivery` por item) e integração (responder peça a peça, entregar peça a peça, recusa em lote por item).

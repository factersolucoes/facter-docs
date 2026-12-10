# ADR-024 — Tipos de manutenção da oficina, no lugar dos cinco fixos

**Status:** aceito · 2026-12-10
**Contexto do schema:** [`manutencao.md`](../schema-v2/manutencao.md) (ordem de serviço, tipos de manutenção)
**Mockup:** "Tipos de manutenção", modelo do V1 sem a categoria (aprovado em 10/12/2026)

## Contexto

A OS pedia um entre cinco tipos fixos (`kind`: corretiva, preventiva, inspeção, revisão, emergência). A oficina pensa em outros termos: Mecânica geral, Elétrica, Funilaria, Troca de óleo. No Facter V1 cada empresa cadastrava a própria lista, com prefixo no número da OS, intervalos e agendamento. Corretiva × preventiva continua necessário para os indicadores, mas não precisa ser perguntado: a origem da OS já diz.

## Decisão

1. **Cada empresa tem a sua lista de tipos** (`maintenance_types`, migration 0091): nome (2 a 60 letras, único sem caixa), prefixo (2 a 4 letras maiúsculas ou números, único), descrição (até 300), intervalos em dias, horas e km (opcionais, inteiros maiores que zero), "requer agendamento" e **um padrão** ativo (índice único parcial; o padrão não pode ser desativado). Tipo se desativa, não se apaga. Gestão em Configurações → Tipos de manutenção (`settings.manage`); a leitura é de qualquer membro.
2. **A OS aponta para um tipo** (`work_orders.maintenance_type_id`, FK composta com `org_id`). `POST /work-orders` recebe `maintenanceTypeId` (o padrão quando não vem) e deixa de receber `kind`; tipo desativado ou de outra empresa é recusado.
3. **O número da OS leva o prefixo do tipo**: `EL-000123`, na sequência única da empresa (`sequences`, chave `work_order`). O número não muda se o tipo for editado depois.
4. **`kind` fica, calculado pelo servidor**: `preventive` quando a OS vem do plano de preventiva (`PreventiveWorkPort`), `corrective` em todos os outros casos. Os outros três valores ficam só nas OS antigas. A OS de continuação (frente que saiu) herda o tipo da OS de origem, mesmo desativado.
5. **Lista de OS**: o filtro e a contagem passam de `kind` para `maintenanceTypeId`; a linha e o cabeçalho mostram o nome do tipo.
6. **Migração**: toda empresa existente recebe Mecânica geral (padrão), Elétrica, Funilaria, Pneus e Socorro; as OS já abertas ficam com o padrão. Empresa nova recebe a mesma lista na criação (hoje, o seed de desenvolvimento; quando houver criação de empresa pela API, ela faz o mesmo).

## Consequências

- Os intervalos e o "requer agendamento" são gravados como a oficina cadastra; ainda não disparam nada. O intervalo que abre OS continua sendo o do plano de preventiva.
- Emergência deixa de existir no Abrir OS: a parada aberta pelo balcão sem motivo informado fica como "outro".
- Rotas novas: `GET /maintenance-types` (cursor, busca sem acento, `status`), `GET /maintenance-types/counts`, `GET /maintenance-types/:id`, `POST /maintenance-types`, `.../:id/edit`, `.../:id/make-default`, `.../:id/deactivate`, `.../:id/reactivate`.
- Testes: domínio (`validMaintenanceType`), banco (prefixo, nome e prefixo repetidos, um padrão, padrão ativo, intervalo, FK da OS para tipo de outra empresa), plano (lista, busca, contagem, padrão) e HTTP (cadastro, permissão, isolamento, padrão, número com prefixo, tipo desativado, filtro da lista).

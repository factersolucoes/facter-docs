# ADR-023 — Kit de peças com nome próprio, ligado a serviços se quiser

**Status:** aceito · 2026-12-05
**Contexto do schema:** [`estoque.md`](../schema-v2/estoque.md) (kit de peças)
**Mockup:** "Kit de peças", modelo B (aprovado em 05/12/2026)

## Contexto

Até aqui o kit era a lista de peças de **um** tipo de serviço (`service_type_parts`, migration 0040): o kit não tinha nome, cada tipo de serviço tinha no máximo um, e não havia tela para montá-lo. Na oficina, nem todo kit é de um serviço: "Limpeza do box" e "Socorro na estrada" juntam peças e insumos que vão juntos sem ser um tipo de serviço, e um mesmo kit ("Freio completo · eixo") pode servir a mais de um serviço.

## Decisão

1. **O kit é um cadastro próprio, com nome.** Tabelas `part_kits` (nome de 2 a 80 letras, único por empresa entre os kits vivos, sem acento e sem caixa na busca), `part_kit_items` (peça e quantidade na unidade de estoque, maior que zero, uma vez por kit) e `part_kit_service_types` (ligação opcional, várias por kit). Tudo no contexto `stock`, com RLS e FKs compostas (id, org_id).
2. **Ligar a serviço é opcional.** No Solicitar peças, os kits ligados ao tipo de serviço aparecem primeiro ("Do serviço"); depois os kits de nenhum serviço ("Outros kits"), até 100, por nome. Kit ligado a outro serviço não aparece.
3. **O kit se desativa, não se remove** (06/12/2026, como nos outros catálogos). O kit inativo (`active = false`, migration 0089) sai do Solicitar peças e da previsão de peças da preventiva, continua no catálogo em "Inativos", pode ser editado e volta com Reativar; guarda o nome, as linhas e os serviços. `deleted_at` fica só como convenção de cadastro, sem rota que o use.
4. **Editar troca o kit inteiro**: nome, peças e ligações numa transação, com `version` (zero linhas é `PART_KIT_CHANGED_CONCURRENTLY`, 409).
5. **Onde se monta:** aba **Kits** em Configurações → Catálogos (`settings.manage`), cartões do mesmo tamanho e o kit em tela própria (`/settings/catalogs/kits/:id`). O custo estimado só sai da API com `cost.view`.
6. **A preventiva** soma as peças dos kits ligados ao serviço: a mesma peça em dois kits do serviço conta uma vez, com a maior quantidade (`mergedLinesOf`).
7. **Migração:** cada tipo de serviço que tinha kit vira um kit com o nome do serviço, ligado a ele, com as mesmas peças e quantidades; `service_type_parts` sai.

## Consequências

- `GET /work-orders/:id/services/:serviceId/part-kit` vira `.../part-kits` e devolve `kits: [{ id, name, suggested, items }]`.
- Rotas novas: `GET /part-kits` (cursor, busca, filtro `linked`/`unlinked`), `GET /part-kits/counts`, `GET /part-kits/:id`, `POST /part-kits`, `POST /part-kits/:id/edit`, `POST /part-kits/:id/deactivate`, `POST /part-kits/:id/reactivate`. Lista e contagem recebem `status` (`active` padrão, `inactive`); a contagem traz também `inactive`.
- Testes: domínio (`validPartKit`, `mergedLinesOf`), banco (nome, quantidade, repetidos, outra empresa), plano (lista, contagem, leitura e kits oferecidos sem seq scan nem sort) e HTTP (catálogo, permissão, isolamento, nome em corrida, kits oferecidos).
- O "kit por posição" da preventiva (`per_position`, plano da preventiva) passa a ser uma coluna de `part_kit_items`, quando vier.

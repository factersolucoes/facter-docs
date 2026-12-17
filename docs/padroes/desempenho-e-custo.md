---
title: Desempenho e custo
sidebar_position: 6
tags: [padroes, desempenho, memoria, banco, jobs, custo, checklist]
---

# Desempenho e custo

Como evitar que um sistema Facter fique lento, caia por falta de memória ou custe mais do que o cliente paga. Vale para **todo** repo: API, worker, web e scripts. Leia antes de subir qualquer coisa que leia muitos dados, rode em segundo plano ou cresça com o histórico.

Formato de cada regra: **regra**, por quê, **como pegar** (comando, teste ou o que procurar no diff) e **onde já está**.

---

## Por que esta página existe

O que se vende é informação, e informação é histórico. Cada cliente novo traz anos de OS, pedidos e pagamentos, e o que funciona com os dados de teste para de funcionar no primeiro cliente grande. O problema chega de três jeitos:

- **Memória.** Em dezembro de 2026 a reconstrução do Analytics do Truck criava um `Intl.DateTimeFormat` a cada chamada de `localDayIn`. A memória do ICU fica fora do heap do JavaScript e só volta numa coleta completa, então com 100 mil OS o processo chegou a 4,5 GB e morreu em 525 de 700 veículos. Guardar um formatador por fuso levou o pico para 220 a 480 MB.
- **Banda e banco.** Em novembro de 2026 a vitrine do Shop lia o catálogo inteiro a cada visita, inclusive de robôs, e passou de 10 GB de egress do Supabase em cinco dias (ver [Arquitetura, leitura pública](./arquitetura.md)).
- **Custo de servir.** Tabela de fato e modelo de leitura crescem todo dia, para sempre. Sem estimativa e sem retenção, a conta de banco e de backup cresce mais rápido que a receita (ver `truck/projeto/economia-do-produto.md`).

Os três têm a mesma origem: código que trata "todos" como se fosse "poucos". As regras abaixo tornam o limite explícito.

---

## Checklist antes de subir

Cada item se confere em minutos. Se um não se aplica à mudança, pule.

1. **Nenhum objeto de custo nativo criado por linha.** Rode `git diff origin/main | grep -nE "new (Intl\.|RegExp\()|toLocale(Date|Time)?String\(|Buffer\.(from|alloc)"` e confira que cada ocorrência está no nível do módulo ou num cache por chave.
2. **Toda leitura de lista tem limite.** No Truck o lint `facter/bounded-find-many` falha sozinho. Nos outros repos, procure `findMany(` no diff e confira `take`; em SQL cru, `limit`.
3. **Nenhum `await` de banco ou HTTP dentro de laço.** Procure no diff `for (`, `.map(async` e `.forEach(` com chamada de repositório, `prisma.` ou `fetch` dentro.
4. **Consulta nova de lista, busca ou detalhe tem teste de plano** (sem `Seq Scan`, sem `Sort` em memória), e o índice nasce na mesma migration.
5. **Soma, contagem e agrupamento acontecem no banco.** Procure `findMany` seguido de `.reduce`, `.filter(...).length` ou agrupamento em `Map`; troque por `aggregate`, `groupBy` ou SQL.
6. **Intervalo de datas que vem do cliente tem máximo** no DTO (ex.: 366 dias), e o laço por dia não existe.
7. **Job novo ou alterado** processa em lotes, tem trava de execução única, retoma de onde parou, tem retry com backoff e dead-letter, e é incremental quando dá.
8. **Processo que percorre volume** (reconstrução, importação, relatório, exportação) rodou com volume realista e o **pico de memória (RSS)** ficou anotado, abaixo do limite do contêiner.
9. **Cache novo tem tamanho máximo e expiração que remove** (LRU com TTL), e a chave começa pela empresa.
10. **Chamada externa tem timeout** (`AbortSignal.timeout`) e não roda por linha; efeito lento vai para a fila.
11. **Resposta do tamanho da tela.** Lista devolve só os campos que a linha mostra; rota pública lê só o que a página exibe.
12. **Frontend:** rota nova com `lazy`, lista grande virtualizada, formatador criado uma vez, nenhuma consulta que refaz a cada render ou foco.
13. **Tabela nova de fato ou de leitura** tem estimativa de linhas por cliente por ano e retenção definida; se muda o custo de servir, `economia-do-produto.md` foi atualizada no mesmo ciclo.
14. **Log novo** não é por linha de laço e não grava payload inteiro.
15. **Funcionalidade com histórico** tem medição de p95 e de memória com volume de cliente grande antes de ir para produção.

---

## 1. Memória

- **Objeto com custo nativo nunca nasce dentro de laço ou por requisição.** `Intl.DateTimeFormat`, `Intl.NumberFormat` e os outros `Intl.*` alocam memória do ICU fora do heap, que o coletor só devolve numa coleta completa; `new RegExp` com padrão variável compila a cada chamada; `toLocaleString` com opções cria um formatador escondido. Crie no nível do módulo, ou num `Map` por chave (fuso, localidade) quando a chave varia.
  - Por quê: é exatamente o incidente do Analytics do Truck (4,5 GB, processo morto).
  - Como pegar: o item 1 do checklist; num processo que cresce sem parar, compare `process.memoryUsage().rss` com `heapUsed` (RSS subindo com heap estável aponta memória nativa).
  - Onde já está: Truck, `apps/api/src/platform/time/intl-format.ts` é o único lugar que cria formatador, e `intl-format.spec.ts` falha se outro arquivo criar e mede que 100 mil instantes cabem em memória limitada.
- **Data se interpreta uma vez.** Em laço quente, converta texto em `Date` ou em número na entrada e trabalhe com o número (milissegundos, dia como inteiro). Parse de string por linha, `new Date(string)` repetido e formatação para comparar datas custam CPU e lixo.
  - Onde já está: Truck, `organization-calendar.ts` (`localDayIn`, `startOfLocalDay`).
- **Nunca carregar a tabela inteira para a memória.** Processo que percorre muitos dados lê em páginas por cursor (`where id > $ultimo order by id limit 500`), processa e solta a página antes de ler a próxima. Exportação e relatório grandes saem em stream.
  - Por quê: o tamanho do array é o tamanho do cliente, e o cliente grande chega depois do teste.
  - Como pegar: `findMany` sem limite (lint do Truck), `Promise.all(linhas.map(...))` sobre lista que cresce, `push` em array dentro de laço de leitura.
  - Onde já está: Truck, reconstrução do Analytics, que lê os veículos página a página e guarda o último concluído em `analytics_rebuild_runs`.
- **Cache tem teto e expulsa.** `Map` usado como cache num serviço que vive o processo inteiro precisa de tamanho máximo, TTL que tira a entrada do mapa e chave com a empresa. Entrada expirada que só sai quando alguém a lê de novo é vazamento.
  - Onde já está: Shop, `CatalogCache` (LRU de 2.000 entradas, TTL de 60 s, uma busca por chave de cada vez).
- **Worker de vida longa não guarda o que já processou.** Fechamento (closure), listener e `setInterval` que capturam a lista inteira, o lote anterior ou a requisição mantêm tudo vivo. Ao terminar um lote, nada dele fica referenciado; timer de observabilidade usa `unref()`.
  - Como pegar: rodar o job duas vezes seguidas e conferir que o RSS da segunda não parte de onde a primeira parou.
  - Onde já está: Shop, `infra/observability/request-log.ts` (timers com `unref`, mapas limitados a 500 chaves).
- **`Buffer` grande não se copia.** Arquivo e imagem passam por stream; `Buffer.concat` em laço e `JSON.stringify` de payload inteiro só para medir ou logar ficam de fora.

## 2. Banco de dados

- **Nenhuma leitura sem limite.** Lista que cresce é paginada por cursor, com no máximo 100 por página; catálogo pequeno por natureza leva um limite com nome (`MAX_SECTIONS`) ou o motivo escrito na linha.
  - Como pegar: Truck, o lint `facter/bounded-find-many` (aceita `take`, filtro `in` por uma lista que o código já tem, ou desativação com o motivo).
  - Onde já está: Truck, `apps/api/eslint-rules/bounded-find-many.mjs` e `CLAUDE.md` (API e eventos, regra 3).
- **Lista filtrada por `in` só é segura se a lista for.** Os ids vêm de uma página, de um item ou de um DTO com `ArrayMaxSize`. Lista montada de outra consulta sem limite é a mesma tabela inteira, por outro caminho.
- **Sem N+1.** Relação se carrega com `include` (com `relationJoins`) ou com uma consulta por tipo de relação usando `in`; `await` de banco dentro de laço é proibido, e `Promise.all` sobre as linhas só troca a fila pelo esgotamento do pool.
  - Onde já está: Truck, `CLAUDE.md` (Qualidade, regra 9); `prisma-part.repository.ts` (uma consulta por categoria, unidade e saldo da página).
- **Toda consulta de lista, busca ou detalhe tem teste de plano.** O SQL real passa por `EXPLAIN` com volume, sem `Seq Scan` e sem `Sort` em memória; o índice nasce junto com a consulta, na mesma migration.
  - Onde já está: Truck, `apps/api/test/support/query-plans.ts` e os `*.query-plans.spec.ts`.
- **Conta e soma no banco.** `count`, `sum`, `groupBy` e `date_trunc` rodam no Postgres; nunca trazer linhas para somar em JS, e nunca um `count` por dia em laço.
- **Indicador vem de tabela de agregação**, atualizada por evento. Varrer o histórico na requisição é proibido.
  - Onde já está: Truck, modelo de leitura do Analytics (`truck/engenharia/schema-v2/analytics.md`).
- **Transação curta.** Dentro da transação só o que precisa ser atômico: nada de HTTP, e-mail ou cálculo pesado. Transação aberta segura conexão e trava linhas.
- **Lock só o necessário, na ordem certa.** Escrita condicional (`where version = $v`) em vez de `select ... for update` longo; trava de job com `pg_try_advisory_lock` ou o lock da fila, nunca tabela inteira.
  - Onde já está: Truck, `CLAUDE.md` (Dados, regra 7).
- **Consulta tem tempo máximo.** `statement_timeout` e `idle_in_transaction_session_timeout` no papel da aplicação (ex.: 15 s e 30 s), com um valor maior só no papel do worker de reconstrução.
  - Onde já está: ainda em nenhum repo; quem configurar o primeiro registra aqui.
- **Pool do tamanho certo.** Conexões por instância vezes instâncias cabem no limite do banco com folga para migration e console. No Supabase e em serviço gerenciado, usar o pooler.
- **Escrita em lote.** Muitas linhas entram com `createMany` ou `insert ... select` em blocos (ex.: 1.000), nunca uma por vez em laço.

## 3. Jobs e processos longos

- **Idempotente.** Rodar duas vezes dá o mesmo resultado: chave natural (plano + ativo + ciclo) ou consumidor que confere se já aplicou.
- **Em lotes e retomável.** O job grava o progresso (último id, último ativo) e, se cair, recomeça dali.
- **Uma execução por vez.** Lock distribuído (advisory lock ou repeatable da fila). Booleano em memória só vale para uma instância e quebra no deploy com duas.
- **Com teto de memória.** O processo sabe o próprio limite e para com erro claro antes de o sistema operacional matá-lo; o contêiner do worker tem limite declarado.
- **Retry com backoff e dead-letter.** Falha temporária tenta de novo com espera crescente; o que continua falhando vai para a dead-letter, com alerta.
  - Onde já está: Truck, `platform/outbox/bull-event-queue.ts` e `outbox-worker.ts` (backoff exponencial, dead-letter).
- **Incremental antes de reconstrução completa.** O evento atualiza só o que mudou; reconstruir tudo é ferramenta de reparo, com trava, e nunca rotina.
  - Onde já está: Truck, reconstrução do Analytics (`analytics-rebuild.ts`): em lotes, retomável, com trava e limite de memória, registrada em `analytics_rebuild_runs`; o rebuild completo de 700 ativos e 100 mil OS levou 219 s com pico de 494 MB (4.1.14).
- **Fora do horário de pico.** Job agendado pesado roda de madrugada no fuso do cliente e processa empresa por empresa, sem que a falha de uma pare as outras.
- **Fora da requisição.** Efeito que pode demorar (webhook, e-mail, recalcular assinaturas de um plano) sai pelo outbox; a requisição responde já.

## 4. HTTP

- **Compressão ligada** na API ou no proxy à frente dela.
- **Resposta do tamanho da tela.** Lista leva só o que a linha mostra; detalhe leva o agregado; rota pública tem uma rota por tela, com cache curto apagado quando o dono salva.
  - Onde já está: Shop, `StorefrontReadService` e `StorefrontCacheService` (ver [Arquitetura, leitura pública](./arquitetura.md)).
- **Toda chamada externa tem timeout** (`AbortSignal.timeout(5000)` ou a opção do SDK) e trata a falha. Nunca dentro de laço por linha.
  - Onde já está: Shop, a maioria das chamadas de `storefront.controller.ts`; [Arquitetura, preço vem do Hub](./arquitetura.md) (timeout e falha tratada).
- **Limite de requisições** em login, rota pública e rota cara (hash de senha, relatório). O contador fica num lugar compartilhado (Redis) quando há mais de uma instância.
- **Entrada tem tamanho máximo:** corpo, arrays (`ArrayMaxSize`), texto (`MaxLength`) e intervalo de datas.
- **Resposta pesada aparece no log.** Requisição com muitas consultas, muitas linhas ou muitos bytes gera um aviso, para achar o problema antes do cliente.
  - Onde já está: Shop, `infra/observability/request-log.ts` (`MANY_QUERIES` = 25, `MANY_ROWS` = 1.000).

## 5. Frontend

- **Cada módulo carrega só quando é aberto.** Rota com `lazy()`; o tablet do mecânico não baixa pneus nem rateio. O bundle inicial tem tamanho medido.
  - Onde já está: Truck, `apps/web/src/app/router.tsx`.
- **Sem tempestade de consultas.** `staleTime` padrão maior que zero, `refetchOnWindowFocus` desligado onde não faz sentido, chave de cache estável (objeto montado no render muda a chave a cada render) e nenhuma consulta disparada por efeito em laço.
  - Onde já está: Truck, `apps/web/src/app/query-client.ts` (30 s, sem refetch no foco).
- **Lista grande virtualizada.** A partir de algumas centenas de linhas na tela, só as visíveis existem no DOM; scroll infinito pede a próxima página por cursor.
- **Formatador criado uma vez.** `Intl.*` vive fora do componente ou num `useMemo` pela localidade; nunca por linha da tabela nem a cada render.
- **Um timer para todos os cronômetros** da tela.
- **Imagem leve:** redimensionada no aparelho antes de subir, com miniatura para grade.
  - Onde já está: Shop, `facter-shop-web/lib/image/prepare-image.ts`.

## 6. Custo de servir

- **Tabela nova de fato ou de leitura tem estimativa.** Linhas por cliente por ano e bytes por linha, com índices; o número vai para `economia-do-produto.md` quando muda o custo.
  - Onde já está: Truck, `truck/projeto/economia-do-produto.md` (modelo de leitura com 274 MB para 700 ativos em 25 meses, cerca de 0,19 GB por 1.000 placas-ano).
- **Retenção definida** para log, entrega de webhook, sessão, token, notificação e histórico técnico, com job de limpeza. Histórico de negócio não se apaga ([Arquitetura](./arquitetura.md)); log técnico sim.
- **Volume de log sob controle.** Nada de log por linha em laço nem payload inteiro; nível `debug` desligado em produção.
- **Terceiros contados por requisição.** Chamada paga (mapa, SMS, IA, gateway) por requisição ou por linha tem estimativa de custo e, se repetir, cache.
- **Banda conta.** Rota pública e imagem são o que mais cresce com robôs e visitas; ver o incidente da vitrine do Shop.
- **Mudou o custo, atualiza a conta.** Toda decisão que muda armazenamento, processamento ou terceiros atualiza `economia-do-produto.md` do produto no mesmo ciclo.

## 7. Medir

- **Funcionalidade com histórico é medida com volume de cliente grande antes de ir para produção.** O teste cria o volume (no Truck, 700 ativos, 25 meses, 100 mil OS), mede p95 com cache frio e anota o pico de memória.
  - Onde já está: Truck, `apps/api/test/**/*.performance.spec.ts` (rodam sozinhos, com os buffers do Postgres esvaziados) e os números do 4.1.14 em `economia-do-produto.md`.
- **Metas de p95** (Truck, com 100 mil OS): detalhe abaixo de 100 ms, lista abaixo de 200 ms, comando abaixo de 300 ms, indicador abaixo de 300 ms com cache frio. Na web: INP p75 abaixo de 200 ms e LCP p75 abaixo de 2,5 s em tablet Android intermediário.
- **Memória tem número.** Todo processo que percorre volume registra o pico de RSS da medição e o limite do contêiner onde vai rodar. Regressão de memória tem teste no CI com teto.
  - Onde já está: Truck, `intl-format.spec.ts` (crescimento abaixo de 64 MB para 100 mil instantes).
- **Melhora se prova com número antes e depois**, no commit. Exemplo: Confiabilidade de 12 meses de 700 ativos caiu de 316 ms para 119 ms de p95 com cache frio.

---

## Travas automáticas por repo

| Trava | Truck | Hub API | Shop API |
| --- | --- | --- | --- |
| CI em todo push | sim (`.github/workflows/ci.yml`) | ainda não | ainda não |
| `findMany` sem limite falha no lint | sim (`facter/bounded-find-many`) | ainda não | ainda não |
| `Intl` criado fora do lugar único falha no teste | sim (`intl-format.spec.ts`) | ainda não | ainda não |
| Teste de plano sem `Seq Scan` | sim (`query-plans.ts`) | ainda não | ainda não |
| Teste de desempenho com volume | sim (`*.performance.spec.ts`) | ainda não | ainda não |
| Aviso de resposta pesada em produção | ainda não | ainda não | sim (`request-log.ts`) |

Ligou uma trava num repo? Atualize esta tabela no mesmo commit.

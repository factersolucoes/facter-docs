---
sidebar_position: 1.5
---

# Plano de execução

As fases do [roadmap](./roadmap.md) quebradas em tasks. Cada fase fecha uma **fatia vertical**: API, tela e teste juntos, rodando em homologação, para alguém de fora usar. Nenhuma fase começa sem a anterior cumprir o critério de saída.

Semana 1 = 1º/10/2026. Lançamento na semana 24 (meados de março de 2027). Prazos em ordem de grandeza, com a arquiteta em par com o Claude.

**Status:** ✅ feito · 🟡 em andamento ou esperando decisão · ⬜ a fazer

## Fase 0 · Alicerce (semanas 1–2)

Saída: CI verde com teste de integração; schema do núcleo aprovado.

| ID | Task | Pronto quando | Status |
| --- | --- | --- | --- |
| 0.1 | Monorepo pnpm + turbo, TS strict, lint com tipos | `pnpm lint typecheck` zerados | ✅ |
| 0.2 | API NestJS + Prisma 7 + RLS | Testes de isolamento passando com papel sem BYPASSRLS | ✅ |
| 0.3 | Web Vite + React + ds-core, contrato OpenAPI tipado | Tela lê a API pelo cliente tipado | ✅ |
| 0.4 | CI: lint, typecheck, testes com Postgres, drift do OpenAPI, build | Verde no GitHub | ✅ |
| 0.5 | ds-core: um arquivo por componente e vocabulário de tons | Merge e versão minor publicada no npm | 🟡 merge feito; falta publicar |
| 0.6 | Schema do núcleo aprovado | As 8 páginas do [schema v2](../engenharia/schema-v2/visao-geral.md) revisadas e os "pontos para decidir" fechados | ✅ aprovado em 26/09/2026, com as correções da revisão crítica |
| 0.7 | Invariantes revisados | [Invariantes](../engenharia/invariantes.md) com id estável e dono, sem pendência | ✅ 78 invariantes, todos decididos |
| 0.8 | Padrão de módulo no código | Um módulo exemplo com a estrutura do CLAUDE.md: erro com código, paginação, `Idempotency-Key`, teste de rota gerado | ✅ `assets/vehicles`, 38 testes |
| 0.9 | Congelar o escopo | Decisão registrada no roadmap | 🟡 decisão |

## Fase 1 · Plataforma e ativos (semanas 3–6)

Saída: **fatia 1 em homologação**. Empresa B não lê nem altera nada da empresa A em nenhuma rota, e o time de teste cadastra a frota real.

| ID | Task | Pronto quando | Status |
| --- | --- | --- | --- |
| 1.1 | Identidade: login, sessão em cookie httpOnly ([ADR-015](../engenharia/adrs/adr-015-sessao-opaca-em-cookie.md)), convite, primeiro acesso, redefinir senha | Fluxos com teste de integração; senha nunca volta na resposta | 🟡 login, sessão, troca de empresa e saída feitos; convite e senha esperam o e-mail (1.8) |
| 1.2 | Organização, grupo econômico, membros e bases | Troca de empresa sem vazar cache; RLS em toda tabela nova (teste de cobertura) | 🟡 pessoas (convite por link com WhatsApp, papéis por base, suspender, último administrador), bases e boxes feitos em 27/09/2026 ([mockup](/telas/truck/membros-bases)); Papéis feito em 27/09/2026 ([mockup](/telas/truck/configuracoes)); faltam Empresa e grupo econômico |
| 1.3 | Permissões v2: 12 papéis padrão, escopos E/B/P, negar por padrão | Teste gerado por rota e papel conforme a [matriz](../produto/papeis-e-permissoes.md) | ✅ papéis e escopos na sessão; teste rota × papel; menu e botões pela permissão |
| 1.4 | Matrícula + PIN no tablet compartilhado, e crachá com QR code (decidido em 27/09/2026) | Troca de pessoa em segundos; toda ação com autor | 🟡 API pronta (matrícula, PIN provisório, crachá, aparelhos, sessão de tablet); tela Crachá e PIN feita em 27/09/2026 ([mockup](/telas/truck/cracha-pin)); faltam a tela do tablet (identificar + PIN), Configurações › Tablets e a barra em modo compartilhado |
| 1.5 | Hospedagem (ADR-012) e deploy automatizado em homologação | Push na `main` publica em homologação, em região no Brasil | ⬜ prazo: fim da fase |
| 1.6 | Outbox, fila e jobs com lock | Evento gravado na mesma transação; reenvio não duplica | 🟡 feito em 29/11/2026: outbox na transação do comando, relay com papel próprio, consumidores idempotentes com retry e dead-letter, jobs uma vez por período, worker com `/health` e `/metrics` ([página](../engenharia/modulos/outbox-e-jobs.md)); falta o job diário empresa por empresa, que entra com a 2.16 |
| 1.7 | Observabilidade | Log estruturado com id da requisição, p95 por rota, alerta de erro | ⬜ |
| 1.8 | E-mail transacional e notificação no app (mínimo) | Convite e redefinição chegam por e-mail | ⬜ |
| 1.9 | Revisão curta do DS para as telas do lançamento | Lista priorizada de melhorias (API, acessibilidade, tablet) | ⬜ |
| 1.10 | Casca da web: auth, layout, troca de empresa, permissões na tela, i18n | Menu e ações seguem o papel; nenhum texto fora do arquivo de tradução | 🟡 login, escolha de empresa, casca, logo e ícones feitos; falta medir o bundle inicial no CI |
| 1.11 | Ativos: veículos por tipo do CTB, eixos e posições, conjuntos, engate (CVC) com histórico, operador, hodômetro | Cadastro e engate pela tela; km do implemento calculado pelo engate | 🟡 veículos (cadastro, lista com abas, busca, paginação e exportação, desativação) e transportadoras com o operador do veículo por período feitos; faltam conjuntos, engate, eixos, hodômetro e número de frota com série |
| 1.12 | Importação de planilha de veículos e conjuntos | Frota real do piloto importada, com relatório de linhas recusadas | ⬜ |
| 1.13 | Linha de base de performance: base com 100 mil OS e veículos, p95 por rota medido a cada push na `main` | Metas de p95 do CLAUDE.md verificadas desde a fatia 1, não só na fase 4 | ⬜ |
| 1.14 | Novidades: o que saiu, Em breve com "Quero isso", ponto no menu, banner, aviso de pedido que chegou, painel interno para escrever entradas ([ADR-016](../engenharia/adrs/adr-016-conteudo-da-plataforma.md)) | Igual ao [mockup aprovado](pathname:///mockups/truck/novidades/index.html) em 26/09/2026, notebook e celular; pedido é da empresa e da pessoa; texto validado pelo COPY.md no formulário | 🟡 seções 1 a 3 do mockup na `main` (tela, celular, ponto no menu, banner, aviso de pedido que chegou); 4 espera a 1.15; 5 (painel interno) a seguir |
| 1.15 | Detalhe do veículo: situação agora (parada com etapas), conjunto engatado, números de 90 dias, estados vazios por módulo | Igual à opção C do [mockup aprovado](pathname:///mockups/truck/veiculo-detalhe/index.html#c) em 26/09/2026, com os estados vazios do mesmo mockup; entra depois da primeira fatia da Oficina (o topo "Parado" depende dela); bloco sem dado mostra o que falta e o que fazer. Aba **Preventiva** desenhada em 29/11/2026 ([mockup](/telas/truck/preventiva-planos), "Plano no veículo": próxima parada, próximos 90 dias, preventivas do plano, km, exceções e histórico); entra junto com o módulo de preventiva. Portas de entrada: lista de veículos, busca, gaveta da agenda, "Ver os veículos" do plano, portaria e fila de km a conferir | ⬜ |

**Quem testa a fatia 1:** o marido da arquiteta, com a frota real. Login, empresa, membros com papéis diferentes (tentando ver o que não devia) e cadastro de ativos.

## Fase 2 · Oficina (semanas 7–11)

Saída: **fatia 2 em homologação**. Uma OS real feita do começo ao fim no tablet, com custo de mão de obra e de peça.

| ID | Task | Pronto quando | Status |
| --- | --- | --- | --- |
| 2.1 | Catálogos: tipos de serviço, componentes, causas, motivos de parada | Sugestão de componente e causa pelo tipo de serviço | ✅ categorias, motivos de parada, componentes e tipos de serviço (back + tela + testes, contexto `maintenance`); mesma DataTable do Pessoas |
| 2.2 | Pessoas: funcionários, cargos, turnos, boxes | Executor escolhido por cargo e turno | 🟡 Cargos, funcionários e turnos entregues (back + tela + testes) em 10/2026: ações nomeadas, permissões granulares (`employee.view/assign/manage`, `labor_rate.*`, `shift.assign_responsible`), busca sem acento, paginação por cursor e movimentação append-only ([mockup](/telas/truck/funcionarios), [ADR-018](../engenharia/adrs/adr-018-modulo-pessoas.md), [produto](../produto/modulos/pessoas.md)). **Boxes já no módulo bases** (tabela 0009 + CRUD + UI); [planejar turnos](/telas/truck/planejar-turnos) desenhado ([backlog](#backlog-desenhado-aprovado-aguardando-janela)) |
| 2.3 | Ordem de serviço: abertura no conjunto, implemento ou posição; km na entrada; kanban | Invariantes da OS com teste, incluindo concorrência | 🟡 **OS por conjunto** (uma OS, uma frente por reboque; [análise aprovada](../produto/propostas/os-por-conjunto.md), [mockup](/telas/truck/os-conjunto)) primeira entrega em 08/11/2026 (migration 0051: frentes com trava WO-3 por veículo, abertura pelo conjunto com o km do cavalo, adicionar veículo, concluir frente, saída com OS nova ligada; lista e detalhe com as frentes; o que falta está no [débito técnico](./debito-tecnico.md)). Tronco da OS entregue (migration 0030): abrir (alvo veículo), máquina de estados (start/pause/resume/finish/cancel), km na entrada, box (WO-4), parada/entrada no pátio, numeração por `sequences`, concorrência/locks — back + web (feed) + testes. **Serviços da OS** entregues (fatia 1, migration 0036 `work_order_services`): anexar/cancelar serviço com componente (SVC-1, status derivado), detalhe com `services[]`, permissões `work_order.add_service/cancel_service`; back + painel no detalhe + testes. **Detalhe da OS** em 07/11/2026: cabeçalho novo (frota, transportadora, quem abriu, contagem de serviços, conjunto), faixa de filtro por veículo do conjunto, painel de serviços reorganizado e diálogo da equipe do serviço (adicionar/remover executor); detalhe devolve `carrierName` e `createdByName`. Sem mockup aprovado ainda; passagem de bastão em `facter-truck/docs-dev/passagem-de-bastao.md`. Faltam: **conjunto/implemento/posição** (depende das tabelas de conjuntos, 1.11), **sessões de trabalho + executor** (fatia 2), **kanban** ([backlog](#backlog-desenhado-aprovado-aguardando-janela)) |
| 2.4 | Serviços, executores e sessões de trabalho (iniciar, pausar com motivo, concluir) | Tempo trabalhado conforme SVC-7 (pausa nunca conta); horário vem do servidor | ⬜ |
| 2.5 | Estoque: catálogo, depósitos (dono e local, consignado), livro de movimentações, saldo | Saldo sempre igual à soma do livro (teste) | 🟡 catálogo de peças e categorias feito (back + tela + testes, contexto `stock`): **custo e mínimo na peça** (Opção A), **paginação por cursor** com teste de plano, **gate de custo/valor** (PLT-13); `depots`/`stock_balances` criados como fundação (sem UI, saldo 0). **Fornecedores** entregues (cadastro nome + CNPJ único + contato, aba no Estoque, cursor, permissões `supplier.*`; back + tela + testes) como início da frente de Entrada por NF-e. Entrada por nota fiscal (recebimentos, movimentações, saldo real), requisições e depósitos a seguir. **Movimentações** entregues: extrato/livro-razão (Fatia 3.1) e **ajuste de estoque** (3.2a) — transação única com escrita condicional por `version` (409 em concorrência), testes de plano/HTTP/concorrência, custo escondido sem `cost.view`; filtro de período com o **`DateRangePicker`** novo do DS. **Transferência entre depósitos** (3.2b) entregue: par espelhado numa transação, escrita condicional por `version` nos dois saldos, trava quantidade ≤ saldo da origem, custo médio misturado no destino. Estorno a seguir |
| 2.6 | Requisição com aprovação segregada e consumo na OS com preço congelado | Quem pede não aprova; custo da OS não muda quando o preço muda | ⬜ |
| 2.7 | Itens serializados e transferência entre depósitos | Um serializado nunca está em dois lugares | ⬜ |
| 2.8 | Notas, anexos (storage de objetos) e OS em PDF | PDF com veículo, km, serviços, peças, custos e assinatura | ⬜ |
| 2.9 | PWA: instalável, fila local de ações, uso com sinal ruim | Ação offline sincroniza sem duplicar; conflito volta como 409 e aparece | ⬜ |
| 2.10 | Metas de uso medidas num tablet Android intermediário | Metas de [métricas](../engenharia/padroes/metricas-e-definicao-de-pronto.md) atingidas | ⬜ |

## Preventiva (2.11 a 2.23 e 3.9)

Planejada em 29/11/2026 a partir dos mockups aprovados ([agenda](/telas/truck/preventiva-agenda) e [planos](/telas/truck/preventiva-planos)); detalhe, modelo de dados, API, telas e testes no [plano de implementação da preventiva](./preventiva-implementacao.md). Os IDs seguem a fase 2 porque dependem dela; pelo [roadmap](./roadmap.md) a preventiva entra logo depois do lançamento, e **2.12 (km) e 2.14 (posição) cabem antes**, para ela nascer com histórico. Depende também da 1.6 (outbox, fila e jobs).

| ID | Task | Pronto quando | Status |
| --- | --- | --- | --- |
| 2.11 | Design system para a preventiva | DS 1.45.0 publicado e o Truck nele; `MonthCalendar` com horas livres e dia desabilitado com motivo, `GridPattern` de linhas, `KanbanV2` sem borda e sem degradê, calendário grande, planta de eixos selecionável, teclado numérico, **`ScreenGuide` (Guia da tela, aprovado em 29/11/2026: ? na barra do topo, convite uma vez, passeio com destaque, "O que é cada coisa", dica da decisão, sem valores da tela)** ([plano](./preventiva-implementacao.md), seção 5.4) | ⬜ |
| 2.12 | Km confiável (P0) | Leituras e medidores, km de entrada da OS como leitura, km a conferir que não trava, fila de conferência ([plano](./preventiva-implementacao.md)) | 🟡 API feita em 29/11/2026 (migration 0067): medidores, leituras como fato, km a conferir com valor esperado, confirmar e corrigir, troca de painel, km atual e km por dia, km de entrada da OS e da tratora como leitura, `meter.review`, eventos no outbox; AST-5, 6, 13, 17, 18 com teste. Web: só os hooks (`features/meter-readings`); faltam as telas (Registrar km, Km para conferir), que entram com a agenda (2.17) e o detalhe do veículo |
| 2.13 | Km da carreta pelo engate (P1) | Trechos por engate, km e km por dia de cada carreta, sem campo de digitar ([plano](./preventiva-implementacao.md)) | 🟡 API feita em 29/11/2026 (migration 0068): trecho por carreta entre duas leituras que valem da tratora, dividido pelo tempo quando o engate ou a posição mudou no meio; leitura a conferir não gera trecho, confirmar gera; correção estorna e grava o certo; km atual e km por dia da carreta (com ou sem hodômetro de cubo); `GET /vehicles/:id/trailer-km`; evento `trailer_km.recorded`; AST-12 e AST-20 com teste. Faltam a tratora de fora (o engate ainda não grava placa de fora nem km; entra com a portaria, 2.20) e a tela (aba do veículo, 2.21) |
| 2.14 | Posição no serviço (P2) | Nível de posição no tipo de serviço, posição na OS pela planta, kit por posição, último serviço por posição ([plano](./preventiva-implementacao.md)) | 🟡 API feita em 29/11/2026 (migration 0069), como decidido: um serviço cobre várias posições (uma linha por posição, ligada ao eixo real e com a fotografia do dia), cada posição com andamento próprio (sessões marcadas com as posições, dois mecânicos em dois lados ao mesmo tempo, concluir uma posição, o serviço conclui com a última), `sentido` e `posição estrutural` mantidos, quantidade por posição na peça; último serviço por veículo, tipo e posição (`GET /vehicles/:id/last-services`); eventos `position_completed`, `completed` e `canceled` com as posições que faltaram (gancho da 2.16 e da 2.19); SVC-13 e SVC-14 com teste. As três telas seguem como estavam (mostram a primeira posição); a escolha na planta espera o `AxlePlan` do DS 1.47 publicado |
| 2.15 | Planos de preventiva (P3) | Lista, criar, editor, preventiva, posição, conferir e salvar, versões com conflito, exceção, arquivar, igual ao mockup ([plano](./preventiva-implementacao.md)) | 🟡 API feita em 29/11/2026 (migration 0070, contexto `preventive`): planos por modelo de conjunto, modelo ou tipo de veículo, versões que não mudam com 409 e o que mudou por preventiva, preventivas com gatilhos (km, dias, horas, data, certificado; o que vier primeiro), janela única, aninhada, obrigatório, serviços com posição e tempo; exceções com motivo; arquivar com destino e restaurar; atribuição pela precedência (cavalo segue o conjunto que puxa ou puxou por último); copiar com o que ficou de fora; impacto de quem entra e sai; hooks na web. PRV-1, 2, 3, 4, 5, 14 com teste. Telas em 02/12/2026: lista igual ao mockup (cobertura em 4 ilhas com `GET /maintenance-plans/coverage`, veículos sem plano com `GET /maintenance-plans/uncovered-vehicles`, situação por plano vinda do `preventive_due`, migration 0083, busca por nome ou placa, chips Todos/Com vencidas/Do SAP), página do plano só leitura (grupos por veículo, resumo, avisos de SAP e só ver) e arquivar com destino e desfazer. Em 02/12/2026 (noite): novo plano em dois passos (`GET /maintenance-plans/target-options`: conjuntos e tipos da frota, quem está sem plano e o plano que já tem o alvo; "Quem muda de plano" pelo impacto; copiar com o que ficou de fora, ou em branco), rascunho guardado no aparelho por pessoa, empresa e plano, editor (grupos por veículo, Mudou/Era na versão seguinte, resumo com Juntar na mesma parada), gaveta da preventiva (quando fazer guiado, avisa, serviços do catálogo com posição no `AxlePlan` e tempo, obrigatório, inclui outra), conferir e salvar com quem entra e de onde sai e onde começa a contagem, conflito 409 (juntar ou escolher), Nova exceção, Sair sem salvar, FAB no celular e Guia da tela. Faltam: sugeridos (2.22), "Um modelo específico" (lista de modelos não desenhada), peças do kit na gaveta (o catálogo ainda não tem kit por tipo de serviço), ilhas "Já vencidas"/"Na agenda esta semana" no salvar (sem projeção na API), agenda filtrada pelo plano depois de salvar (hoje abre o plano), lista de versões, junção de três vias (`merge-preview`) e entitlement do módulo |
| 2.16 | Motor de vencimento (P3) | Atribuição, ciclos pela chave natural, vencimento por evento e job diário, recorrência pela conclusão real, aninhadas e conclusão em parte ([plano](./preventiva-implementacao.md)) | 🟡 feito em 29/11/2026 (migration 0071): ciclos por veículo, preventiva e serviço pela chave natural (rodar de novo não cria nada), `preventive_due` com vencido, esta semana, a vencer, em dia e sem km, data prevista pelo km por dia, recorrência pela conclusão real (posições listadas todas feitas), aninhada, "não fazer" da exceção, início pelo histórico ou pelo km de hoje; consumidor no worker (km aceito, km da carreta, posição e serviço concluídos, plano salvo, plano do veículo, exceção) e job diário empresa por empresa (às 02h, falha isolada); `GET /preventive/due` e `GET /vehicles/:id/preventive-due`. PRV-6, 8, 9, 15, 16 com teste e concorrência. Faltam `agenda_cards` (2.17), avulsa (2.18), adiamento (2.19), horas de motor e eventos de engate vindos de ativos (hoje o job diário reatribui) |
| 2.17 | Agenda da preventiva (P5) | Quadro, lista, calendário, por serviço, estados, celular, tablet e escuro, igual ao mockup ([plano](./preventiva-implementacao.md)) | 🟡 leitura da API feita em 29/11/2026 (migration 0073): `agenda_cards` (um cartão por conjunto que viaja junto, cavalo primeiro e carretas na ordem, ou por veículo solto), contagens iguais às definições do mockup (`agenda.spec.ts` com os números da Base Curitiba), cartões por etapa, situação e busca sem acento com cursor, gaveta com veículos, linhas e peças do kit no depósito da base (sem inventar data de chegada), feitas em 7 dias por OS e calendário do previsto. Base de casa do veículo decidida em 30/11/2026 e feita (migration 0074). Telas em 02/12/2026: quadro, lista e calendário com todos os estados, gaveta do conjunto, "Por serviço" (`GET /preventive/agenda/services` e a gaveta do serviço com as peças de todos, teste de plano) e o menu "Novo" (plano, avulsa, registrar km; FAB no celular). Falta a folha de baixo no celular (DS 1.48.1, `Sheet side="bottom"`, a publicar) |
| 2.18 | Marcar dia e preventiva avulsa (P5) | Horas livres por dia, marcar dia para um ou vários, arrastar, não veio no dia, avulsa ([plano](./preventiva-implementacao.md)) | 🟡 API feita em 02/12/2026 (migration 0077): capacidade do dia por base (boxes ativos × minutos de trabalho dos turnos naquele dia da semana; o turno ainda não tem base, então toda base usa os turnos da empresa), marcar dia para um ou vários (tudo ou nada), remarcar com versão, desmarcar devolvendo as horas, avulsa com linhas do plano ou serviços soltos e o tempo, "não veio" pelo job diário, "chegou" quando o conjunto entra numa OS; cartão em "Agendada" com a base e o dia; calendário com marcado e previsto. PRV-11 (dois planejadores no último horário: um 409) e PRV-12 com teste. Telas em 02/12/2026: marcar dia pela gaveta, arrastando o cartão para "Agendada" (fantasma até confirmar; "Na oficina" recusa conjunto na estrada com o motivo), vários de uma vez pela barra de seleção, remarcar arrastando no calendário dentro da capacidade com desfazer, "Não veio" no cartão, preventiva avulsa. Falta o ajuste manual da capacidade |
| 2.19 | Gaveta do conjunto e OS (P4) | Incluir na OS com posição, adiar, juntar na mesma parada, desfazer, concorrência, OS feita em parte ([plano](./preventiva-implementacao.md)) | 🟡 API feita em 02/12/2026 (migration 0078): incluir linhas numa OS aberta (`POST /work-orders/:id/preventives`) ou abrir OS nova com elas (`POST /preventive-work-orders`, caminho próprio para não criar dependência circular entre manutenção e preventiva), com as posições do plano viradas nas posições reais do veículo; adiar com motivo e quando lembrar (próxima parada, dias, km, data) no mesmo ato ou sozinho; juntar na mesma parada (quanto do intervalo se perde ao adiantar); desfazer os dois. Concorrência: a segunda pessoa recebe 409 com a OS e quem incluiu (PRV-7). OS fechada no meio: recusa. Rotas pedem uma permissão só (`work_order.add_service` / `work_order.open` / `preventive.defer`). Faltam as telas |
| 2.20 | Portaria (P4) | Km, carretas engatadas, veículo de fora, km a conferir, sem sinal; estudo do "Ler placa" ([plano](./preventiva-implementacao.md)) | 🟡 API feita em 02/12/2026 (migration 0079): `POST /gate-entries` numa chamada (engate visto vira verdade primeiro, para o km da viagem ir ao conjunto que viajou; entrada como fato; km como leitura `source = gate` ligada à entrada, salto fica a conferir; base de casa para quem não tinha); veículo de fora com placa e transportadora; busca por qualquer placa do conjunto levando ao cavalo; registrados hoje; "Chegando agora" = visitas marcadas para hoje na base (sem dado de viagem). Visita vira "chegou" pelo evento da portaria. Duas portarias no mesmo cavalo: as duas entradas ficam, a base é dada uma vez; reenvio da fila com a mesma chave devolve a mesma entrada. Em 02/12/2026 (migration 0085): chegadas e busca com placa, posição da carreta e último km com o esperado e a linha de conferência; carreta que não veio sai do conjunto (`absentTrailerIds`); desfazer por 10 min só por quem registrou (`POST /gate-entries/:id/undo`, reversão como fato, o km sai da leitura que vale, da fila de conferência e o das carretas é estornado). Tela `/preventive/gate` (celular e tablet): chegando agora, busca com realce, km no teclado com último e esperado e aviso de salto, carretas com "não veio", registrado com desfazer. Faltam: veículo de fora na tela (a API existe), "Você quis dizer", "preventivas vencem neste conjunto" no registrado, "Ver o veículo" (2.21), corrigir registro de hoje, guia da tela, folha de baixo (DS 1.48.1 sem publicar), "Sem sinal" (fila local 2.9), o papel "Portaria" e o estudo do "Ler placa" (o botão saiu) |
| 2.21 | Aba Preventiva do veículo | Próxima parada, 90 dias, plano, km, exceções; entra com a 1.15 ([plano](./preventiva-implementacao.md)) | ⬜ |
| 2.22 | Planos sugeridos | Primeira vez com e sem histórico, usar os planos sugeridos ([plano](./preventiva-implementacao.md)) | ⬜ |
| 2.23 | Preventiva obrigatória com certificado | Selo na agenda e na OS, número do certificado ao concluir ([plano](./preventiva-implementacao.md)) | ⬜ |
| 3.9 | SAP modo A e modo B (P6) | Plano do SAP só leitura, leituras como documento de medição, ordens viram OS ([plano](./preventiva-implementacao.md)); depende do contrato com a TI do cliente | ⬜ |

## Fase 3 · Pneus, checklists e ecossistema (semanas 12–17)

Saída: **fatia 3 em homologação**. A Suzano e um parceiro (ex.: Vale das Carretas) operam juntos, cada um com seus dados, com compartilhamento concedido.

| ID | Task | Pronto quando | Status |
| --- | --- | --- | --- |
| 3.1 | Pneus: ciclo de vida, vidas e recapagem, montagem por posição, inspeções, km pelo engate | Eventos idempotentes; custo por km do pneu | ⬜ espera a doc de pneus |
| 3.2 | Checklists: modelos, execução no tablet, não conformidade gera serviço | Não conformidade vira serviço na OS | 🟡 **3.2.1 Modelos** entregue em 07/11/2026 (migration 0049): modelos com seções, versão publicada imutável (CHK-1, gatilho no banco), publicar com 409 sobre versão antiga, desativar e reativar, 3 modelos do Facter para duplicar, rascunho guardado no aparelho; back + web + testes ([plano](../produto/propostas/checklists-v2.md), [mockup](/telas/truck/checklists)). **3.2.2 Execução** entregue em 07/11/2026 (migration 0050): começar pela OS (aba Checklists) ou pelo veículo com o conjunto, sem OS; grade item × veículo, "tudo conforme", observação no não conforme, revisão e conclusão (CHK-3, CHK-5, CHK-6, CHK-7); respostas em fila na tela, um lote por vez; lista "Inspeções". **Lista de inspeções em cartões** entregue em 09/11/2026 (migration 0052): parados há mais de 1 dia primeiro, busca sem acento por placa, conjunto, OS e número, filtros "Com não conforme" e "Sem OS", situação da OS no cartão ([mockup](/telas/truck/checklists-lista)). Faltam 3.2.3 não conformidade vira serviço, 3.2.4 gestão completa, 3.2.5 foto e offline, 3.2.6 indicador 13 |
| 3.3 | Ecossistema: compartilhamento por nível, solicitação de manutenção entre organizações, oficina por tipo de ativo | Parceiro vê só o que foi concedido (teste por nível) | ⬜ |
| 3.4 | Planos, módulos contratáveis e feature flags; "Em breve" e "Quero isso" | Módulo desligado some da API e da tela | ⬜ |
| 3.5 | Configurações da empresa, idioma e moeda | Tela de configurações; valor monetário guarda a moeda | ⬜ |
| 3.6 | Importação do restante: peças, estoque inicial, funcionários, SmartQuestion, Excel de pneus | Dados do piloto importados e conferidos com o cliente | ⬜ |
| 3.7 | Confiança: SSO OIDC, termos com aceite, auditoria administrativa, revisão de acessos | Login com Entra ID; relatório de acessos exportável | ⬜ |
| 3.8 | Backoffice mínimo e organização de demonstração | Time cria empresa, plano e flags sem mexer no banco | ⬜ |

## Fase 4 · Indicadores e endurecimento (semanas 18–22)

Saída: metas de performance atingidas e nenhum achado crítico aberto.

| ID | Task | Pronto quando | Status |
| --- | --- | --- | --- |
| 4.1 | Tabelas de agregação e os 13 [indicadores de decisão](../produto/indicadores-de-decisao.md) | Clique no número chega às ordens que o compõem | ⬜ |
| 4.2 | Telas de gestão no notebook: filtros por frota, veículo, transportadora e período, exportação CSV; detalhe da transportadora com custo por km, paradas e OS do período dela (decidido em 27/09/2026: só com os números, mockup nessa hora) | Nunca é a tela do tablet esticada | ⬜ |
| 4.3 | Rateio completo com fechamento de período | Custo por veículo inclui o compartilhado; período fechado não muda | ⬜ |
| 4.4 | Resumo semanal por e-mail para donos e chefias | Chega toda segunda com os números da semana | ⬜ |
| 4.5 | Playwright nas jornadas críticas | Rodando no CI | ⬜ |
| 4.6 | Teste de carga com usuários simultâneos sobre a base de 100 mil OS | p95 dentro das metas com a carga do piloto × 3 | ⬜ |
| 4.7 | Revisão de segurança e pentest por terceiro | Nenhum achado crítico aberto | ⬜ |
| 4.8 | Backup com restauração testada, SLA, página de status, processo de incidente e continuidade | Restauração cronometrada e documentada | ⬜ |

## Lançamento (semanas 23–24)

| ID | Task | Pronto quando | Status |
| --- | --- | --- | --- |
| 5.1 | Migração final dos dados da Suzano e parceiros | Números conferidos com o cliente | ⬜ |
| 5.2 | Treinamento da oficina e das chefias | Cada papel fez sua jornada sozinho | ⬜ |
| 5.3 | Virada para produção | Deploy aprovado em homologação | ⬜ |

## Decisões que travam tasks

| Decisão | Trava | Prazo |
| --- | --- | --- |
| Hospedagem (ADR-012) | 1.5 | Fim da fase 1 |
| Doc de pneus (resposta aos comentários) | 3.1 | Semana 11 |
| Preço por módulo | 3.4 | Semana 12 |
| Unidade em que o custo da peça é guardado ([proposta](../produto/propostas/part-cost-convention.mdx)) | 2.5 | Semana 6 |
| Preventiva: um plano por veículo, precedência e troca de conjunto ([plano](./preventiva-implementacao.md), decisão 1) | 2.15, 2.16 | Antes da 2.15 |
| Preventiva: janela única ou duas (avisar e juntar) (decisão 2) | 2.15, 2.19 | Antes da 2.15 |
| Preventiva: de onde começa a contar num plano novo (decisão 3) | 2.15, 2.16 | Antes da 2.15 |
| Preventiva: avulsa reinicia a contagem (decisão 4) | 2.18 | Antes da 2.18 |
| Preventiva: obrigatório no plano ou em cadastro de documentos (decisão 5) | 2.23 | Antes da 2.15 |

## Backlog desenhado (aprovado, aguardando janela)

Telas com mockup pronto mas sem janela de implementação ainda. Ficam aqui pra **não se perder** — quando abrir espaço, saem daqui pra uma task numerada.

| Item | Mockup | Situação |
| --- | --- | --- |
| **Planejar turnos** | [mockup](/telas/truck/planejar-turnos) | **Aprovado · backlog.** Console de remanejar turno (colunas por turno/base, cards que arrastam, rascunho + Aplicar, impacto ao vivo por coluna). Reaproveita o board controlado do DS (`Kanban`) + Turnos + "Mudar turno" (`employee.assign`, concorrência) e grava a movimentação. **Não esquecer.** |
| Organograma de pessoas | [mockup](/telas/truck/organograma) | Aprovado · backlog. Depende de um "responde a quem" (campo novo no funcionário) e, para custo por área, de `labor_rate.view` (2.4). |
| Escala e plantão | [mockup](/telas/truck/escala-plantao) | Em revisão (direção de produto). Exceção planejada sobre o turno (domingo/feriado); entra depois do núcleo de Pessoas, junto do calendário de feriados; vira ADR. |
| Estados de página (telas de sistema) | [mockup](/telas/truck/estados-de-pagina) | Em revisão. Família Hero (404, recurso, 403, 500, sessão, offline, manutenção, plano). Implementa já os que já acontecem — 404 (logado+deslogado), recurso, 403, 500 — com a rota catch-all `*` e o fim do crash `[object Object]`; o resto com o PWA e o ecossistema. |
| Kanban da OS | [mockup](/telas/truck/ordens-de-servico) | Em revisão. Migrar a feed de `/work-orders` (hoje DataTable + abas) pro `Kanban` do DS, colunas por status via `GET /work-orders/summary`. Só front, sem schema, independente dos conjuntos. |

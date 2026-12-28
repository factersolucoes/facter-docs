---
title: "Invariantes de domínio"
sidebar_position: 2
tags: [invariantes, dominio, regras-negocio, v2, testes]
---

# Invariantes de domínio

Um invariante é uma regra que nunca pode estar violada no banco, em nenhum momento, por nenhum caminho. Cada invariante tem um id estável: o commit que o cria ou muda cita o id, e o teste que tenta quebrá-lo leva o id no nome. Id não se reaproveita nem se renumera; invariante que deixa de valer fica riscado com o motivo.

:::info[Revisado em 26/09/2026 (task 0.7)]
Conferido contra o [schema v2](./schema-v2/visao-geral.md), as decisões de 26/09/2026 e o código do `facter-truck`. Ampliado no mesmo dia com os 19 pontos da revisão crítica do schema e os intervalos de turno. Todas as decisões pendentes foram tomadas em 26/09/2026.
:::

**Garantia**
- **Banco:** constraint, índice único, FK, RLS ou update condicional. O banco recusa a violação mesmo com bug no código.
- **Domínio:** método do agregado, dentro da transação do comando.
- **Verificação:** o job diário de invariantes procura violações e alerta.

**Situação:** ✅ garantido e testado (arquivo do teste) · ⬜ a implementar (task do [plano](../projeto/plano-de-execucao.md))

Todo invariante tem teste de integração. Onde duas pessoas podem agir ao mesmo tempo, tem também teste de concorrência.

## Plataforma (`PLT`)

| Id | Invariante | Garantia | Situação |
| --- | --- | --- | --- |
| PLT-1 | Toda linha de tabela de negócio pertence a exatamente uma organização (`org_id not null`, FK) | Banco | ✅ `rls-coverage.spec.ts` |
| PLT-2 | Nenhuma consulta lê ou escreve linha de outra organização; sem contexto de organização, nada é devolvido | Banco (RLS forçado) | ✅ `tenancy.isolation.spec.ts`, `vehicles.http.spec.ts` |
| PLT-3 | Um usuário é membro de uma organização no máximo uma vez | Banco (unique) | ⬜ 1.2 |
| PLT-4 | Toda rota declara a permissão exigida ou é pública por decisão explícita; sem isso a API não sobe | Auditoria no bootstrap + teste | ✅ `route-access.spec.ts` |
| PLT-5 | Segregação de função: quem pede não aprova (requisição de peça e de pneu, ajuste de estoque, baixa de pneu). Pedido de peça: salvo com `part_request.approve_own` ([ADR-020](./adrs/adr-020-aprovar-o-proprio-pedido.md)) | Domínio (peça); banco (CHECK) + domínio nos demais | ✅ peça · ⬜ 3.1 |
| PLT-6 | Todo registro de fato (transição, movimentação, sessão) guarda quem agiu de verdade, com FK | Banco | ⬜ 1.1 |
| PLT-7 | Senha, hash e segredo nunca saem numa resposta | DTO de saída explícito + teste | ✅ `identity.http.spec.ts` |
| PLT-8 | Um comando executa no máximo uma vez por `Idempotency-Key`; a mesma chave com outro conteúdo é recusada; chave, comando e resposta são gravados na mesma transação | Banco (PK) + transação única | ✅ `vehicles.http.spec.ts` |
| PLT-9 | Duas mudanças concorrentes no mesmo agregado: uma vence, a outra recebe 409 | Banco (update condicional por `version`) | ✅ `vehicles.http.spec.ts` (veículo) |
| PLT-10 | A aplicação conecta com um papel sem `BYPASSRLS` e que não é dono das tabelas | Banco (papel) + CI com dono sem superusuário | ✅ `global-setup.ts`, `ci.yml` |
| PLT-11 | Suspender um membro, desativar um usuário ou mudar um papel revoga as sessões afetadas na mesma transação | Domínio | ✅ 1.2 (suspender e mudar papel; desativar usuário fica para 1.3) |
| PLT-12 | Sessão só vale com o token cujo hash está no banco, não revogada, dentro de 30 dias e de 12 horas sem uso; e-mail com 5 falhas em 15 minutos fica bloqueado | Domínio + teste | ✅ `identity.http.spec.ts` |
| PLT-13 | Campo sensível de leitura (custo, valor de estoque, mão de obra, dado pessoal) só sai da API para quem tem a permissão de leitura (`cost.view`, `stock.value_view`, `labor_rate.view`, `personal_data.view`); sem ela, vem nulo | DTO de saída + teste | 🟡 `parts.http.spec.ts` (custo/valor no estoque); demais campos a seguir |

## Ecossistema (`ECO`) — ver [ADR-011](./adrs/adr-011-ecossistema-e-compartilhamento.md)

| Id | Invariante | Garantia | Situação |
| --- | --- | --- | --- |
| ECO-1 | Toda OS pertence à organização que executa; todo ativo pertence à organização dona; as duas podem ser diferentes | Modelo (FKs separadas) | ⬜ 2.3 |
| ECO-2 | Nenhuma organização lê tabela interna de outra; o acesso entre organizações é só pela visão compartilhada | Banco (RLS) + teste | ⬜ 3.3 |
| ECO-3 | Toda visão compartilhada existe por uma concessão ativa, dada pelo dono do dado, com escopo e nível; revogar apaga a visão | Domínio + verificação | ⬜ 3.3 |
| ECO-4 | Nenhum evento publica campo acima do nível concedido (ex.: custo interno só no nível completo) | Teste gerado do catálogo de níveis | ⬜ 3.3 |
| ECO-5 | O nível completo só existe entre organizações do mesmo grupo econômico | Domínio | ⬜ 3.3 |
| ECO-6 | A OS de oficina terceira registra custo interno e valor cobrado separados | Modelo | ⬜ 3.3 |
| ECO-7 | Um ativo tem no máximo um operador (transportadora) por vez; o histórico de operador não tem sobreposição | Banco (exclusion constraint) | ⬜ 1.11 |
| ECO-8 | Uma solicitação de manutenção mira exatamente um veículo avulso ou um conjunto inteiro | Banco (CHECK) | ⬜ 3.3 |

## Ativos (`AST`)

| Id | Invariante | Garantia | Situação |
| --- | --- | --- | --- |
| AST-1 | Placa é única por organização entre os veículos não excluídos, depois de normalizada (`QRT-4b22` = `QRT4B22`). Vendido ou sucateado continua com a placa reservada; o veículo que volta é o mesmo cadastro reativado (decidido em 26/09/2026) | Banco (unique parcial) + domínio | ✅ `vehicles.http.spec.ts`; `deleted_at` entra na 1.11 |
| AST-2 | Um eixo pertence a exatamente um veículo, de qualquer tipo | Banco (FK) | ⬜ 1.11 |
| AST-3 | Uma posição de roda tem no máximo um pneu montado | Banco (unique) | ⬜ 3.1 |
| AST-4 | Um pneu está montado em no máximo uma posição | Banco (unique) | ⬜ 3.1 |
| AST-5 | Dentro de um mesmo medidor instalado, a leitura nunca diminui, salvo correção explícita registrada; troca de painel é um medidor novo, não uma correção | Domínio (`classifyReading`: menor que a anterior fica a conferir) + banco (gatilho recusa leitura válida abaixo de uma válida que ainda vale) | ✅ 2.12, `meter-readings.constraints.spec.ts`, `meter-readings.http.spec.ts` (troca de painel) |
| AST-6 | Há uma única fonte de hodômetro por ativo: um medidor de cada tipo por veículo por vez | Banco (exclude em `meter_installs`) | ✅ 2.12, `meter-readings.constraints.spec.ts` |
| AST-7 | Um conjunto de implementos está engatado em no máximo uma unidade tratora por vez; o histórico de engate não tem sobreposição | Banco (exclusion constraint) | ⬜ 1.11 |
| AST-8 | O custo de um período pertence ao veículo físico, não ao conjunto nem à combinação | Modelo | ⬜ 2.3 |
| AST-9 | Todo box pertence a uma base, e uma OS em manutenção ocupa um box da base que a executa | Banco (FK) + domínio | ⬜ 2.3 |
| AST-10 | Um implemento ocupa no máximo uma posição de um conjunto por vez, e cada posição tem no máximo um implemento; histórico sem sobreposição | Banco (exclusion constraint) | ⬜ 1.11 |
| AST-11 | O número de posições de um conjunto respeita o tipo de conjunto (bitrem = 2, tritrem = 3…) | Domínio + CHECK | ⬜ 1.11 |
| AST-12 | O km de um implemento vem do hodômetro de cubo dele, ou dos engates com tratora cadastrada, ou do km informado no engate e desengate com tratora de fora; nunca é digitado solto | Modelo + domínio (`VEHICLE_HAS_NO_METER`; trechos em `trailer_km_segments`) | 🟡 2.13: hodômetro de cubo e tratora cadastrada com teste (`trailer-km.http.spec.ts`); tratora de fora entra com a portaria (2.20) |
| AST-13 | Unidade tratora e caminhão sempre têm hodômetro; implemento só quando tem hodômetro de cubo | Domínio: o cadastro cria o hodômetro na mesma transação, o registro de km cria o que faltar, e implemento só aceita hodômetro de cubo (sem coluna `has_odometer`: o medidor instalado é o fato) | ✅ 2.12, `meter-readings.http.spec.ts`; falta a verificação diária (2.16) |
| AST-14 | Todo veículo tem placa, exceto o dolly; placa só no formato antigo ou Mercosul | Domínio | ✅ `vehicle.spec.ts`, `vehicles.http.spec.ts` |
| AST-15 | Todo engate tem exatamente uma tratora: cadastrada na organização ou de fora (placa) | Banco (CHECK) | ⬜ 1.11 |
| AST-16 | Toda mudança de status do veículo (inativo, vendido, sucateado, reativado) fica registrada com quando e quem | Banco: `vehicle_status_transitions` só recebe insert, e uma mudança de `vehicles.status` sem a linha da transição é recusada no commit (gatilho adiado) | ✅ migration 0096, `vehicle-status-transitions.constraints.spec.ts`, `vehicle-facts.http.spec.ts` |
| AST-17 | Leitura nunca muda nem some; correção é leitura nova no mesmo medidor, uma por leitura; leitura a conferir não move o km até ser confirmada | Banco (gatilho sem update/delete, FK composta da correção, unique parcial) + domínio (`effectiveReading`, view `meter_readings_effective`) | ✅ 2.12, `meter-readings.constraints.spec.ts`, `meter-readings.http.spec.ts` |
| AST-18 | Uma leitura a conferir recebe no máximo uma revisão | Banco (unique + gatilho: só leitura a conferir) + domínio (trava do medidor) | ✅ 2.12, dois gestores ao mesmo tempo: um 200, outro 409 |
| AST-21 | Um veículo tem no máximo uma base de casa por vez; a troca fecha o período e abre outro, nada é reescrito | Banco (exclude, gatilho que só fecha o período) + domínio | ✅ `vehicle-bases.http.spec.ts` |
| AST-20 | Cada par de leituras que valem da tratora gera no máximo um trecho por carreta e engate; trecho só sai de leitura que vale; estorno espelha o trecho, uma vez | Banco (unique parcial, gatilho do estorno, sem update/delete) + domínio (trava do medidor) | ✅ 2.13, `trailer-km.constraints.spec.ts`, duas leituras juntas contam uma vez |
| AST-23 | Oficina responsável e reserva de um veículo são períodos sem sobreposição; o período aberto só fecha, ou é cancelado no dia em que começou; a troca é condicional à versão por veículo (409 `VEHICLE_PERIOD_CHANGED_CONCURRENTLY`) | Banco (exclude gist sem os cancelados, único por versão e por período atual, gatilho `vehicle_period_guard`) + domínio (`planVehiclePeriod`) | ✅ 4.1.3, `vehicle-operation.constraints.spec.ts`, `vehicle-operation.http.spec.ts` |
| AST-22 | Entrada na portaria é fato: veículo da frota ou placa de fora, nunca os dois; leitura da portaria aponta para a entrada | Banco (check, gatilho de imutabilidade, FK composta) | ✅ 2.20 |
| AST-24 | Um código do ERP aponta para um cadastro só, e um cadastro tem no máximo um código por sistema; a referência é FK de verdade, nunca id solto | Banco (únicos `external_refs_org_code_key` e `external_refs_org_vehicle_key`, FK composta, `check` entidade × coluna) | ✅ 1.12, `external-refs.constraints.spec.ts`, `vehicle-imports.http.spec.ts` (mandar de novo não duplica) |

## Ordem de serviço (`WO`)

| Id | Invariante | Garantia | Situação |
| --- | --- | --- | --- |
| WO-1 | O status só muda pela máquina de estados, e toda mudança gera exatamente uma transição | Domínio (único caminho de escrita) | ⬜ 2.3 |
| WO-2 | Uma ordem nasce em `queued` (Fila) | Domínio (sem status no DTO de criação) | ⬜ 2.3 |
| WO-3 | Em cada organização executora, no máximo uma ordem aberta (`queued`, `in_maintenance`, `paused`) por veículo ou conjunto; a OS no conjunto trava os implementos dele e vice-versa (decidido em 26/09/2026) | Banco (trava com chave `(org_id, target_id)`, uma linha por alvo travado) | ⬜ 2.3 |
| WO-4 | Um box tem no máximo uma ordem em manutenção | Banco (unique parcial) | ⬜ 2.3 |
| WO-5 | O número da ordem é único e sequencial por organização e prefixo | Banco (tabela `sequences` + unique) | ⬜ 2.3 |
| WO-6 | Ordem finalizada ou cancelada não tem serviço aberto nem sessão de trabalho aberta | Domínio + verificação | ⬜ 2.4 |
| WO-7 | Ordem finalizada ou cancelada é imutável, salvo reabertura explícita com permissão e transição | Domínio | ⬜ 2.3 |
| WO-8 | Duas mudanças concorrentes na mesma ordem: uma vence, a outra recebe 409 | Banco (versão), caso de PLT-9 | ⬜ 2.3 |
| WO-9 | O custo da ordem é a soma dos seus lançamentos de custo; nunca é editado direto | Modelo (derivado) | ⬜ 2.6 |
| WO-10 | O tempo parado do veículo começa quando ele parou (`vehicle_stoppages.stopped_at`), não quando a OS foi aberta, e termina na liberação | Modelo | ⬜ 2.3 |
| WO-11 | Pausa esperando peça aponta só itens de requisição da mesma OS, cada item uma vez por pausa; a espera pertence a uma pausa só (a transição da OS ou a pausa do serviço), que precisa estar aberta e ser por peça; na pausa do serviço, o item é daquele serviço; pausa por outro motivo não espera item; a espera não muda nem some | Banco (FK composta, unique, check `work_order_pause_waits_one_pause`, gatilhos `pause_wait_fits` e de imutabilidade) + domínio (item ainda a entregar) | ✅ migrations 0097 e 0101, `work-order-pause-waits.constraints.spec.ts`, `work-order-service-pauses.constraints.spec.ts`, `work-order-pause-waits.http.spec.ts` |
| SPA-1 | Um serviço tem no máximo uma pausa aberta; dois mecânicos pausando juntos: um vence, o outro recebe 409 e vê quem pausou | Banco (índice único parcial `work_order_service_pauses_open_key`) + versão do serviço | ✅ migration 0101, `work-order-service-pauses.constraints.spec.ts`, `work-order-pause-waits.http.spec.ts` (concorrência) |
| SPA-2 | A pausa do serviço só termina, uma vez, nunca antes de começar, e não é apagada; termina ao retomar, começar, concluir ou cancelar o serviço ou a OS; o motivo e a observação (`note`) não mudam depois de gravados | Banco (gatilho `service_pause_only_ends`, check `ended_at >= paused_at`, check da `note`) + comandos do serviço e da OS | ✅ migrations 0101 e 0125, `work-order-service-pauses.constraints.spec.ts` |
| SPA-3 | Peça pedida para um serviço pausado por peça entra na pausa aberta, na mesma transação do pedido; o tempo de espera vai da pausa (ou do pedido, se veio depois) até a entrega nesta OS | Caso de uso `request-parts` + domínio `waitPeriod` | ✅ `work-order-pause-waits.http.spec.ts`, `pause-waits.spec.ts` |

## Serviço e executores (`SVC`)

| Id | Invariante | Garantia | Situação |
| --- | --- | --- | --- |
| SVC-1 | O status do serviço é derivado dos executores por uma única função, na mesma transação | Domínio | ⬜ 2.4 |
| SVC-2 | Serviço pausado não tem sessão de trabalho aberta | Domínio + verificação | ⬜ 2.4 |
| SVC-3 | Serviço concluído ou cancelado não tem executor com sessão aberta | Domínio + verificação | ⬜ 2.4 |
| SVC-4 | Serviço só inicia ou conclui com a ordem em manutenção | Domínio | ⬜ 2.4 |
| SVC-5 | Um executor tem no máximo uma sessão de trabalho aberta por serviço | Banco (unique parcial) | ⬜ 2.4 |
| SVC-6 | Uma sessão tem `ended_at >= started_at` | Banco (CHECK) | ⬜ 2.4 |
| SVC-7 | Tempo trabalhado = soma das sessões de trabalho; nenhuma pausa conta como trabalho (decidido em 26/09/2026). O tempo parado é registrado por motivo e alimenta o indicador de tempo parado | Modelo | ⬜ 2.4 |
| SVC-8 | Horário informado pelo usuário só entra como ajuste explícito, dentro do limite da organização, com permissão própria e registro de quem ajustou | Domínio | ⬜ 2.4 |
| SVC-9 | Um serviço concluído atribui tempo a cada executor pelas suas próprias sessões | Modelo | ⬜ 2.4 |
| SVC-10 | O custo de mão de obra de uma sessão aplica os adicionais vigentes (hora extra fora do turno, noturno, domingo e feriado) e é congelado ao fechar a sessão | Domínio + teste com números conhecidos | ⬜ 2.4 |
| SVC-11 | Pausa de OS e de sessão usam a mesma lista de motivos; almoço, jantar e intervalo são pausas planejadas e nunca contam como tempo perdido | Banco (FK para `pause_reasons`) | ⬜ 2.4 |
| SVC-12 | Uma pessoa tem no máximo uma sessão de trabalho aberta; iniciar outro serviço pausa o anterior com o motivo `other_service` | Banco (exclusion constraint) + domínio | ⬜ 2.4 |
| SVC-13 | A posição do serviço respeita o que o tipo pede e pertence ao veículo do serviço (eixo real do mesmo veículo, quando cadastrado); a fotografia do lugar não muda; a sessão cobre só posições do próprio serviço | Banco (FK composta, gatilhos) + domínio (`positionsFor`, `placeOnAxles`) | ✅ 2.14, `service-positions.constraints.spec.ts` |
| SVC-14 | Uma posição aparece uma vez por serviço; o serviço só conclui quando todas as posições concluem | Banco (unique `nulls not distinct`) + domínio (`everyPositionDone`) | ✅ 2.14, `service-positions.http.spec.ts` (dois mecânicos nos dois lados, um lado concluído, todos) |

## Estoque e requisições (`STK`)

| Id | Invariante | Garantia | Situação |
| --- | --- | --- | --- |
| STK-1 | O saldo de uma peça é a soma das suas movimentações | Modelo (livro só com insert) | ⬜ 2.5 |
| STK-2 | O saldo nunca fica negativo | Banco (update condicional + CHECK) | ⬜ 2.5 |
| STK-3 | Cada item da requisição é respondido uma vez: aprovar ou recusar duas vezes é impossível; o status da requisição é derivado dos itens ([ADR-022](./adrs/adr-022-responder-peca-a-peca.md)) | Banco (`where status = ...`) | ⬜ 2.6 |
| STK-4 | Em cada item da requisição: solicitada > 0; aprovada ≤ solicitada, salvo com `part_request.approve_above` ([ADR-021](./adrs/adr-021-aprovar-acima-do-pedido.md)); entregue ≤ aprovada; devolvida ≤ entregue | Banco (CHECK) + domínio (aprovada ≤ solicitada) | ✅ 2.6 |
| STK-5 | Uma requisição nasce `pending` | Domínio (sem status no DTO) | ⬜ 2.6 |
| STK-6 | O custo de uma requisição usa o preço congelado no momento da entrega, não o preço atual | Modelo | ⬜ 2.6 |
| STK-7 | Dinheiro e quantidade são `numeric`, nunca ponto flutuante | Banco (tipo) | ⬜ 2.5 |
| STK-8 | Toda movimentação de estoque tem motivo, autor e referência (requisição, ajuste, compra) | Banco (NOT NULL + FK) | ⬜ 2.5 |
| STK-9 | Todo saldo é por depósito; o depósito tem organização dona e local (base), que podem ser de organizações diferentes (consignado) | Modelo | ⬜ 2.5 |
| STK-10 | Consumo de depósito consignado é custo do dono do estoque, não da oficina que aplicou | Modelo | ⬜ 2.6 |
| STK-11 | Transferência entre depósitos é uma saída e uma entrada na mesma transação | Domínio | ⬜ 2.7 |
| STK-12 | Item serializado está em exatamente um lugar por vez (depósito ou posição num ativo) e nunca some: sai só por baixa registrada | Banco + domínio | ⬜ 2.7 |
| STK-13 | Aprovar reserva a quantidade; a reserva nunca passa do saldo, e entregar baixa saldo e reserva juntos | Banco (CHECK + update condicional) | ⬜ 2.6 |
| STK-14 | Toda entrada de compra tem nota fiscal, e a mesma nota do mesmo fornecedor não entra duas vezes | Banco (FK + unique) | ⬜ 2.5 |
| STK-15 | Peça pedida segue o serviço: serviço que sai da OS (cancelado na OS, pelo check-list, na preventiva desfeita ou com o veículo que sai cancelando o pendente) cancela os pedidos que ainda não saíram da prateleira (pendentes ou aprovados, soltando a reserva); OS cancelada faz o mesmo com todos os seus pedidos. Com peça entregue e não devolvida, nem o serviço sai (`SERVICE_HAS_PARTS_IN_USE`) nem a OS cancela (`WORK_ORDER_HAS_PARTS_IN_USE`). Veículo que sai levando o pendente para uma OS nova leva junto os pedidos ainda em pé, cada um para o serviço recriado, com o registro da mudança em `part_request_rebinds` | Domínio (estoque) + teste de integração | ✅ 14/12/2026 |
| STK-16 | O mínimo de cada peça tem histórico (de quanto, para quanto, quando, quem); mudar `parts.minimum_qty` sem a linha do histórico é recusado no commit, e o histórico não muda | Banco (gatilho adiado + imutabilidade) | ✅ migration 0098, `stock-facts.http.spec.ts` |

## Pneus (`TIR`)

Pneus entram no lançamento (decidido em 26/09/2026). Os invariantes do ciclo de vida completo (vidas, recapagem, reserva, inspeção) entram quando a doc de pneus for incorporada.

| Id | Invariante | Garantia | Situação |
| --- | --- | --- | --- |
| TIR-1 | Número de série e número de fogo são únicos por organização | Banco | ⬜ 3.1 |
| TIR-2 | O ciclo de vida muda só pelos eventos do pneu, e cada evento é registrado uma vez | Domínio + idempotência | ⬜ 3.1 |
| TIR-3 | O status e a localização do pneu são um campo cada, sem versão legada paralela | Modelo | ⬜ 3.1 |

## Checklists (`CHK`)

| Id | Invariante | Garantia | Situação |
| --- | --- | --- | --- |
| CHK-1 | Publicar uma mudança no modelo cria versão nova; a execução aponta a versão usada, e os itens de uma versão nunca mudam | Modelo + banco (gatilho, FK da resposta com a versão) | ✅ 3.2.1 e 3.2.2 |
| CHK-2 | Item que exige foto não fecha sem foto vinculada ao resultado | Domínio | ⬜ 3.2.5 (depende dos anexos, 2.8); até lá o item mostra a marca de foto, mas não bloqueia |
| CHK-3 | Checklist só conclui com todos os itens respondidos, em cada veículo a que o item se aplica | Domínio, com a linha travada na conclusão | ✅ 3.2.2 (inclui a observação no não conforme sem serviço; teste de concorrência com resposta apagada no mesmo instante) |
| CHK-4 | Uma falha recebe cada tipo de serviço uma vez por lugar no veículo (eixo, lado, roda, sentido, posição): "Soldar ciclista" do lado esquerdo e do direito são dois serviços; o mesmo lado duas vezes, não. Tipo que não pede lugar entra uma vez. Retirado, pode entrar de novo. Desde a 2.14 vale por posição: o serviço criado pela falha tem uma posição, a do vínculo | Banco (índice único parcial com `nulls not distinct` em `checklist_result_services`) + domínio | ✅ 3.2.3, revisto na 2.14 |
| CHK-5 | Checklist concluído ou cancelado não muda; correção é um checklist novo | Domínio + banco (gatilho em checklists e checklist_results, também para o dono) | ✅ 3.2.2 |
| CHK-6 | Resultado só para veículo que estava no alvo (veículo ou conjunto) quando o checklist começou | Domínio + banco (alvo congelado em checklist_vehicles, FK da resposta) | ✅ 3.2.2 |
| CHK-7 | Só se executa versão publicada de modelo ativo | Domínio | ✅ 3.2.2 |

## Preventiva (`PRV`)

| Id | Invariante | Garantia | Situação |
| --- | --- | --- | --- |
| PRV-1 | Versão publicada do plano não muda; versão nova só sobre a última | Banco (gatilho, unique do número, check `based_on = number - 1`) + domínio (409 com o que mudou) | ✅ 2.15, `plans.constraints.spec.ts`, duas pessoas salvando: uma 409 |
| PRV-2 | Um alvo tem no máximo um plano ativo | Banco (unique parcial) | ✅ 2.15 |
| PRV-3 | Um veículo segue no máximo um plano por vez, histórico sem sobreposição | Banco (exclude) + domínio (`resolvePlan`, precedência conjunto > modelo > tipo) | ✅ 2.15 |
| PRV-4 | Toda preventiva tem ao menos um gatilho e um serviço, gatilhos de tipos distintos | Domínio (`validatePlanVersion`) + banco (unique, check por tipo) | ✅ 2.15 |
| PRV-5 | "Inclui outra" fica na mesma versão e no mesmo papel de veículo, sem ciclo | Domínio | ✅ 2.15 |
| PRV-6 | Um ciclo por (veículo, linha, número) e no máximo um aberto por linha | Banco (unique + unique parcial) + domínio (trava por veículo) | ✅ 2.16, três atualizações ao mesmo tempo criam um ciclo |
| PRV-7 | Uma linha de preventiva está em no máximo um serviço ativo de OS | Banco (unique parcial) + trava das linhas | ✅ 2.19, duas pessoas incluindo o mesmo conjunto: uma 409 com a OS e quem incluiu |
| PRV-8 | O ciclo fecha só pela conclusão real do serviço, com data e km da conclusão; o próximo parte dali | Domínio (único caminho, `completionOf`) + banco (ciclo só fecha) | ✅ 2.16 |
| PRV-9 | Com gatilho de km e sem leitura válida (ou com a última a conferir), a situação é "Sem km" | Banco (check em `preventive_due`) + domínio (`evaluateDue`) | ✅ 2.16 |
| PRV-10 | Adiar tem motivo e quando lembrar; adiar vencida conta como atraso; desfazer é estorno | Banco (check, gatilho de imutabilidade) + domínio | ✅ 2.19 |
| PRV-11 | O tempo marcado num dia da base nunca passa da capacidade | Banco (check) + update condicional | ✅ 2.18, dois planejadores no último horário: um 409 |
| PRV-12 | Um conjunto ou veículo tem no máximo uma visita marcada em aberto | Banco (unique parcial) | ✅ 2.18 |
| PRV-14 | Exceção vale para um veículo e uma preventiva, com motivo; no máximo uma ativa por par | Banco (check, unique parcial) | ✅ 2.15 |
| PRV-15 | Concluir uma preventiva que inclui outra fecha os ciclos das incluídas na mesma transação | Domínio | ✅ 2.16 |
| PRV-16 | Concluir em parte reinicia só as linhas feitas; posição listada não feita mantém a linha vencida | Domínio (`completionOf`) | ✅ 2.16 |

## Indicadores (`KPI`)

| Id | Invariante | Garantia | Situação |
| --- | --- | --- | --- |
| KPI-1 | Todo indicador tem definição escrita (fórmula, unidade, fuso, fonte) e teste com números conhecidos | Processo + teste (frota conhecida em `facts.http.spec.ts`) | 🟡 fatos de Ativos na 4.1.4; definições em [indicadores de decisão](../produto/indicadores-de-decisao.md#definições-do-analytics-ativos) |
| KPI-2 | Indicador nunca mistura dados de organizações | Banco (RLS forçado nas tabelas do analytics) + teste | 🟡 fatos de Ativos na 4.1.4 |
| KPI-3 | Períodos são cortados no fuso da organização | Banco (`organizations.time_zone`, IANA, conferido por `is_valid_time_zone`) + domínio (`OrganizationCalendar`) + teste | 🟡 fuso por organização na migration 0095 (`organization-time-zone.spec.ts`); os cortes dos indicadores entram com 4.1 |
| KPI-4 | Todo fato que um indicador lê sai como evento no outbox na mesma transação do comando que o grava; comando recusado não publica nada | Domínio (evento gravado pelo comando) + banco (`stock_movement.recorded` por gatilho) + teste por evento | ✅ 4.1.2: veículo, OS, serviço, sessão, parada e movimentação de estoque; 4.2.2: cobrança na OS (`work_order.charge_recorded`) e montagem de pneu (`serialized_item.installed`, por gatilho) |
| KPI-5 | Um dia de veículo recalculado pelo caminho incremental (eventos + drain) é igual ao mesmo dia reconstruído do zero; reaplicar um evento não muda nada | Domínio (o dia é sempre recalculado inteiro, nunca por incremento) + teste (`facts.http.spec.ts`: incremental = rebuild, evento reaplicado) | ✅ 4.1.4 |
| KPI-6 | O custo de um dia de veículo é a soma dos seus valores por OS, serviço e categoria: peças = `cost_parts`, mão de obra = `cost_labor`, pneus + serviço de fora + socorro = `cost_other`; o mês por corte e o valor de cada OS no mês somam os mesmos valores; cada valor tem uma classe só (planejado ou não planejado, com o tipo), decidida por uma função só | Domínio (`classifyCost`, um valor por OS, serviço e categoria no dia) + banco (check classe × tipo, FK para o dia) + teste (`value-assurance.http.spec.ts`, `cost-facts.http.spec.ts`) | ✅ 4.2.3 |

## Metas e atenção (`GOAL`, `ATT`)

| Id | Invariante | Garantia | Situação |
| --- | --- | --- | --- |
| GOAL-1 | Meta, contrato e política têm vigência sem sobreposição por dono; mudar fecha um período e abre outro, com autor; nada é apagado | Banco (`daterange`, ou `tstzrange` nas configurações, + `exclude using gist`, só insert e fechamento) + teste | ✅ 4.1.5 ([ADR-026](./adrs/adr-026-metas-contratos-e-politicas-com-vigencia.md)), `goals.constraints.spec.ts`; o orçamento do ano (`cost_budgets`, 4.2.4) e a origem do custo da transportadora também |
| GOAL-2 | Editar uma meta exige a versão lida; duas pessoas ao mesmo tempo: uma recebe 409 | Banco (update condicional por `version`) + teste de concorrência | ✅ 4.1.5, `goals.http.spec.ts` |
| ATT-1 | Item de atenção segue `new` → `in_progress` → sai; volta como `returned`; só sai depois de 3 dias seguidos com a condição resolvida | Domínio (ciclo) + banco (check de estado, único por assunto, escrita condicional por `version`) + teste (`attention.spec.ts`, `attention.http.spec.ts`, `attention.constraints.spec.ts`) | ✅ 4.1.12 |
| ATT-2 | O efeito de uma ação nunca é reescrito: cada medição é uma linha nova; veredito e estado combinam ("Ainda é cedo" nunca é final, resultado sempre é, dia em que sumiu só em "Voltou antes da ação"); uma resposta por ação | Banco (checks, único por `seq` e por ação, gatilho só insert, RLS forçado) + domínio (`effect.ts`) + teste (`effect.spec.ts`, `attention-effects.http.spec.ts`, `attention.constraints.spec.ts`) | ✅ 4.1.15 |

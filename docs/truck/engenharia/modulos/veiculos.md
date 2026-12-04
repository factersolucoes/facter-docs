---
title: "Veículos"
sidebar_position: 4
tags: [engenharia, ativos, veiculos]
---

# Veículos

Contexto `assets`, funcionalidades `vehicles`, `vehicle-bases`, `meters`, `trailer-sets`. Esquema em [schema-v2/ativos](../schema-v2/ativos.md).

## Base de casa (decidida em 30/11/2026)

- **O que é:** a base a que o veículo pertence. Opcional; sem ela, o veículo está "Sem base".
- **Como muda:** `POST /vehicles/:id/base` (`vehicle.manage`, `Idempotency-Key`), com a base ou `null`. Fecha o período atual e abre o novo na mesma transação, com quem e quando (AST-21). Mudar para a mesma base não grava nada. Evento `vehicle.base_changed`, que recalcula a agenda do veículo.
- **Consultas:** `GET /vehicles/:id/base` (atual e histórico) e `GET /vehicles/without-base` (filtro "Sem base", com cursor).
- **Preenchimento inicial:** a base da última OS de cada veículo ativo; quando a portaria (2.20) existir, a última entrada também conta.
- **OS em outra base:** usa a base da OS naquela passagem e não muda a base de casa.
- **Agenda:** o cartão usa a base da OS aberta; sem OS, a base de casa; sem as duas, só aparece sem filtro de base.
- **Tela:** o campo no cadastro do veículo e o filtro "Sem base" chegam com as telas (hooks em `features/vehicles/vehicle-base-api.ts`).

## Detalhe do veículo (1.15, feito em 04/12/2026)

- **Tela:** `/vehicles/:id` com o topo comum a todas as abas (placa, situação do cadastro, "No pátio", tipo, frota, modelo, base e conjunto; Editar e Abrir OS) e as abas Resumo, OS, Conjunto e engates, Eixos e pneus, Leituras de km, Preventiva, Custos e Histórico, cada uma na sua rota (`/vehicles/:id/work-orders`, `set`, `axles`, `km`, `preventive`, `costs`, `history`). Web em `features/vehicle-detail` (layout com `Outlet`, regras puras em `vehicle-situation.ts` com teste). A lista de veículos leva ao Resumo pela placa.
- **Situação agora:** `GET /vehicles/:id/situation` (contexto `maintenance`, funcionalidade `stoppages`, `work_order.view`): a parada aberta do veículo com a OS aberta, o box, o km de entrada e as mudanças de estado da OS; quando roda, a última parada encerrada com a OS dela; horas paradas nos últimos 90 dias; OS abertas, total e as 3 mais novas. A parada conta de quando o veículo parou (WO-10). Teste de integração, de permissão, de isolamento e de plano (só a lista de OS do veículo ordena em memória, e só as linhas dele).
- **OS do veículo:** `GET /work-orders?vehicleId=` (OS com uma frente do veículo), com cursor; teste de plano.
- **Números de 90 dias:** disponibilidade = 1 − horas paradas ÷ horas da janela (90 dias, ou desde o cadastro se for mais novo). Custo por km fica como "Ainda sem custo" até a OS ter custo (fase 4) e só aparece com `cost.view`. A comparação com a frota não foi feita: a pergunta "contra quê" do mockup segue aberta.
- **Registrar km (04/12/2026):** um diálogo só (`RecordKmDialog`, `ActionDialog` sm; no celular vira folha de baixo com o `NumericKeypad`) em quatro portas: "O que vem" > Leitura de km, o bloco Km atual sem km ("Registrar leitura"), a aba Leituras de km e o bloco Km da aba Preventiva. Usa o comando da 2.12 (`POST /vehicles/:id/meter-readings`), sem segundo caminho de escrita. `GET /vehicles/:id/meter` passou a trazer `expectation` (`expected`, `reviewAbove`, de `expectationAt`, a mesma regra de `classifyReading`): a tela avisa antes de enviar quando o número passa da linha ("Salto de 18.000 km em 1 dia") ou fica abaixo do último, e o botão vira "Registrar mesmo assim"; a API grava e segura para conferir (nunca recusa, regra da 2.12). Erro de valor vai no campo (`METER_VALUE_INVALID`); conexão e o resto no aviso do diálogo, com o número digitado mantido. Depois de gravar, atualiza situação, preventiva e km, e de novo 3 s depois (o vencimento muda no worker, pelo evento). Carreta e dolly sem hodômetro não têm o botão (sem `record` em `availableActions`) e a tela diz que somam o km do cavalo. Desfazer não existe para leitura manual: só a correção (`meter.correct`).
- **Leituras de km:** paginada por cursor com todos os estados; carreta ou dolly sem hodômetro lista os trechos pelo engate (`GET /vehicles/:id/trailer-km`, também por cursor). "A conferir" só na leitura ainda sem decisão.
- **Blocos sem dado:** Eixos e pneus, Custos e Histórico são estados vazios (o Histórico segue vazio: a linha única de paradas, OS, engates e km precisa de uma leitura nova que junte módulos) que dizem o que falta; a previsão de liberação ("previsto seg 14:00") não existe na OS, então a etapa "Liberar" aparece sem hora; "Desengatar" e a falha repetida (F4) não estão na tela.

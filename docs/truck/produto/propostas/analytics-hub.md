---
title: Analytics Hub do Truck
sidebar_label: Analytics Hub
---

# Analytics Hub: o gestor decide com o dado da frota inteira, e confia nele

> As decisões de como mostrar dados (navegação, onde agir, número grande, comparações, cores de bom e ruim, gráficos, decisões e efeito, relatórios) viraram padrão para todos os produtos em [Análise e dados na tela](../../../padroes/analise.md).

Em discussão desde 13/12/2026. Substitui a organização em 6 pilares de [julho](./analytics-pillars.mdx) (feita sobre o v1) e absorve a [gramática das telas](./analytics-pillars-telas.mdx). Base: os [13 indicadores de decisão](../indicadores-de-decisao.md), o [socorro no hub](./socorro-inteligencia.md), uma pesquisa sobre o analytics de 20 concorrentes (Fleetio, Samsara, Geotab, Motive, Decisiv, Trimble TMT, Fullbay, Uptake, Element, Sofit, Cobli, Prolog, Ticket Log, Sascar e outros) e as definições de indicador de manutenção da SMRP e do TMC/ATA. As fontes estão no fim.

## O mercado em uma frase

Todos entregam painel de custo, lembrete de preventiva, alertas, relatórios prontos e, desde 2025, um assistente de IA. As queixas também são as mesmas: **relatório rígido e dado em que ninguém confia** (G2 e Capterra da Fleetio e da Samsara; a Decisiv admite que o código da falha falta em 80% a 95% dos registros). No Brasil, cada assunto é um produto (pneu na Prolog, cartão na Ticket Log, telemetria na Cobli e na Sascar, manutenção na Sofit), e cruzar exige BI montado à mão. Não existe benchmark de manutenção de frota pesada no Brasil.

## Para quem, primeiro: a Suzano, que coordena o ecossistema

**Decidido em 13/12/2026.** O primeiro usuário do hub é a Suzano: o embarcador que coordena os outros. Ela tem frota própria, uma oficina própria em outro CNPJ (mesmo grupo econômico, acesso completo), transportadoras parceiras com frota própria, oficinas terceiras (ex.: Vale das Carretas) e socorro. O hub é a torre de comando dela: tudo o que é dela, por completo, e o que cada parceiro compartilha, no nível que concedeu ([ADR-011](../../engenharia/adrs/adr-011-ecossistema-e-compartilhamento.md)). Os hubs próprios da oficina terceira, do socorro e da transportadora isolada ficam para depois.

### O que isso muda em todas as telas

- **De quem é o número.** Todo pilar tem o filtro de escopo: **Própria · Parceiros · Tudo**, e por organização. A Suzano compara a própria operação com a dos parceiros na mesma tela.
- **Até onde o parceiro mostra.** Cada número diz em quantos parceiros ele se baseia ("baseado em 7 de 9 transportadoras"). Quem não concede o nível que o número precisa aparece como total, sem placa, e a tela diz o que falta conceder.
- **Custo do ponto de vista certo.** Para a Suzano, o custo do parceiro é o **valor cobrado** (quando compartilhado); o da oficina do grupo é o custo interno completo.
- **Parceiros é a visão da carteira,** não uma página no fim: cada transportadora, oficina e prestador com disponibilidade contratada, panes, preventiva em dia, retrabalho e custo, lado a lado e contra a média.
- **Bases são as unidades florestais** (Três Lagoas, Ribas do Rio Pardo, Água Clara…); o gerente de uma unidade vê a unidade dele (escopo B), e a tela inicial muda por papel.

### O que entra por causa da Suzano

| O quê | Por quê |
| --- | --- |
| **Custo de manutenção por km, sempre com esse nome** | O custo total por km da controladoria tem combustível, motorista e depreciação; o hub mostra a parte da manutenção, e diz isso |
| **Custo por tonelada e por viagem** | É como a Suzano mede a operação. Toneladas e viagens vêm do SAP (importação); sem elas, a tela mostra por km |
| **Horas de motor no florestal** | Na estrada da fazenda o horímetro diz mais que o km |
| **Safra e chuva** | O mesmo mês do ano passado compara melhor que o mês anterior; período de chuva nas estradas internas aparece marcado |
| **Conformidade e segurança dos parceiros** | Preventiva em dia, itens de segurança do checklist, AET do rodotrem, aferição do tacógrafo, inspeção de segurança veicular: o que expõe a Suzano a acidente ou multa dentro da operação dela. Página em Ativos e coluna em Parceiros |
| **Bate com o SAP** | A controladoria só aceita o hub se ele fecha com o SAP por centro de custo; uma conciliação visível mostra a diferença e o motivo |
| **Os dados saem para o BI** | A Suzano tem BI próprio: exportação contínua ou API de dados, no nível de acesso de quem pede |
| **Medir se a decisão funcionou** | Marcar no gráfico "trocamos de recapadora" ou "mudamos a preventiva do rodotrem" e ver o efeito depois |
| **Planejar o próximo ano** | Orçamento anual a partir do histórico, da idade da carteira e do plano de renovação |
| **Alerta no WhatsApp** | Onde o gestor está; e-mail para o resumo |
| **Começar do zero** | No primeiro dia não há histórico: importar o do v1 onde existir, e a tela mostra "aprendendo" com quanto falta para cada número valer |

### Depois

Hub da oficina terceira (faturamento por cliente, margem, horas vendidas contra trabalhadas), hub do socorro terceirizado, hub da transportadora isolada, "meu painel" com números fixados de qualquer pilar, telemetria alimentando o risco de falha, e em qual plano comercial cada pilar entra.

## Quem decide e o que precisa

Gestores de operações do porte de JSL, Vamos, Suzano e Tegma. *(Síntese de mercado e do que o Truck já ouviu; validar nas entrevistas.)*

| Quem | Decide | Precisa saber | Hoje faz como |
| --- | --- | --- | --- |
| **Diretor de operações ou de frota** | Orçamento, renovação da frota, terceirizar ou não, contrato com embarcador | Custo por km contra o planejado, disponibilidade contra o contrato, quando trocar o veículo | Planilha da controladoria no fim do mês |
| **Gerente de manutenção** | Onde pôr gente, peça e preventiva | O que vai quebrar, onde a oficina perde tempo, o que se repete | Reunião de segunda com números de cada base |
| **Coordenador de oficina** | A fila de hoje e da semana | O que entra, o que está travado e por quê, se a equipe dá conta | Quadro e WhatsApp |
| **Controladoria** | Fechar o mês, explicar o desvio | Custo por centro, por veículo, por contrato; o que está fora do padrão | Exporta de três sistemas e cruza |
| **Compras e almoxarifado** | O que comprar, de quem, quanto ter | Giro, falta que parou veículo, preço subindo, dinheiro parado | Relatório do ERP |
| **Gestor de contrato do embarcador** | Cobrar, renovar ou trocar a transportadora | Disponibilidade, panes e prazo de cada transportadora | Pede relatório à transportadora |

## O que eles nem sabem que precisam

O que o gestor pede é o painel de custo. O que muda a operação são as perguntas que ele não faz porque nenhum sistema responde. Cada uma sai de fatos que o Truck já grava ou vai gravar.

| # | O que descobre | Por que ninguém mostra | De onde sai no Truck |
| --- | --- | --- | --- |
| 1 | **Dinheiro deixado na garantia:** peça trocada de novo ainda na garantia, sem acionamento | O sistema de manutenção não guarda a garantia da peça, e o da compra não sabe da troca | Item com série e `warranty_until`, serviço no mesmo componente |
| 2 | **Quanto custa esperar:** horas de veículo parado aguardando peça, aprovação ou box, em reais | Mede-se o tempo da OS, nunca o motivo da espera em dinheiro | Motivo de cada pausa × valor da hora parada |
| 3 | **A peça que vale ter em estoque:** a falta que mais parou veículo, e em quantos dias o estoque de segurança se paga | Estoque e oficina não conversam | Pausa "aguardando peça" ligada ao item do pedido |
| 4 | **A hora certa de trocar o veículo:** quando o custo por km do veículo passa o de um novo | Exige custo por veículo ao longo da vida, que ninguém tem limpo | Custo por veículo e km por leitura |
| 5 | **Pane evitável em reais:** a quebra que a preventiva, o checklist ou o pneu avisaram antes | Checklist, preventiva e socorro ficam em sistemas diferentes | [Socorro no hub](./socorro-inteligencia.md) |
| 6 | **O checklist que ninguém tratou:** item reprovado que virou quebra, e quanto tempo do apontamento ao reparo | Nenhum concorrente fecha esse ciclo | Resultado do checklist ligado ao serviço |
| 7 | **Carga da oficina nas próximas 4 semanas** contra a capacidade dos turnos | A preventiva é lembrete, não planejamento | Preventivas que vencem, falhas recorrentes, turnos |
| 8 | **Dinheiro parado no estoque:** peça sem giro há 180 dias, por base | O ERP mostra saldo, não decisão | Movimentações |
| 9 | **A mesma peça mais cara em outra base ou fornecedor,** e o preço subindo acima da inflação | Compra descentralizada | Entradas de nota com preço |
| 10 | **Oficina terceira cobrando além do padrão:** horas cobradas contra o tempo das outras oficinas no mesmo serviço | Não há base de comparação | Serviços com valor cobrado e tempo por tipo |
| 11 | **Pneu sucateado que podia recapar,** e o desgaste irregular que denuncia alinhamento | Pneu fica num sistema à parte | Ciclo de vida e eventos de cada pneu |
| 12 | **Disponibilidade contra o contrato:** o risco de multa antes de o embarcador cobrar | Contrato não está no sistema | Meta de disponibilidade por contrato ou embarcador |
| 13 | **O mês fecha acima do orçamento?** Projeção no dia 10, não descoberta no dia 30 | Custo só é olhado depois | Ritmo do mês e metas |
| 14 | **Em quais números dá para confiar:** quanto do dado está completo, por base e por pessoa | Nenhum concorrente mostra a qualidade do dado | Campos de cada OS, leitura de km, motivo de pausa |
| 15 | **Como estou contra empresas parecidas** (mesma composição, operação e região) | No Brasil não existe; lá fora é PDF anual ou consultoria | Ecossistema, anônimo e com consentimento |

## Tudo se liga: o nosso maior trunfo

O que os concorrentes vendem em produtos separados, o Truck grava ligado, com chave e data. Mapeamos as 97 tabelas do v2, mais as 22 que vivem só em SQL (preventiva, portaria, agenda): **três nós carregam quase tudo, o veículo, o serviço da OS e quem fez**, e deles se chega a qualquer outro assunto. O socorro entra como mais uma fonte ligada aos mesmos nós.

```mermaid
flowchart LR
  subgraph Ativos
    V[Veículo] --- CJ[Conjunto e engate]
    V --- KM[Leituras de km]
    V --- BS[Base ao longo do tempo]
    V --- TR[Transportadora ao longo do tempo]
    V --- PT[Portaria]
    V --- PA[Parada]
  end
  subgraph Socorro
    CH[Chamado] --- KT[Kit levado e devolvido]
    CH --- PR[Prestador]
  end
  subgraph Oficina
    OS[OS] --- SV[Serviço]
    SV --- CO[Componente e posição na roda]
    SV --- SE[Sessões e pausas]
    SV --- RT[Retrabalho]
  end
  subgraph Pessoas
    SE --- PE[Pessoa]
    PE --- CA[Cargo e custo por hora na data]
    PE --- TU[Equipe, escala e turno]
  end
  subgraph Estoque
    SV --- PD[Pedido de peça]
    PD --- MV[Movimentação com custo congelado]
    MV --- NF[Nota e fornecedor]
    PN[Pneu, vida, recapagem e garantia] --- CO
  end
  subgraph Prevenção
    PL[Plano e ciclo] --- SV
    VI[Visita e capacidade do dia] --- OS
  end
  subgraph Checklist
    RE[Item reprovado] --- SV
  end
  CH --- PA
  PA --- OS
  CH --- OS
  V --- OS
  KT --- MV
```

### O caminho que cada resposta percorre

| Pergunta | Caminho no dado |
| --- | --- |
| Quanto custou a quebra de verdade | Chamado → parada → OS → sessões (custo da hora na data) + peças (custo congelado) + kit perdido + horas paradas |
| O checklist avisou antes? | Item reprovado → serviço gerado (ou não) → mesmo componente → chamado de socorro dias depois |
| A preventiva estava em dia na hora da pane? | Chamado → veículo → plano do veículo → ciclo em aberto e vencido → componente coberto |
| Quanto custa esperar peça | Pausa "aguardando peça" → pedido de peça → aprovado e entregue → custo da hora parada |
| Qual fornecedor encarece a frota | Nota → movimentação de entrada → mesma peça → saídas para serviços → veículos e transportadoras |
| Quanto custa a carreta por km | Serviços da carreta ÷ km de cada engate (a carreta não tem hodômetro; o km vem do cavalo, por engate) |
| A oficina cumpre o tempo do plano | Minutos estimados no plano → sessões reais no serviço da preventiva → custo da diferença |
| A base que agenda e não recebe | Visitas planejadas → chegou, faltou ou remarcou → capacidade do dia ocupada |
| O conserto do socorrista durou? | Chamado resolvido no local → componente → nova pane ou serviço no mesmo componente em 7 dias |
| Quem mais recebe o veículo de outra base | Base do veículo na data → base onde a OS foi feita |

### As fichas: tudo o que se liga a uma coisa, numa tela

O drill-down chega aos registros; as fichas mostram tudo o que se liga a uma coisa. São o lugar onde a ligação vira decisão:

| Ficha | O que reúne |
| --- | --- |
| **Veículo** | Custo por km na vida e no ano, por pneu, peça, mão de obra e socorro; panes e as evitáveis; preventiva; checklists; transportadoras e bases por onde passou; hora de trocar |
| **Componente** | Em quais veículos e modelos falha, km entre falhas, peças e fornecedores envolvidos, retrabalho, quanto do socorro vem dele, se tem plano que o cubra |
| **Peça** | Consumo por modelo e serviço, preço por fornecedor ao longo do tempo, faltas que pararam veículo, kits em que aparece, giro e dinheiro parado |
| **Pneu** | Vidas, recapagens e quem recapou, km por vida, posição por posição, garantia, motivo do sucateamento |
| **Fornecedor e parceiro** | Preço contra os outros, prazo, recapagem recusada, retrabalho, socorro na previsão, faturas contestadas |
| **Base** | Tudo acima recortado pela base, contra as outras bases |

Pessoa não tem ficha pública: o tempo de cada um aparece só para a gestão, com a permissão `productivity.view_individual`, e nunca em ranking.

### O que já responde hoje e o que falta pouco

**O banco já responde (29 perguntas):** custo por OS, por veículo e por transportadora no mês, custo por km do cavalo e da carreta, tempo produtivo e pausado por pessoa e turno, retrabalho por serviço e componente, checklist que virou serviço, itens que mais falham por modelo, parada por veículo, espera de peça contra o prazo do pedido, funil de aprovação de peça, consumo por modelo, kit contra o consumo real, preço por fornecedor, preventiva em dia, minutos do plano contra o real, visitas cumpridas por base, ocupação da oficina, tempo da portaria à OS, veículos de fora por base, qualidade da leitura de km, uso dos conjuntos por cavalo, recapagem por recapadora, garantia de pneu vencendo, OS de acompanhamento, intervalo desde o último serviço contra o plano, e base de origem contra a base que fez.

**Falta uma peça pequena para responder (o que destrava):**

| Peça que falta | Destrava |
| --- | --- |
| Movimento de pneu ligado à OS e ao km de entrada | Custo de pneu por OS e por veículo, km por vida do pneu |
| Sulco medido em cada inspeção | Curva de desgaste por marca, posição e eixo |
| Quem liberou a parada, e o motivo | Responsabilidade pelo tempo parado |
| Hora de fim da OS e do serviço | Tempo na oficina sem varrer as transições |
| Histórico do cargo da pessoa | Custo da hora certo quando alguém muda de cargo |
| Ligação entre quem usa o app e a pessoa da folha | Quem abriu e aprovou, cruzado com quem executou |
| Custo de serviço externo (fornecedor, nota, valor) | Custo da oficina terceira e do serviço de fora |
| Total e linhas da nota | Conferência de nota contra o pedido |
| Foto diária do vencimento da preventiva | Tendência da preventiva vencida ao longo do tempo |
| Saída da portaria | Tempo de pátio |

### Para a engenharia

- **O hub lê o SQL, não as relações do Prisma.** O Prisma declara quase nenhuma relação, e 22 tabelas existem só em SQL; as chaves compostas `(id, org_id)` estão todas nas migrations.
- **Faltam eventos:** estoque, pedidos de peça, checklists, status da OS, paradas e pessoas não publicam evento no outbox. As tabelas de agregação do hub precisam desses eventos (regra do repositório: indicador vem de agregação por evento).
- **Unidades:** a quantidade da movimentação está na unidade do estoque, e o pedido pode estar por consumo, roda ou eixo. Normalizar antes de somar.
- **Depósito consignado:** `host_org_id` diferente de `org_id`; o custo é de quem é dono do estoque (ADR-011).
- **Texto livre onde devia ser escolha:** motivo do sucateamento, detalhe do evento do pneu, problema relatado e diagnóstico da OS. Virar lista onde o indicador depende disso.

## Os pilares

**Estrutura revista em 13/12/2026.** A versão com capa e 8 pilares está guardada ([mockup](/telas/truck/analytics-hub-8-pilares), marca `mockup-analytics-hub-8-pilares` no git). A nova segue o menu do v1: cada pilar é uma seção que abre e mostra as próprias páginas; a primeira é sempre o **resumo do pilar**, e as outras aprofundam. Não há capa: um ponto ao lado do pilar mostra que há algo fora da meta, e o hub abre no último pilar usado.

| Pilar | Pergunta | Páginas |
| --- | --- | --- |
| **Ativos** | Cada ativo rende o que custa, e até quando? | Carteira de ativos (resumo) · Disponibilidade · Confiabilidade · Ciclo de vida · Marcas e modelos · Uso e dimensionamento · Conjuntos · Pneus · Itens rastreados · Criticidade |
| **Custo** | Onde está o dinheiro e o mês fecha no orçamento? | Resumo · Por ativo, base e transportadora · Composição · Custo da espera · Garantia perdida · Serviços externos |
| **Oficina** | A oficina dá conta, no tempo e com qualidade? | Resumo · Onde o tempo se perde · Carga das próximas 4 semanas · Equipe e turnos · Retrabalho |
| **Prevenção** | Minha estratégia de manutenção evita a quebra? | Resumo · Preventiva em dia · Panes evitáveis · Checklist que virou quebra · Risco de falha · Planos que faltam |
| **Peças e estoque** | A peça certa está no lugar certo, pelo preço certo? | Resumo · Falta que parou veículo · Peça que vale ter · Giro e dinheiro parado · Preço por fornecedor · Kits e consumo |
| **Parceiros** | Quem trabalha comigo entrega o combinado? | Resumo · Transportadoras · Oficinas terceiras · Prestadores de socorro · Recapadoras · Comparação com o ecossistema |

Fora dos pilares, para todos: **Fichas** (ativo, componente, peça, pneu, parceiro), **Qualidade do dado** e **Metas e alertas**.

### Ativos: o pilar central

"Ativo" é patrimônio com vida: comprado, operado, mantido, desvalorizado, trocado ou vendido (a lente da gestão de ativos, ISO 55000). Ativo é tudo o que o Truck rastreia com identidade e vida: cavalos, carretas, dollies, os conjuntos montados, os pneus (número de fogo, vidas, recapagens) e os itens com série (baterias, componentes com garantia). Por isso o pneu mora aqui, e o pilar de materiais vira Peças e estoque.

| Página | Responde | O que o gestor nem sabe que precisa |
| --- | --- | --- |
| **Carteira de ativos** | Quantos, de que tipo, idade, disponibilidade, custo por km | Quanto da carteira já passou do ponto de troca |
| **Disponibilidade** | Parados agora e por quê, contra o contrato | O risco de multa do embarcador antes da cobrança |
| **Confiabilidade** | Km entre falhas por modelo e sistema, panes, socorro | Qual sistema quebra mais cedo em cada modelo |
| **Ciclo de vida** | Custo por km ao longo da idade de cada ativo | Reparar, reformar ou substituir, por ativo, com o custo de cada caminho |
| **Marcas e modelos** | Comparação na mesma idade e no mesmo km | Qual modelo comprar, com o dado da própria operação |
| **Uso e dimensionamento** | Km por dia, ociosos, sobrecarregados | O tamanho certo da reserva; patrimônio parado sem rodar |
| **Conjuntos** | O rodotrem como unidade, os engates | A carreta que encarece o conjunto; carreta sem cavalo |
| **Pneus** | Vidas, recapagem, custo por km, posição | Carcaça perdida; desgaste que denuncia alinhamento |
| **Itens rastreados** | Baterias e componentes com série | Troca dentro da garantia sem acionamento |
| **Criticidade** | Quais ativos mais doem quando param (contrato, rota, sem reserva) | Onde a preventiva deve ser mais rígida |

**O resumo dos Ativos responde se a frota está pronta, usada, confiável, em dia e bem montada.** O número grande é a disponibilidade (pronta). A linha de números menores traz utilização, confiabilidade (km entre falhas) e idade média. Documentos (AET, tacógrafo) e conjuntos só aparecem quando pedem decisão, como exceção ("4 AETs vencem em 15 dias"), e, quando estão bem, na linha "Dentro da meta: conjuntos, pneus e documentos" (decidido em 15/12/2026).

**Utilização da frota** é dias rodando sobre dias disponíveis ("78%", contra o mesmo período de 2025 em p.p.). **Ocioso** é o ativo disponível e sem rodar há mais de 7 dias ("17 ativos ociosos há mais de 7 dias"). Km por ativo sai do resumo e fica na página de Utilização, por unidade e por tipo. **Depende do movimento diário de cada ativo**, pela telemetria ou pelas viagens do SAP. A leitura manual de km na OS não basta, porque não diz em que dias o ativo rodou.

**Idade e renovação** mostra a média de paradas corretivas por ativo, por faixa de idade, com um seletor de tipo: os tipos do seletor vêm da frota da empresa, com a idade de renovação de cada um em Metas e alertas.

**Faltam dois cadastros:** valor e data de compra de cada veículo (para valor contábil, residual e o custo de substituir) e a criticidade de cada ativo (contrato ou rota).

## As definições

Cada indicador tem definição escrita, teste com números conhecidos e corte no fuso da empresa ([regras KPI-1 a KPI-3](../indicadores-de-decisao.md)). As novas:

| Termo | Definição |
| --- | --- |
| **Km entre falhas** (MTBF) | Km rodados ÷ falhas corretivas no período, por veículo, modelo, sistema ou componente. Padrão SMRP adaptado a frota; comparável ao "km entre socorros" do TMC |
| **Tempo de reparo** (MTTR) | Da entrada na oficina à liberação, dividido em espera (fila, peça, aprovação, externo) e mão na obra (sessões) |
| **Preventiva em dia** | Preventivas feitas dentro da tolerância ÷ preventivas que venceram no período |
| **Manutenção planejada** | Horas de preventiva e inspeção ÷ horas totais de manutenção (referência SMRP: 85% ou mais) |
| **Tempo de mão na obra** | Horas em sessão de trabalho ÷ horas disponíveis do turno, sem intervalos |
| **Custo da espera** | Horas de veículo parado por motivo de pausa × valor da hora parada do tipo de veículo |
| **Garantia perdida** | Item com série trocado de novo enquanto `warranty_until` ainda valia, sem acionamento registrado, pelo valor do item |
| **Hora de trocar** | Mês em que o custo por km de manutenção do veículo, em média móvel de 6 meses, passa o custo por km de um veículo novo (parcela mais manutenção esperada), configurado pela empresa |
| **Projeção do mês** | Custo até hoje + ritmo diário dos últimos 30 dias × dias que faltam, contra o orçamento |
| **Peça que vale ter** | Item cuja falta somou mais custo de espera no período do que o custo de manter o estoque de segurança dele |
| **Benchmark do ecossistema** | Mediana das empresas do mesmo grupo (composição, operação, região), com pelo menos 5 empresas; nunca o número de outra empresa |
| **Selo de confiança** | Percentual dos registros que entram no número com todos os campos que ele precisa (ex.: "baseado em 92% das OS com km válido") |

**Direção de cada indicador.** A direção boa mora na definição do indicador, num lugar só. A tela pergunta ao indicador e não decide a cor sozinha ([Análise e dados na tela, seção 6](../../../padroes/analise.md)).

| Direção | Indicadores |
| --- | --- |
| Quanto menor, melhor | Custo por km, custo da espera, panes, retrabalho, garantia perdida, tempo na oficina |
| Quanto maior, melhor | Disponibilidade, preventiva em dia, checklist tratado, km entre falhas, fecha com o SAP |
| Dentro da faixa | Estoque (pouco falta, muito é dinheiro parado), carga da oficina (abaixo de 70% fica ociosa, acima de 100% atrasa) |

**O gráfico segue a pergunta** e o título diz a conclusão, com cor fixa só para as categorias de custo ([seção 7](../../../padroes/analise.md)).

## A experiência

Vale para todas as telas do hub. O [socorro no hub](./socorro-inteligencia.md#a-experiência) aplica o mesmo molde.

### A gramática de toda tela

1. **Veredito** (5 s): até 4 números, cada um com a meta, a variação contra o período anterior e o selo de confiança.
2. **O que mudou** (10 s): até 3 avisos com prova, que abrem os registros. Só mudança acima do limite e com dados suficientes.
3. **História central** (30 s): um gráfico dominante que explica o veredito.
4. **Diagnóstico** (2 min): o porquê, em 2 colunas.
5. **Ação** (quando precisar): a tabela com o que fazer, ordenada pelo que mais pesa.

### Do número ao registro

Todo número abre **a composição**, cada parte abre **a lista de registros** que a somam (com os filtros herdados), e cada registro abre **o detalhe** (a OS, o chamado, o pneu, a peça). O trilho no topo mostra o caminho; voltar devolve a tela como estava; os filtros vivem no endereço; a lista soma exatamente o número de onde veio. Entre pilares, o mesmo recorte abre com "Ver em Custo", "Ver em Prevenção".

### A tela se explica

- **Guia da tela** no "?" (padrão do ecossistema): tour de 3 a 5 passos e glossário; aviso na primeira visita, uma vez só.
- **"i" em cada indicador** com a definição em linguagem do pátio e a decisão que ele apoia.
- **"Por que este número?"** com a conta feita com os valores reais.
- **Poucos dados não viram percentual:** "3 de 4", com o aviso de que é pouco para concluir.
- **O vazio ensina:** o que falta configurar (hora parada, orçamento, metas) e o atalho até lá.

### Metas, alertas e rotina

- Metas da empresa por indicador, como banda no gráfico e barra no veredito.
- **Contrato de cada parceiro, configurado em Metas e alertas:** transportadora, oficina, recapadora e socorro, cada um com os próprios compromissos: disponibilidade mínima quando se aplica, prazo de reparo, retrabalho e multa ou desconto (Rota Verde 94%, Trans Ribas 92%, Vale das Carretas 93%). "Abaixo do contrato" sempre compara o parceiro com o contrato dele. No gráfico por parceiro, cada linha tem a marca do próprio contrato.
- **Disponibilidade da oficina é a disponibilidade dos ativos do contrato de manutenção dela:** conta toda parada desses ativos, seja qual for a causa. A explicação ao lado mostra quanto das horas paradas foi dentro das OS da oficina ("das 3.160 horas paradas, 2.280 foram em OS da Oficina Ribas").
- **O Truck grava desde o primeiro dia qual oficina responde pela manutenção de cada ativo e desde quando,** como histórico, sem sobrescrever. Sem isso a disponibilidade por oficina não se reconstrói depois.
- **A meta da frota é outra coisa:** o alvo interno da Suzano (93%) para a frota inteira, com o rótulo "Meta da frota 93%" e só onde aparece o total da frota.
- **Alertas por desvio, além de vencimento:** custo por km do veículo acima do p75 do grupo, CPK de uma marca de pneu piorando, projeção do mês passando o orçamento. Cada alerta com limite e destinatário configuráveis.
- E-mail de segunda e relatório do mês em PDF para a diretoria e para o embarcador, no nível concedido.

### Técnicas de análise

Decididas em 13/12/2026. O nome técnico nunca aparece na tela; a pergunta que a técnica responde, sim.

| Técnica | Responde | Onde |
| --- | --- | --- |
| **Ponte** (cascata) | Por que o número foi de A para B, parte por parte | Resumo de Custo; cada parte abre o drill-down |
| **Preço contra volume** | A variação veio de comprar mais ou de pagar mais caro | Custo e Peças e estoque |
| **Árvore de decomposição** | Onde está a causa, abrindo sozinha o ramo que mais pesa | A partir de qualquer número de custo ou de pane |
| **Antecede e confirma** | O que avisa antes (preventiva em dia, checklist tratado) e o resultado depois (panes, custo) | Resumo de cada pilar, separados |
| **Limite de controle** | O que é variação normal e o que saiu do padrão | Gráficos no tempo; o "o que mudou" só dispara fora da faixa |
| **Curva de sobrevivência** | Quanto de um grupo ainda roda depois de X km | Ativos: pneus e componentes |
| **Coorte** | Grupos que começaram juntos, comparados na mesma idade | Ativos: ciclo de vida, marcas e modelos |
| **Pareto** | Os poucos que explicam a maior parte | Onde a concentração decide (custo por ativo, motivos de espera) |
| **Ano anterior e sazonalidade** | O mesmo período do ano passado; safra e chuva marcadas | Opção de período em todo gráfico no tempo |
| **Previsão com faixa** | O provável, em intervalo | Projeção do mês |
| **Filtro cruzado** | Clicar num gráfico filtra a página inteira | Todas as páginas, com o filtro aparecendo como chip removível |
| **Seleção no tempo** | Arrastar sobre um período para olhar só ele | Gráficos no tempo |
| **Quadrante** | Dois indicadores cruzados, os piores num canto | Ativos: custo por km contra disponibilidade |
| **Múltiplos pequenos** | O mesmo gráfico por grupo, na mesma escala | Parceiros: disponibilidade por transportadora |
| **Distribuição** | A espalhada, não só a média | Tempos (chegada do socorro, tempo na oficina) |

### Comparar, simular e perguntar

- Comparar com o período anterior, com o mesmo período do ano passado e com o ecossistema; duas bases, oficinas, marcas ou transportadoras lado a lado.
- **Simuladores:** trocar o veículo agora ou daqui a 6 meses; terceirizar a oficina ou o socorro; estoque de segurança de uma peça; base nova de socorro no mapa.
- **Perguntar em português** ("quanto gastei com freio nos rodotrens de Três Lagoas?"): a resposta sempre cita os registros de origem e o selo de confiança. Sem registro, sem resposta.

### Aprofundar entre pilares, levando o contexto

Decidido em 13/12/2026. A investigação atravessa pilares, e o contexto vai junto:

- **O fim de cada página de dentro tem "Análises relacionadas":** 3 cartões que continuam a investigação, inclusive em outro pilar, cada um com o motivo ("ligado à alta de pneus").
- **O filtro vai junto:** o destino abre filtrado como a origem, com "Vindo de…" e os chips que podem ser tirados, além de "Ver tudo".
- **O trilho conta o caminho da investigação** ("Custo › Variação do custo › Pneus › Recapadora Três Lagoas"), e cada passo volta exatamente como estava.
- **O filtro que não se aplica no destino aparece como tal,** nunca some calado.
- **O estado mora no endereço:** copiar o link leva os filtros e o caminho; "Vamos agir" nasce com esse contexto.

### Comparações: qual usar em cada número

Decidido em 15/12/2026. Cada comparação responde uma pergunta; a errada engana.

| Comparação | Responde | Padrão para |
| --- | --- | --- |
| Contra a meta | Está bom ou ruim? | Todo indicador com meta (a principal) |
| Mesmo mês do ano passado | Melhorou de verdade? | O que tem época: custo por km, panes, disponibilidade (por km ou por veículo, nunca total) |
| Mês passado | Mudou agora? | O que anda rápido e não tem época: fila, aprovação, peças abaixo do mínimo |
| Faixa normal (12 meses) | Isso é fora do comum? | Números pequenos que oscilam: retrabalho, panes por semana |
| Acumulado no ano | Como está o ano? | Orçamento, diretoria, fechamento |
| Contra os pares | Quem está fora da curva? | Unidades, transportadoras, mesmo modelo e rota |
| Projeção com faixa | Como vai fechar? | Mês em andamento; nos 5 primeiros dias, "ainda é cedo" |

Cuidados: uma comparação principal por número no cartão (as outras no tooltip e na página); mês incompleto compara os mesmos dias; base pequena em número absoluto ("3 panes a mais"), nunca "+150%"; cor pelo bom ou ruim do indicador, não pelo sinal; tendência só com 6 pontos ou mais.

### Relatórios

Decidido em 15/12/2026. Analytics serve para entender e decidir; relatório serve para prestar contas, cobrar e comprovar. Os dois usam o mesmo motor (tabelas de agregação e as mesmas definições), então nunca há dois números diferentes para a mesma coisa.

| Tipo | Onde fica |
| --- | --- |
| **Relatório de gestão** fixo e recorrente: custo do mês por unidade, disponibilidade por transportadora, conciliação com o SAP, medição do parceiro, pacote para a diretoria | **No hub**, item "Relatórios" abaixo dos pilares, ao lado de Metas e alertas |
| **Documento de um registro**: OS impressa, histórico do veículo, extrato de pneus do veículo | Na tela do próprio registro ("Imprimir OS", "Baixar histórico") |
| **Dado cru** para o BI | Exportação, para quem tem permissão |

Em Relatórios: um catálogo de formatos fixos (o que traz, para quem, de quanto em quanto tempo), qualquer página do hub salva como relatório com os filtros dela, envio agendado por e-mail e histórico do que foi enviado (o PDF de cada mês fica guardado como foi). As permissões são as mesmas do hub (`cost.view`, `billing.view`); quem recebe por e-mail vê só o que a permissão dele deixa.

**Perguntar à Suzano e aos parceiros antes de fechar o catálogo:** que relatórios tiram hoje, para quem mandam, com que frequência, em que formato (PDF, Excel, apresentação), e quais números a controladoria exige com assinatura ou trava do mês.

### Decisões e efeito

Marcar uma decisão e medir o efeito depois. Para funcionar no dia a dia, quase nunca depende de lembrar de marcar (decidido em 13/12/2026):

| Momento | Como acontece |
| --- | --- |
| **A decisão é feita no Truck** (plano de preventiva publicado, troca de recapadora ou de prestador, kit do sintoma, limite de aprovação) | Logo depois de salvar: "Acompanhar o efeito nas panes de freio?" Um toque; o que, quando, onde e o número já vêm preenchidos |
| **Na reunião, olhando um problema** | "Vamos agir" em cada linha de "Precisa de atenção" e em cada aviso: a decisão nasce ligada ao problema; uma linha para escrever |
| **Decisão de fora do sistema** (contratar, treinar, mudar rota) | "Marcar decisão" no gráfico: dois campos (o que, desde quando); o resto sugerido |
| **Esqueceram de marcar** | "Vimos mudanças que podem ter efeito", com a data de cada uma, para acompanhar depois |
| **A volta** | No fim do prazo, o resultado chega no WhatsApp e no e-mail de segunda, com o link para o efeito |

O efeito compara antes e depois contra o mesmo período do ano anterior (desconta chuva e safra) e diz: melhorou, sem efeito claro, piorou ou ainda é cedo, com os registros que levam à conclusão.

### Filtros, visões e exportação

- Chips contextuais por pilar, com o "geral" em muted; período padrão de 30 dias no fuso da empresa.
- Visões salvas por pessoa e compartilháveis por link.
- Exportação da tabela de ação sem os campos que a pessoa não pode ver, registrada com autor.

### Confiança no dado

- "Atualizado às 14:32" em cada tela.
- O selo de confiança em cada número, e a página **Qualidade do dado** com o que falta por base e por pessoa, e o atalho para completar.
- Correção nunca apaga: é estorno com autor, e os indicadores se refazem pelo evento.

### Desempenho

- Indicador em menos de 300 ms com cache frio e 100 mil OS (meta do repositório), lista em menos de 200 ms.
- **Tabelas de agregação por evento**, por dia, organização, base, veículo, componente, motivo e parceiro. A tela nunca varre o histórico.
- **Percentis por consulta com plano testado** sobre tabelas de fatos com índice (sem `Seq Scan`, sem `Sort` em memória).
- Mapa agrupado por zoom; listas por cursor até 100; o próximo nível pré-carregado ao passar o mouse.
- Trocar filtro mantém a tela anterior com opacidade reduzida, sem piscar o skeleton. Cache por chave de filtro começando pelo `orgId`.
- O hub carrega só quando é aberto, com orçamento de peso e de tempo de consulta medidos no CI.

### Celular, tablet e acessibilidade

- **Celular:** capa e veredito de cada pilar, avisos e alertas, cada um até a lista de registros. Gráfico grande fica no notebook. Tocar mostra o valor; o segundo toque abre o nível de baixo.
- **Tablet deitado:** veredito e história central lado a lado.
- Cor nunca é o único sinal; algarismos tabulares; contraste conferido nos dois temas; todo gráfico com "Ver como tabela".

### Permissões e ecossistema

- Leitura sensível segue as permissões: sem `cost.view`, não aparece custo; produtividade individual só com `productivity.view_individual` e nunca em ranking.
- O embarcador vê cada transportadora no nível concedido (ADR-011); quem não concede aparece como total, sem placa.
- O benchmark é anônimo, com consentimento, e só aparece com pelo menos 5 empresas no grupo.

### Todos os estados

Carregando (skeleton só na primeira vez), vazio (o que vai aparecer e quando), poucos dados, dado incompleto (o selo e quanto falta), sem permissão (o que falta e quem concede), erro (tentar de novo, sem código técnico).

## O que precisa existir

| Fato ou cadastro | Para | Situação |
| --- | --- | --- |
| Valor da hora parada por tipo de veículo | Custo da espera, custo real das panes | Novo |
| Orçamento por mês e centro | Projeção do mês | Novo (centros de custo estão para depois do lançamento) |
| Metas por indicador | Veredito contra a meta | Novo (`metric_goals`) |
| Contrato ou meta de disponibilidade por embarcador | Disponibilidade contra o contrato | Novo |
| Custo de um veículo novo por tipo | Hora de trocar | Novo |
| Acionamento de garantia | Garantia perdida | Novo; a data de garantia já existe no item com série |
| Grupo do benchmark (composição, operação, região) e consentimento | Benchmark do ecossistema | Novo |
| Tabelas de agregação do hub | Tudo | Novas, por evento |

## Decisões em aberto

1. Os 6 pilares, com Ativos como pilar central, e a estrutura de resumo e páginas por pilar.
2. Quais das 15 descobertas entram no lançamento do hub. Recomendo começar por 2, 5, 6, 7, 14 e 15, que só o Truck consegue e que usam fatos que já gravamos.
3. Benchmark do ecossistema: consentimento por adesão, mínimo de 5 empresas.
4. Perguntar em português entra junto, ou depois dos pilares?
5. O orçamento entra antes dos centros de custo (um orçamento por mês e base)?

## Fontes

- Queixas sobre relatório: [G2 Fleetio](https://www.g2.com/products/Fleetio/reviews), [Capterra Fleetio](https://www.capterra.com/p/120855/Fleetio/reviews/), [G2 Samsara](https://g2.com/products/samsara/reviews_and_filters?page=10).
- Dado incompleto: [Truckinginfo sobre a Decisiv e o VMRS](https://www.truckinginfo.com/articles/actual-cost-data-helps-fleets-benchmark-performance), [CCJ](https://www.ccjdigital.com/business/article/14899624/easy-entry).
- Benchmark lá fora: [Fleetio 2026](https://www.truckinginfo.com/news/fleetio-benchmark-report-aging-vehicles-rising-costs-strain-fleet-maintenance), [Element](https://elementfleet.com/resources/blog/optimizing-your-fleet-the-power-of-fleet-benchmarking), [Geotab](https://www.geotab.com/fleet-management-solutions/fleet-benchmarking), [ATA sobre km entre panes](https://trucking.org/news-insights/study-finds-miles-between-breakdowns-vary-widely-sector).
- Mercado no Brasil: [Sofit e Veltec](https://mundologistica.com.br/noticias/sofit-anuncia-acordo-de-parceria-com-a-veltec), [Prolog](https://prologapp.com/?p=54069), [Cobli API](https://docs.cobli.co/reference/createpart).
- IA conversacional: [Geotab Ace](https://www.geotab.com/products/ace-ai-assistant/).
- Definições de indicadores: [SMRP](https://smrp.org/Resources/SMRP-Library/Best-Practices-Metrics-Guidelines), [Reliamag](https://reliamag.com/topics/guides/maintenance-reliability-kpi-reference), [Fullbay](https://www.fullbay.com/insights/), [VMRS](https://www.fleetmaintenance.com/in-the-bay/diagnostic-and-repair/article/55242699/how-vmrs-works-in-modern-fleet-maintenance).

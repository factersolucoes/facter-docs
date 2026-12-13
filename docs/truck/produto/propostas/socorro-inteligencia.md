---
title: Socorro no Analytics Hub (inteligência)
sidebar_label: Socorro no Analytics Hub
---

# Socorro no Analytics Hub: cada pane vira decisão em todos os pilares

Em discussão desde 13/12/2026. Continua a [descoberta do socorro](./socorro-mecanico.md) e segue o [Analytics Hub com pilares](./analytics-pillars.mdx), a [gramática das telas](./analytics-pillars-telas.mdx) e as regras dos [indicadores de decisão](../indicadores-de-decisao.md) (definição escrita, teste com números conhecidos, fuso da empresa, todo número clica até os chamados, tabela de agregação por evento).

## O que ninguém entrega hoje

Os sistemas de rastreamento contam os alertas; as seguradoras mandam a fatura; os grandes dos EUA medem tempo de chegada e custo por evento. Ninguém liga a pane ao que aconteceu antes dela (a preventiva, o checklist, a última OS) e ao que ela custou de verdade. O Truck tem esses dados no mesmo lugar, então pode responder perguntas que nenhum outro responde:

| Pergunta | Por que só o Truck responde |
| --- | --- |
| **Quanto essa pane custou de verdade?** | Soma o socorro, a OS, as horas paradas e a perda de kit; os outros veem só a fatura |
| **Quantas panes eram evitáveis, e quanto elas custaram?** | Cruza a pane com a preventiva vencida, o item reprovado no checklist e a OS recente no mesmo componente |
| **O socorrista resolveu, ou a pane voltou?** | Liga o chamado à pane seguinte no mesmo componente |
| **Equipe própria ou terceirizada compensa?** | Tem custo e tempo dos dois no mesmo formato |
| **Onde pôr o próximo carro de socorro?** | Tem o local de cada pane e o tempo até chegar |
| **Minha transportadora quebra mais que as outras?** | O ecossistema dá a comparação, no nível que cada uma concede |
| **O kit que mandamos acerta?** | Tem sugerido, levado, usado e devolvido por sintoma |

## As definições

Sem definição escrita, dois relatórios dão dois números. Estas valem para todos os indicadores abaixo.

| Termo | Definição |
| --- | --- |
| **Pane** | Um chamado de socorro não cancelado. O chamado cancelado conta à parte (com o motivo) e não entra em nenhum indicador de pane |
| **Início da parada** | A hora da pane relatada pelo motorista ou pela torre. Sem ela, a hora do chamado. A diferença entre as duas aparece como "tempo até pedir ajuda" |
| **Fim da parada** | Resolvido no local: quando o motorista confirma que voltou a rodar (sem confirmação em 1 hora, vale a hora do "resolvido" do socorrista). Guinchado: a liberação da OS da oficina de destino. Transbordo: a liberação do veículo, e a carga conta à parte |
| **Tempo para despachar** | Do chamado até o despacho de uma equipe que aceitou |
| **Tempo para chegar** | Do chamado até a chegada no local. A chegada é o toque do socorrista com o local dentro de um raio do veículo; fora do raio, fica marcada para conferência |
| **Atraso** | Chegada depois da previsão dada ao motorista. Cada mudança de previsão fica gravada com o motivo, e o atraso mede contra a primeira |
| **Resolvido na 1ª ida** | Fechou sem segunda ida, sem guincho e sem nova pane no mesmo componente em 7 dias |
| **Pane repetida** | Nova pane no mesmo componente do mesmo veículo dentro da janela de falha recorrente (indicador 6: padrão 90 dias ou 20 mil km) |
| **Pane evitável** | Pane em que, no momento dela, havia ao menos um destes sinais: preventiva vencida que cobre o componente; item reprovado no último checklist ligado ao componente e sem OS; OS concluída no mesmo componente em até 30 dias (retrabalho na estrada); pneu abaixo do sulco mínimo. O sinal que valeu fica gravado. O sistema sugere; o gestor pode desmarcar, com motivo |
| **Custo do socorro** | Itens do socorro (saída, km, hora técnica, peças, guincho, pedágio). Para o dono do veículo, o valor cobrado; para o prestador, o custo interno (ADR-011) |
| **Custo real da pane** | Custo do socorro + custo da OS que a pane gerou + horas paradas × valor da hora parada + perdas do kit |
| **Valor da hora parada** | Configurado pela empresa por tipo de veículo (ex.: rodotrem). Sem configuração, o custo real não é mostrado, e a tela diz como configurar. Referência: R$ 3,5 mil a R$ 4 mil por dia (SETCESP) |
| **Panes por 100 mil km** | Panes no período ÷ km rodados no período × 100 mil, pela diferença entre leituras de km |
| **Chamado informado** | Socorro de terceiro sem Truck, com despacho e chegada informados pela torre. Entra nos indicadores com a marca "informado" e pode ser filtrado |

## O socorro em cada pilar

Cada pilar ganha uma camada de socorro na própria tela, seguindo as 4 camadas (veredito, história central, diagnóstico, ação). O socorro também tem a própria página, no pilar Operacional, para quem opera o dia a dia.

### Operacional: como está o socorro agora?

| Indicador | Decisão que apoia | Definição |
| --- | --- | --- |
| Tempo para chegar (mediana e p90) | Cobrar prestador, reforçar turno | Ver definições; por prestador, base e faixa de horário |
| Chegou na previsão | Confiar ou não na previsão dada ao motorista | Chamados sem atraso ÷ chamados com chegada |
| Tempo parado por etapa | Onde o tempo se perde: pedir, despachar, chegar, consertar, guincho | Soma da duração de cada etapa da linha do tempo |
| Abertos agora | O que priorizar | Por etapa e idade |

**História central:** a barra da parada, uma por chamado, dividida nas etapas (pedir ajuda, despachar, chegar, consertar). Mostra de relance onde o tempo vai.

### Ativos: qual veículo quebra na estrada?

| Indicador | Decisão que apoia | Definição |
| --- | --- | --- |
| Panes por 100 mil km | Manter, reformar ou trocar; comparar modelos e idade | Ver definições; por veículo, modelo, ano e transportadora |
| Disponibilidade (indicador 4) | Quantos veículos posso pôr na estrada | Passa a contar a parada desde o início da pane |
| Sistema que mais falha na estrada | Onde está o problema estrutural | Panes por componente, do mais frequente ao menos |
| Mapa de panes | Trecho ruim, talhão com estrada ruim | Cada pane no mapa, agrupadas por trecho |

### Financeiro: quanto o socorro custa de verdade?

| Indicador | Decisão que apoia | Definição |
| --- | --- | --- |
| **Custo real das panes** | O tamanho do problema em reais, para o dono | Ver definições; composição em socorro, OS, horas paradas, perdas |
| Custo por pane | Comparar prestador, base e tipo de pane | Custo do socorro ÷ panes |
| **Própria ou terceirizada** | Contratar equipe e carro ou terceirizar | Custo e tempo para chegar por chamado, lado a lado, com a ocupação da equipe própria |
| Fatura contra aprovado | Negociar contrato, contestar | Diferença entre o cobrado e o aprovado, por prestador; contestações e o valor recuperado |
| Perdas de kit | Controle do almoxarifado | Valor das peças que não voltaram ou voltaram danificadas |

### Pessoas: a equipe própria dá conta?

| Indicador | Decisão que apoia | Definição |
| --- | --- | --- |
| Ocupação da equipe de socorro | Dimensionar equipes e plantões | Horas em chamado ÷ horas de plantão, por equipe (sem ranking individual, regra do indicador 11) |
| Chamados fora do plantão | Criar plantão noturno ou terceirizar a noite | Chamados por faixa de horário contra a cobertura de plantão |

### Qualidade: o socorro resolve?

| Indicador | Decisão que apoia | Definição |
| --- | --- | --- |
| Resolvido na 1ª ida | Treinar, trocar prestador, revisar kit | Ver definições; por prestador e sintoma |
| **Pane voltou** | Qualidade do reparo na estrada | Panes repetidas no componente que o socorro consertou |
| **Acerto da triagem e do kit** | Afinar o kit de cada sintoma | Peças usadas ÷ levadas, segundas idas por peça faltando, sintoma relatado contra componente que falhou. O sistema sugere tirar do kit a peça quase nunca usada e pôr a que mais faltou |
| **Nota do prestador** | Renovar ou trocar contrato | Chegou na previsão, resolveu na 1ª ida, pane voltou, fatura contestada. Quatro números, sem nota inventada |

### Prevenção: estou evitando a pane ou só socorrendo?

| Indicador | Decisão que apoia | Definição |
| --- | --- | --- |
| **Panes evitáveis e quanto custaram** | Onde a preventiva e o checklist falharam | Ver definições; pelo sinal que valeu (preventiva vencida, checklist ignorado, retrabalho, pneu) |
| **Veículos com risco de pane** | O que levar para a oficina antes de quebrar | Veículos com preventiva vencida, item reprovado sem OS ou falha recorrente aberta, ordenados pelo custo real das panes que esses sinais já causaram na frota |
| Plano que falta | Criar ou ajustar plano de preventiva | Componente que mais quebra na estrada sem plano de preventiva que o cubra |

**História central:** a pane evitável em reais por mês, com a parte de cada sinal. É o número que mostra que a preventiva paga a conta.

## No ecossistema

| Quem vê | O quê | Regra |
| --- | --- | --- |
| **Embarcador** | Panes por 100 mil km e disponibilidade por transportadora; parados agora | Só o que cada transportadora concedeu (ADR-011). Quem não concede aparece como total, sem placa e sem nome |
| **Transportadora** | Como está contra a média do ecossistema | Comparação anônima: a média dos outros, nunca o número de outra empresa. Só aparece com pelo menos 5 empresas na conta |
| **Prestador de socorro** | O próprio desempenho por cliente | Os mesmos quatro números da nota do prestador, que o cliente também vê |

## O que vai no e-mail de segunda

Entram no resumo semanal que já existe: panes da semana e custo real, panes evitáveis novas (com o sinal), veículos com risco de pane, e o prestador que mais atrasou. Cada número leva à tela.

## A experiência

Indicador certo numa tela confusa não decide nada. Esta parte vale para o socorro e serve de molde para o hub inteiro.

### Quem abre o hub, com qual pergunta, e onde chega

| Quem | Pergunta | Onde chega | Em 30 segundos sabe |
| --- | --- | --- | --- |
| **Dono ou diretor** | Quanto as panes me custam e quanto disso era evitável? | Capa do hub, pelo e-mail de segunda | Custo real do mês, a parte evitável e a tendência |
| **Gestor de manutenção** | Onde agir esta semana? | Prevenção | Veículos com risco de pane e o sinal de cada um |
| **Coordenador da torre** | O socorro está chegando no tempo? | Operacional | Tempo para chegar contra a meta e a etapa que atrasa |
| **Financeiro** | O que paguei a mais? | Financeiro | Cobrado contra aprovado, por prestador |
| **Embarcador** | Qual transportadora para mais? | Ativos, visão do ecossistema | Panes por 100 mil km por transportadora |
| **Prestador** | Como meus clientes me veem? | A própria nota | Os quatro números, iguais aos que o cliente vê |

### Do número ao chamado: drill-down

Todo número é uma porta. O caminho é sempre o mesmo, em 3 níveis, e nunca termina num beco:

1. **O número** (R$ 48.200 em panes evitáveis) abre **a composição**: as partes que somam o número, cada uma clicável (preventiva vencida R$ 26 mil, retrabalho R$ 12 mil…).
2. **A parte** abre **a lista dos chamados** que a compõem, com os filtros herdados, ordenada pelo que mais pesa.
3. **O chamado** abre **a linha do tempo**, com a OS, o veículo, o prestador e o sinal que o classificou.

Regras:

- **Um trilho no topo** mostra o caminho ("Prevenção › Panes evitáveis › Preventiva vencida › 12 chamados"), e cada passo volta para ele.
- **Voltar devolve a tela como estava:** filtros, rolagem e a parte aberta.
- **Os filtros vivem no endereço:** o link copiado abre a mesma visão para quem tem permissão.
- **Todo gráfico é clicável:** a barra, a fatia, o ponto no mapa e a linha da tabela levam ao nível de baixo.
- **Entre pilares:** a pane evitável no Financeiro tem "Ver na Prevenção", que abre o mesmo recorte.
- **A soma bate:** a lista de chamados soma exatamente o número de onde veio. O teste com números conhecidos cobre isso.

### A tela se explica: guia, definição e "por que este número"

- **Guia da tela** (padrão do ecossistema): o "?" na barra do topo abre o tour de 3 a 5 passos e o glossário "O que é cada coisa". Na primeira visita, um aviso pequeno uma vez só. Quem já viu recebe só o ponto de "o que mudou".
- **Cada indicador tem um "i"** que abre a definição desta página em linguagem do pátio, sem fórmula, e a decisão que ele apoia.
- **"Por que este número?"** mostra a conta com os valores reais: "R$ 48.200 = socorro R$ 12.100 + OS R$ 8.900 + 26 h paradas × R$ 1.000 + perdas R$ 1.200".
- **Poucos dados não viram percentual:** com menos de 5 chamados, a tela mostra "3 de 4" e avisa que é pouco para concluir.
- **O vazio ensina:** sem a hora parada configurada, o custo real não aparece, e a tela diz o que falta e leva à configuração.

### O que mudou: avisos com prova

No topo de cada tela, até 3 avisos sobre o que mudou de verdade em relação ao período anterior: "Panes evitáveis subiram R$ 8 mil, puxadas por preventiva vencida em 4 rodotrens". Cada aviso abre os chamados que o provam. A regra é escrita e testada: só aparece mudança acima de um limite e com dados suficientes, para não virar ruído. O aviso não repete o número que o veredito já mostra.

### Metas, alertas e rotina

- **Metas da empresa** em cada indicador (tempo para chegar, resolvido na 1ª ida, panes por 100 mil km), desenhadas como banda no gráfico e como barra contra a meta no veredito.
- **Alertas que chegam sem abrir o hub:** chamado sem despacho além do limite, atraso, peça de kit fora há mais de 2 dias, pane repetida, pane evitável nova. Cada um com limite configurável e para quem vai.
- **E-mail de segunda** (já existente) com a parte do socorro, e **relatório do mês em PDF** para a diretoria e para o embarcador, no nível concedido.

### Comparar e simular

- **Comparar:** com o período anterior e com o mesmo período do ano passado; dois prestadores, duas bases ou duas transportadoras lado a lado.
- **Simular o carro de socorro:** no mapa de panes, a pessoa põe uma base nova, e a tela mostra quanto o tempo para chegar teria caído com as panes do período.
- **Simular própria ou terceirizada:** quantos chamados por mês fazem uma equipe própria se pagar, com o custo real dos dois lados.

### Filtros e visões salvas

- Chips contextuais do hub: período, base, transportadora, prestador, sintoma, tipo de veículo e "incluir informados". O "geral" de cada chip fica em muted.
- Período padrão: últimos 30 dias, no fuso da empresa.
- **Visões salvas** por pessoa ("Rodotrens da base Três Lagoas"), que podem ser compartilhadas por link.

### Exportar e compartilhar

- A tabela de ação exporta em planilha, sem os campos que a pessoa não pode ver: sem `cost.view`, não sai custo.
- Toda exportação fica registrada, com quem e quando.

### Confiança no dado

- **Atualizado às 14:32** no canto de cada tela.
- **Qualidade do dado:** quantos chamados estão sem km, sem a hora da pane, informados pela torre ou com chegada fora do raio. Um número com dado incompleto leva a marca e diz quanto falta.
- **Correção não apaga:** corrigir um chamado é um estorno com autor, e os indicadores se refazem pelo evento.

### Desempenho

As metas do repositório valem aqui: indicador em menos de 300 ms com cache frio, com 100 mil OS.

- **Tabelas de agregação por evento:** por dia, organização, base, prestador, sintoma e veículo. A tela nunca varre o histórico.
- **Mediana e p90 sem varrer:** a duração de cada etapa fica gravada por chamado numa tabela de fatos com índice, e o percentil sai por consulta com plano testado (sem `Seq Scan` e sem `Sort` em memória).
- **Mapa leve:** as panes chegam agrupadas por região conforme o zoom, nunca milhares de pontos.
- **Lista do drill-down por cursor**, até 100 por página, e o próximo nível pré-carregado quando o mouse passa sobre o número.
- **Trocar filtro mantém a tela anterior** com opacidade reduzida até chegar o novo dado, sem piscar o skeleton.
- **Cache por chave de filtro**, começando pelo `orgId`.
- **Cada tela tem orçamento medido no CI:** tempo da consulta (teste de plano) e peso do pacote do hub, que só carrega quando é aberto.

### Celular e tablet

- **No celular, o veredito e os avisos:** os números grandes e o que mudou, cada um levando à lista de chamados. Gráfico grande fica para o notebook.
- **Sem hover:** tocar no gráfico mostra o valor, e o toque seguinte abre o nível de baixo.
- **Tablet deitado:** veredito e história central lado a lado.

### Acessível e legível

- A cor nunca é o único sinal: status sempre com ícone e texto.
- Algarismos tabulares, contraste conferido no tema claro e no escuro.
- Todo gráfico tem "Ver como tabela", que também atende leitor de tela e teclado.

### Todos os estados

Carregando (skeleton só na primeira vez), vazio (o que vai aparecer aqui e quando), poucos dados, sem permissão (o que falta e quem concede), erro (tentar de novo, sem código técnico) e dado incompleto (a marca e quanto falta).

## Fatos que precisam existir para isso

Tudo isto já está nos fatos da [descoberta](./socorro-mecanico.md#os-fatos-que-precisam-ser-gravados-desde-o-primeiro-dia), mais estes:

| Fato | Para quê |
| --- | --- |
| Confirmação do motorista de que voltou a rodar | Fim da parada |
| Local de cada toque do socorrista | Chegada confirmada pelo raio |
| Cada mudança de previsão, com o motivo | Atraso medido contra a primeira |
| Sinal de pane evitável no momento da pane (congelado) | A classificação não muda depois |
| Valor da hora parada por tipo de veículo | Custo real |
| Plantões das equipes de socorro | Ocupação e cobertura |

## Decisões em aberto

1. **Valor da hora parada:** a empresa configura por tipo de veículo (recomendado), ou um valor só?
2. **Pane evitável:** os quatro sinais bastam? O gestor desmarcar com motivo está certo?
3. **Comparação anônima no ecossistema:** entra no lançamento? Mínimo de 5 empresas?
4. **Motorista:** não mostrar panes por motorista (risco de virar culpa e de boicote ao registro), ou mostrar só para a gestão?
5. **Página do socorro no pilar Operacional,** com o socorro também espalhado nos outros pilares?
6. **Simuladores** (base nova no mapa, própria ou terceirizada) entram junto?
7. **A experiência vira padrão do hub inteiro?** Se sim, o drill-down em 3 níveis, o "por que este número", os avisos com prova e a confiança no dado ganham uma linha em `padroes/interface.md`.

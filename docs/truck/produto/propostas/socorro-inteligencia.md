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

---
title: "Indicadores de decisão"
sidebar_position: 1
tags: [indicadores, kpi, decisao, analytics, lancamento, v2]
---

# Indicadores de decisão

O lançamento traz 13 indicadores, escolhidos pelas decisões que donos e chefias tomam: quanto custa, qual veículo compensa, onde a oficina perde tempo, o que volta e o que se repete. Todos saem de fatos que a v2 grava desde o primeiro dia. Definidos em 26/09/2026, organizados pelos pilares do [Analytics Hub](./propostas/analytics-pillars.mdx).

**Regras que valem para todos** (invariantes KPI-1 a KPI-3):

- Cada indicador tem esta definição escrita e um teste com números conhecidos.
- Períodos são cortados no fuso da empresa (padrão `America/Sao_Paulo`).
- Todo número é clicável até as ordens de serviço que o compõem.
- Calculados a partir de tabelas de agregação atualizadas por evento, nunca varrendo o histórico na requisição.
- Filtros comuns: período, frota, veículo, transportadora.
- **Ponto de vista do custo** ([ADR-011](../engenharia/adrs/adr-011-ecossistema-e-compartilhamento.md)): para o dono do ativo, o custo de uma OS feita por oficina terceira é o **valor cobrado**; para a oficina, é o **custo interno**. Peças de depósito consignado são custo do dono do estoque. Os indicadores 1, 2 e 3 respeitam o ponto de vista de quem consulta.

## Lançamento

| # | Pilar | Indicador | Decisão que apoia | Definição | Unidade | E-mail semanal |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | Financeiro | Custo de manutenção por veículo e por frota | Onde está o dinheiro | Peças (preço congelado na entrega) + mão de obra (horas das sessões × custo/hora do cargo) + serviços externos + parcela do rateio, no período | R$ | Sim |
| 2 | Financeiro | Custo por km (CPK) | Qual veículo compensa manter, vender ou substituir | Custo do período ÷ km rodado no período (diferença entre leituras) | R$/km | — |
| 3 | Financeiro | Composição do custo | Onde cortar | Participação de peças, mão de obra, externo e rateio no custo total | % | — |
| 4 | Ativos | Disponibilidade da frota | Quantos veículos posso pôr na estrada; se preciso de reserva | Tempo operando ÷ tempo total. **Parado = de quando o veículo parou (quebra na estrada, acidente, checklist reprovado) até a liberação**: guincho, espera e fila incluídos. Sem parada registrada, conta da abertura da OS | % | Sim |
| 5 | Ativos | Veículos que mais pararam | Onde agir primeiro | Ranking de horas paradas no período | h | Sim |
| 6 | Ativos | Falhas recorrentes | Problema estrutural, não pontual | Mesmo componente no mesmo ativo repetido dentro da janela. **Janela configurável por empresa; padrão 90 dias ou 20 mil km, o que vier primeiro** | ocorrências | Sim (novas na semana) |
| 7 | Operacional | Tempo na oficina por motivo | Onde a oficina perde tempo: peça, box, gente, externo | Soma da duração de cada estado e motivo de pausa (fila, em manutenção, aguardando peça, serviço externo, outras pausas) | h e % | Sim |
| 8 | Operacional | Fila e ordens abertas agora | O que priorizar hoje | Contagem por status e idade | ordens | — |
| 9 | Operacional | Lead time da OS | Prazo que posso prometer à operação | Entrada na fila → saída; mediana e p90. **Previsão × realizado:** quanto a liberação atrasou em relação à previsão dada, e quantas vezes a previsão mudou | h | — |
| 10 | Qualidade | Taxa de retrabalho | Treinamento, troca de fornecedor | Serviços marcados como retorno ÷ serviços concluídos, por tipo de serviço, mecânico e fornecedor. **Retorno é marcado pelo usuário, com sugestão do sistema** | % | Sim |
| 11 | Pessoas | Horas trabalhadas × disponíveis | Dimensionar equipe e turnos | Horas das sessões ÷ horas disponíveis do turno (trechos de trabalho, **sem almoço, jantar e intervalos**, zero em feriado), por mecânico e equipe. Hora extra aparece à parte. **Individual visível só para gestão; sem ranking na oficina** | % | — |
| 12 | Prevenção | Corretiva × preventiva | Estou só apagando incêndio? | Proporção de OS por tipo | % | — |
| 13 | Qualidade | Não conformidades de checklist | Pontos fracos recorrentes da frota | Itens não conformes ÷ itens inspecionados, por item e ativo | % | — |

## Depois do lançamento

| Indicador | Por que depois |
| --- | --- |
| Custo por tipo de serviço e componente | Precisa de alguns meses de componente registrado para dizer algo |
| MTBF por modelo/marca | Precisa de histórico de corretivas com km |
| Ocupação de boxes | Depende de turnos e boxes calibrados no piloto |
| Produtividade por mecânico (serviços, tempo médio por tipo) | Captura consolidada primeiro; exposição sensível |
| Orçado × realizado | Depende de centros de custo |
| Preventiva vencendo, conformidade | Depende do motor de preventiva |

## Fatos que a v2 grava

Entrada direta para o schema v2. Nenhum indicador acima existe sem estes fatos, e fato não gravado não se recupera.

| Fato | Indicadores | Como é capturado sem atrito |
| --- | --- | --- |
| Transições da OS com timestamp do servidor e autor | 4, 5, 7, 8, 9 | Automático |
| Motivo de cada pausa (aguardando peça, serviço externo, fim de turno, almoço, intervalo…) | 7 | Um toque ao pausar; no intervalo do turno, a pausa pode ser automática |
| Quando e por que o veículo parou | 4 | Relato do motorista, do socorro ou do checklist, antes de existir OS |
| Previsão de liberação da OS | 9 | Campo ao receber o veículo; cada mudança pede o motivo com um toque |
| Km (e horas, quando houver) do ativo em cada entrada na oficina | 2, 6 | Ao abrir a OS, pré-preenchido com a última leitura; confirmação com um toque |
| Tipo da OS (corretiva, preventiva, inspeção…) | 12 | Ao abrir a OS; padrão pelo tipo de manutenção |
| Componente de cada serviço | 6 (e custo por componente depois) | Pré-sugerido pelo tipo de serviço |
| Vínculo de retorno: serviço que voltou → serviço original | 10 | Ao criar o serviço, o sistema sugere o retorno provável no mesmo componente; confirmação com um toque |
| Sessões de trabalho por executor | 1, 11 | Automático ao iniciar, pausar e concluir |
| Custo/hora por cargo | 1 | Cadastro do cargo ([ADR-009](../engenharia/adrs/adr-009-labor-cost.md)) |
| Consumo de peça com preço congelado e data de consumo | 1, 3 | Automático na entrega da requisição |
| Serviços externos com valor e fornecedor | 1, 3, 10 | Ao registrar o serviço externo |
| Rateio mensal por veículo | 1, 3 | Automático (fechamento do período) |
| Turnos de cada mecânico, com intervalos e feriados | 11 | Cadastro de turnos |
| Itens de checklist com conformidade | 13 | Na execução do checklist |

## Definições do Analytics Ativos

Escritas em 15/12/2026 para o pilar Ativos ([ADR-025](../engenharia/adrs/adr-025-modelo-de-leitura-do-analytics.md), [ADR-026](../engenharia/adrs/adr-026-metas-contratos-e-politicas-com-vigencia.md)). Valem para todas: **ativo é uma placa**; o dia é o da organização (`organizations.time_zone`, KPI-3) e todo instante é contado no minuto; a fonte é a tabela `asset_day_facts` (e `asset_day_failures`, `asset_current_state`), recalculada por inteiro a cada fato ([schema do analytics](../engenharia/schema-v2/analytics.md)). Número de um período = soma dos dias do período.

| Indicador | Fórmula | Unidade | Corte no tempo | Fonte |
| --- | --- | --- | --- | --- |
| **Disponibilidade** | Regra padrão (sem as paradas planejadas): (minutos na frota − parado não planejado − preventiva planejada) ÷ (minutos na frota − preventiva planejada). Regra "todas as paradas", escolhida em Metas e alertas: (minutos na frota − parado total) ÷ minutos na frota. Parado não planejado = corretiva + esperando peça + na estrada | % (variação em p.p.) | Minuto a minuto, cortado na meia-noite local; o dia de hoje vai até o cálculo | `planned_min`, `downtime_*_min` |
| **Parado** | Da parada registrada (quebra, acidente, checklist, chegada) até a liberação física; sem parada, da abertura da OS até a frente fechar ou a OS terminar. Uma OS e uma parada que se sobrepõem contam uma vez. Num conjunto, cada placa conta enquanto estava no conjunto e até sair da OS | minutos, horas | Idem | `vehicle_stoppages`, OS, frentes |
| **Baldes do parado** | Cada minuto cai em um só balde, nesta ordem: **esperando peça** (OS pausada por `waiting_part`), **preventiva planejada**, **na estrada** (parada por quebra, acidente ou pneu antes de a OS abrir), **corretiva** (o resto) | minutos | Idem | `downtime_waiting_part_min`, `downtime_preventive_min`, `downtime_roadside_min`, `downtime_corrective_min` |
| **Parada planejada** | A parada tem OS preventiva e nenhuma corretiva, não houve quebra (chegada agendada ou sem motivo) e uma visita de preventiva para a placa ou o conjunto foi criada **antes** de a parada começar, para até 7 dias de distância. Preventiva aberta quando o veículo chegou quebrado é corretiva | — | Dia em que a parada começou | `preventive_visits` |
| **Falha** | 1 por (placa, OS corretiva, sistema), no dia em que a parada começou. Sistema = raiz da árvore de componentes; serviço sem componente numa OS que já tem um sistema é parte daquela falha, não outra; a OS só conta uma falha "sem componente" quando nenhum serviço dela tem sistema. OS corretiva = corretiva, emergência ou preventiva de parada não planejada; serviço cancelado não conta. Quebra na estrada é contada à parte (`roadside_breakdowns`), uma por parada | falhas | Dia de início da parada | `asset_day_failures` |
| **Km entre falhas** | Km do período ÷ falhas do período (sem falha: "sem falha no período", nunca infinito) | km | Período | `km`, `failures` |
| **Km por ativo** | Leituras efetivas do odômetro ou hubodômetro (corrigida substitui a errada); o km entre duas leituras é dividido pelo tempo entre elas. Sem medidor, km do engate (trechos não estornados). `km_estimated` quando o dia recebeu parte de um intervalo maior que ele. Sem leitura que cubra o dia: sem km (nulo), nunca zero | km | Dia local | `km`, `km_estimated` |
| **Idade** | Ano de referência − `manufacture_year`; sem ano de fabricação, "sem ano" à parte | anos | Retrato no fim do período | `manufacture_year` |
| **Parados agora** | Onde cada placa está no momento do cálculo: na estrada (quebra sem OS), esperando OS (parada sem OS), na oficina, esperando peça, preventiva planejada, pronto para retirar (OS terminada, sem liberação), operando, fora da frota. "Desde" = quando a parada começou | placas | Agora (atualizado a cada 15 min e a cada fato) | `asset_current_state` |
| **Reserva** | Placa marcada como reserva no dia (cadastro com histórico); sai do denominador da disponibilidade quando a regra for definida com a reserva | placas | Dia | `reserve` (nulo até o cadastro) |
| **Ocioso** | Placa na frota, operando, que não rodou (`moved = false`) por N dias seguidos (N em Metas e alertas). Dia sem km conhecido não conta como parado nem como rodado | placas, dias | Dias seguidos até ontem | `moved`, `planned_min` |
| **Tipo de ativo** | Cavalo, caminhão, dolly e reboque pelo tipo do veículo; semirreboque leva o tipo do conjunto em que estava (rodotrem, bitrem…), solto fica "carreta". Os tipos de conjunto vêm do cadastro | — | Retrato do dia | `asset_type` |

## Resumo semanal por e-mail

Toda segunda-feira, para donos e chefias: custo da semana (1), disponibilidade (4), veículos que mais pararam (5), falhas recorrentes novas (6), tempo perdido por motivo (7) e retrabalho (10). Cada número leva à tela correspondente no sistema.

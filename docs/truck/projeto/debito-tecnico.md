# Débito técnico

Pontos conscientes que ficaram para depois — cada um com o que falta e **quando/quem** destrava. Não é bug: é escopo adiado de propósito, registrado para não se perder.

## Detalhe da OS — painéis "Em breve"

A página do [Detalhe da OS](/telas/truck/os-detalhe) (opção A) foi implementada na **fatia 1** com o que já tem dado real — topo da OS, hero da parada (estado, duração, etapas das transições), régua de números (serviços), painel de **serviços** (anexar/remover) e o histórico. Os demais painéis aparecem na mesma estrutura marcados **"Em breve"** e precisam ser ligados quando a condição existir. **Validar quando os conjuntos subirem** e conforme as fatias avançam:

| Painel "Em breve" | O que falta | Destrava com |
| --- | --- | --- |
| Conjunto (hero, direita) + serviço por unidade | Tabelas `trailer_sets`/`couplings`/`trailer_set_slots` e o alvo da OS por conjunto/implemento/posição | **Conjuntos** (fatia do marido; dep. 1.11). A OS já tem o gancho `trailer_set_id` |
| Previsão e tempo parado (hero, direita) | Previsão de liberação + quebra do tempo parado por motivo | Sessões de trabalho (fatia 2) + a previsão (a decidir) |
| Números: Horas, Custo | Horas trabalhadas e custo de mão de obra | Sessões (fatia 2) |
| Números: Peças · painel Peças · parte do Custo | Requisição/consumo com preço congelado | Estoque na OS (fatias 2.5/2.6) |
| Serviços externos | Serviço de oficina terceira (fornecedor, NF, valor) | Fatia de peças/externos |
| Custo (coluna lateral) | Mão de obra + peças + externos, congelado; leitura sensível (`cost.view`) | Sessões + peças |
| Observações e fotos | Anexos e notas (storage de objetos) | Fatia 2.8 (anexos/PDF) |
| Linhas de serviço: executor, sessões, tempo, retrabalho, seleção em lote | Quem trabalha, iniciar/pausar, horas, barra de ações em lote | Sessões (fatia 2) |

## Detalhe da OS — ações de estado

Na fatia 1 as ações de estado (iniciar/pausar/concluir/cancelar) estão num diálogo acionado por **"Ações"** no topo, em vez dos botões diretos do mockup (Pausar OS / Liberar na barra). Rever quando as sessões entrarem (a liberação depende dos serviços concluídos).

## OS por conjunto — o que a primeira entrega deixou de fora (08/11/2026)

A OS por conjunto (uma frente por veículo, [análise](../produto/propostas/os-por-conjunto.md), [mockup](/telas/truck/os-conjunto)) entrou com abertura pelo conjunto, frentes na lista e no detalhe, adicionar veículo, concluir frente e saída com OS nova ligada. Falta:

| O que | Por quê importa | Onde |
| --- | --- | --- |
| Versão da frente na resposta do detalhe | A web manda `version: 0` (frente aberta nunca muda); expor a versão evita o atalho | `WorkOrderDetailFrontResponse` |
| Número da OS no 409 de veículo em outra OS | A tela mostra "Em outra OS" em vez de "Na OS 1031" | `WORK_ORDER_VEHICLE_IN_OPEN_ORDER` |
| Ações disponíveis por frente | A tela decide pelas permissões e pelo estado; a regra devia vir da API | detalhe da OS |
| Tempo parado e custo por frente | O cartão da frente mostra só a mão de obra somada na tela | agregação por frente |
| Aviso de conjunto desfeito e de veículo que saiu do conjunto com a OS aberta | O detalhe não avisa | porta de assets + detalhe |
| Eixo e lado no serviço, transferir frente entre OS, km no engate e telemetria | Fora desta entrega, de propósito | próximas fatias |

## Inspeções — o que a lista em cartões deixou de fora (09/11/2026)

A lista de inspeções foi refeita em cartões ([mockup](/telas/truck/checklists-lista), direção B): anel de progresso, placas, conjunto, o que falta, não conformes, OS com a situação, tempo parado, busca e os filtros "Com não conforme" e "Sem OS". Falta:

| O que | Por quê importa | Destrava com |
| --- | --- | --- |
| Linha "X viraram serviço · Y sem decisão" no cartão concluído | Mostra quanto da inspeção já virou trabalho na OS e quanto ainda espera decisão | 3.2.3 (não conformidade vira serviço) |
| Filtro "Todos os modelos" | Recortar a lista por modelo, como no mockup | Filtro por modelo na API (`templateId`) com índice |
| Contagem nas abas "Em andamento" e "Concluídos" | O mockup mostra os totais; contar a cada busca varre a tabela | Contadores por evento (tabela de agregação) |
| Anel com a parte não conforme no `ProgressDonut` do DS | O anel de dois tons está desenhado na tela | Variante no `facter-design-system` |

## Preventiva — capacidade da oficina (02/12/2026)

Decisão da dona do produto: por ora a capacidade do dia de cada base vem dos turnos da empresa e dos boxes ativos da base, e fica fixa na primeira marcação daquele dia (`shop_day_capacity`).

| O que | Por quê importa | Destrava com |
| --- | --- | --- |
| Turno por base | Bases com horários diferentes mostram horas livres erradas | Turno ganhar base (pessoas/turnos) e a conta usar o turno da base |
| Capacidade de dia já marcado não acompanha mudança de turno, box ou feriado | Fechar um box ou dar folga não tira horas de dias já marcados | Ajuste manual da capacidade do dia e recálculo quando turno ou box mudar |
| Horas marcadas contam só visitas, não o tempo de OS abertas | Dia com muitas OS de corretiva parece livre | Somar a previsão das OS abertas da base no dia |


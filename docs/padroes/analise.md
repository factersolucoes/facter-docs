---
title: Análise e dados na tela
sidebar_position: 5
tags: [padroes, analytics, graficos, indicadores, relatorios]
---

# Análise e dados na tela

Como mostrar número, gráfico, comparação e relatório em **qualquer** produto Facter. Nasceu no Analytics Hub do Truck (dezembro de 2026, mockup em `/telas/truck/analytics-hub`, proposta em `truck/produto/propostas/analytics-hub.md`) e vale para todo painel, resumo ou indicador.

Antes de desenhar uma tela com dados: **leia esta página e repita o padrão.** Decidiu algo novo que serve para mais de uma tela? **Acrescente aqui, no mesmo PR.**

---

## 1. Navegação: guiar, não listar relatórios

- **O menu mostra só as áreas** (no Hub, os 6 pilares), nunca uma lista de páginas. Cada área abre no **resumo**.
- **O resumo conta e guia:** o resultado, onde agir, um gráfico que conta a história e **Para entender melhor**, com no máximo 5 cartões.
- **Resposta primeiro.** Cada cartão traz em cima o nome curto e fixo da página, em cinza ("Variação do custo"), e embaixo a conclusão de hoje, em destaque ("Pneus e peças explicam 83% da alta de dezembro"). Também traz uma **prévia do tipo de gráfico de dentro**, diferente em cada cartão.
- **A pergunta por extenso** ("por que o custo subiu?") mora na busca e no guia de primeira vez. Título e trilho usam o nome curto.
- **Fichas** (ativo, peça, parceiro) não ficam no menu. Abrem pelo drill-down, por um clique ou pela busca.

## 2. Aprofundar sem se perder

- **O drill-down abre sozinho o ramo que mais pesa.** Painel vazio pedindo "escolha uma parte" é só um estado, nunca o padrão.
- **Toda página de dentro termina em "Análises relacionadas":** 3 cartões que continuam a investigação, inclusive em outra área, cada um com o motivo ("ligado à alta de pneus").
- **O contexto vai junto ao cruzar de área:**
  - o destino abre filtrado igual à origem, com "Vindo de…" e os chips removíveis;
  - o trilho conta o **caminho da investigação**, e cada passo volta exatamente como estava;
  - filtro que não se aplica no destino aparece como tal ("transportadora não se aplica aqui"), nunca some calado.
- **O estado mora no endereço:** o link copiado abre a mesma análise, com os filtros e o caminho.
- **A opção geral** ("Tudo", "Todas as unidades") não vira chip removível. Só o filtro de verdade vira chip, em tom suave.

## 3. Onde agir

- **Uma lista só, no máximo 5 itens,** ordenada pelo que mais pesa. Cada linha tem uma grade de 3 colunas alinhadas à margem do cartão:
  - o valor;
  - o problema numa frase, com um detalhe em cinza;
  - **uma** ação visível à direita.
- **Toda a coluna de valor na mesma unidade e natureza** (reais por mês, por exemplo), com selo "estimado" quando for o caso. Nunca misturar custo acumulado, desvio da média e diferença contábil como se fossem comparáveis. O que não é custo (diferença com o SAP) sai da lista.
- **A mesma história não aparece duas vezes** na mesma tela, nem em formatos diferentes.
- **A lista tem memória:** cada item mostra o estado (novo, em ação com a decisão ligada, voltou) e "desde quando". O que está dentro da meta vira uma linha só, no fim.
- **"Vamos agir"** aparece ao passar o mouse e fica sempre visível no toque. Abre já ligado ao problema, com uma linha só para escrever.
- **Pouco dado vira um selo** ("poucos dados", com tooltip) ao lado do valor, sem tomar o lugar do detalhe útil.
- **Num cartão de problema, a frase vem primeiro:**
  - o título diz o que acontece, com a palavra que carrega o sentido na frente ("Falta lona de freio em Água Clara");
  - a linha seguinte diz quanto custa e por quê, com o valor em negrito dentro da frase ("Rodotrens parados esperando a peça custaram **R$ 156 mil** este mês");
  - uma linha em cinza diz o que resolve ("8 jogos em estoque resolvem e se pagam em 9 dias");
  - embaixo, há quanto tempo e a ação com o verbo específico ("Ajustar o mínimo"). "Vamos agir" fica como ícone secundário, para marcar a decisão.
  - Um número abre sozinho só quando o rótulo já diz o que ele é, como no cartão de indicador.
- **Cartão de exceção:** fundo neutro quando é novo, âmbar suave quando voltou, sem borda. O chip do ícone leva o tom do julgamento (perigo quando já custa acima da meta). Nunca o tom do insight.

## 4. Número grande (indicador)

- **Anatomia fixa:**
  - o nome curto, com unidade e período claros ("R$ 312 mil esperando peça este mês");
  - o número;
  - o julgamento em tom ("4% acima da meta", com ícone);
  - a segunda comparação em cinza;
  - o minigráfico de 12 meses com a linha da meta, se tiver 6 pontos ou mais.
- **Um destaque por área.** Os outros números ficam menores, numa linha compacta. Nunca 4 cartões iguais competindo.
- **Número grande em peso leve,** com algarismos de largura fixa e sem centavos em valores grandes (mil, mi).
- **Gráfico de bala no lugar de barra de progresso:** uma régua com a faixa boa, o marcador da meta e o ponto atual. Barra que enche sugere que mais é melhor.
- **Sem ícone de informação em cada cartão.** O cartão inteiro é clicável, e o tooltip mostra as outras comparações e a definição.
- **Número honesto:**
  - "estimado" quando for estimativa;
  - mês em andamento mostra a projeção em faixa;
  - "até ontem" quando o dado está atrasado;
  - quem não pode ver custo vê o cartão sem o valor, com o motivo.
- **No celular,** o destaque fica em cima e os outros viram uma lista compacta.

## 5. Comparações: qual usar

| Comparação | Responde | Padrão para |
| --- | --- | --- |
| Contra a meta | Está bom ou ruim? | Todo indicador com meta (a principal) |
| Mesmo mês do ano passado | Melhorou de verdade? | O que tem época: custo por km, panes, disponibilidade (por km ou por veículo, nunca total) |
| Mês passado | Mudou agora? | O que anda rápido e não tem época: fila, aprovação, estoque abaixo do mínimo |
| Faixa normal (12 meses) | É fora do comum? | Número pequeno que oscila: retrabalho, panes por semana |
| Acumulado no ano | Como está o ano? | Orçamento, diretoria, fechamento |
| Contra os pares | Quem está fora da curva? | Unidades, transportadoras, mesmo modelo e rota |
| Projeção com faixa | Como vai fechar? | Mês em andamento; nos 5 primeiros dias, "ainda é cedo" |

**Cuidados:**
- uma comparação principal por número, e as outras no tooltip ou na página;
- nunca dois percentuais que se contradizem lado a lado;
- mês incompleto se compara com os mesmos dias do outro mês;
- base pequena aparece em número absoluto ("3 panes a mais"), nunca "+150%".

## 6. Bom e ruim: cor de tom

- **Cada indicador declara a sua direção boa,** num lugar só, na definição do indicador. A tela pergunta ao indicador e não decide sozinha.
  - **Quanto menor, melhor:** custo, panes, espera, retrabalho, garantia perdida.
  - **Quanto maior, melhor:** disponibilidade, preventiva em dia.
  - **Dentro da faixa:** estoque, carga da oficina.
- **Verde e vermelho só onde há julgamento:** a variação, o marcador, o ícone, o trecho que passou da meta. O número, a barra inteira e o fundo continuam neutros.
- **Âmbar é "chegando perto"** (95% da meta, prazo em 7 dias). Dentro da variação normal, **sem cor**.
- **Nunca só a cor:** sempre ícone e texto junto.

## 7. Gráficos

- **O tipo segue a pergunta:**
  - **"De que é feito?"** → barra de 100% com o percentual escrito, e o total à parte.
  - **"Qual pesa mais e o que mudou?"** → barra com a marquinha do ano passado.
  - **"Por que mudou?"** → ponte, ou "compramos mais ou ficou mais caro".
  - **"Quanto custa por unidade?"** → número, sem gráfico.
  - **"Como evolui?"** → linha no tempo.
- **O título diz a conclusão** ("Freio é 37% das peças e foi o que mais subiu"), nunca só o assunto. Um gráfico, uma ideia.
- **Cor fixa por categoria em todo o produto** (no Truck: Peças azul, Mão de obra laranja, Pneus verde, Socorro amarelo). O que não é categoria (variação, ranking) usa cinza com um destaque só. Uma cor nunca muda de sentido entre dois gráficos da mesma tela, e a categoria nunca usa verde nem vermelho.
- **Escala honesta:** barras de valores diferentes nunca com o mesmo comprimento, a não ser em barra de 100% com o percentual escrito.
- **Gráfico no tempo (o modelo aprovado):**
  - compara com o mesmo período do ano anterior;
  - épocas em faixas suaves com o nome dentro (chuva, safra);
  - meta tracejada, com o valor na ponta;
  - decisões marcadas com número;
  - tooltip escuro com os dois anos;
  - "Ver como tabela";
  - faixa da variação normal quando ajuda.
- **Toda tela com dados oferece "Ver como tabela".** Clicar num gráfico filtra a página (com chip removível), e arrastar no tempo foca um período.
- **Estrelinha = o que o sistema encontrou ou respondeu** (insight, anotação, Por que, Perguntar); nunca em estado, botão comum ou novidade. Ícone de dica ou aviso comum é outro (ⓘ).
- **Assinatura do insight** (insight = o que o sistema encontrou):
  - **tom próprio `insight`,** violeta suave (`--insight`, `--insight-soft`, `--insight-ink`), que vira token do `@facter/ds-core`. Serve só para insight: nunca para marca, link, sucesso, perigo, alerta ou cor de categoria;
  - **a estrelinha sozinha,** na cor `--insight-ink`, do tamanho do texto, sem quadrado preenchido atrás. Na anotação do gráfico, ela vai dentro da pílula violeta bem suave;
  - **quatro formatos com a mesma marca:** frase sob o número; anotação no gráfico (pílula suave, linha fina até o ponto); cabeçalho do painel "Por que"; cartão (resposta do Perguntar, fundo violeta suave, sem borda);
  - **ao passar o mouse, a origem num popover claro** (superfície de cartão, sombra suave, sem borda, sem ícones, numa linha cada): o período ("1 a 13 de dezembro, contra novembro"); em cinza, quantos registros e a confiança ("212 OS e 64 pneus · alta confiança", com "poucos dados" em âmbar); e "Ver os registros". O texto do insight não ganha sublinhado, só a seta. O tooltip escuro fica só para o valor de um ponto do gráfico;
  - sem degradê.
- **Expandir e reunir** (evolução dos insights do v1, sem azul e sem lâmpada):
  - **o insight abre no lugar,** em toda tela: a seta gira e o cartão cresce com suavidade, mostrando as partes com valor e "Ver os registros". Substitui o painel "Por que" separado;
  - **uma pílula na barra do topo reúne os insights da tela** ("✦ 3 insights nesta página", "✦ 3 insights nesta OS"), em violeta suave. Abre um painel claro com cada insight, onde ele mora e a origem. Clicar leva até ele e o destaca por um instante. No celular, a pílula mostra só a contagem e abre como folha de baixo;
  - **sem botão flutuante,** nem em tela de operação.
- **Veredito não é insight:** o cartão do efeito de uma decisão tem a mesma forma, no tom do resultado (sucesso, perigo, neutro), sem violeta e sem estrelinha.

## 8. Técnicas de análise

O nome técnico nunca aparece na tela; aparece a pergunta que a técnica responde.

- **Por que mudou:**
  - **ponte (cascata):** por que o número foi de A para B;
  - **preço contra volume:** compramos mais ou ficou mais caro.
- **Onde está a causa:**
  - **árvore de decomposição:** abre sozinha o ramo que mais pesa;
  - **Pareto:** os poucos que explicam a maior parte.
- **É sinal ou ruído:**
  - **antecede e confirma:** o que avisa antes, separado do resultado;
  - **limite de controle:** a variação normal.
- **Como os grupos se comportam:**
  - **curva de sobrevivência:** quanto de um grupo ainda roda depois de X km;
  - **coorte:** grupos comparados na mesma idade;
  - **quadrante:** os piores no canto;
  - **múltiplos pequenos:** o mesmo gráfico por grupo, na mesma escala;
  - **distribuição:** a espalhada, e não só a média ("1 em cada 10 passa de 3 horas").
- **Para onde vai:**
  - **previsão com faixa:** o provável, em intervalo.

## 9. Decisões e efeito

- **Marcar uma decisão quase nunca exige digitar:**
  - **depois de uma mudança feita no produto,** "Acompanhar o efeito?" com um toque, já preenchido;
  - **na reunião,** "Vamos agir" a partir do problema;
  - **para decisão de fora do sistema,** "Marcar decisão" no gráfico, com dois campos;
  - **quando esqueceram,** "Vimos mudanças que podem ter efeito", para acompanhar depois.
- **A marca numerada aparece em todo gráfico do número afetado.**
- **O efeito compara o antes e o depois contra o mesmo período do ano anterior** e conclui: melhorou, sem efeito claro, piorou ou ainda é cedo.
- **O resultado vem num cartão de veredito** (a forma do cartão de insight, no tom do resultado, sem violeta e sem estrelinha):
  - um ícone no tom do resultado;
  - a conclusão como título;
  - dois fatos;
  - o valor que decide;
  - a ação.
- **No fim do prazo, o resultado chega sozinho** (WhatsApp, e-mail de segunda).

## 10. Relatórios

- **Analytics serve para entender e decidir; relatório, para prestar contas.** Os dois usam o mesmo motor e as mesmas definições, então nunca há dois números diferentes para a mesma coisa.
- **Onde fica cada um:**
  - **relatório de gestão fixo e recorrente,** no hub, em "Relatórios";
  - **documento de um registro** (OS, histórico do veículo), na tela do próprio registro;
  - **dado cru,** em exportação ou conexão com o BI.
- **O que Relatórios tem:**
  - o catálogo por público, com quem recebe, quando, formato e último envio (com o aviso de falha);
  - "Salvar como relatório" a partir de qualquer página, levando os filtros;
  - a prévia exatamente como sai no PDF;
  - as **edições guardadas como foram enviadas**, nunca recalculadas;
  - para quem recebe sem a permissão de ver custo, a cópia sai sem os valores.
- **Excel é para trabalhar o número:**
  - valores reais (moeda, data e percentual como tipo, e não como texto);
  - uma aba por tabela, com nome que diz o conteúdo;
  - o cabeçalho travado e com filtro;
  - uma linha de contexto no topo (empresa, período, filtros, quando foi gerado);
  - uma aba "Como ler" com as definições;
  - uma linha por fato, sem célula mesclada, com o total só na aba de resumo;
  - a mesma permissão do sistema.
- **Relatório sai em XLSX; dado cru, em CSV** (pronto para o Excel em português). Arquivo grande é gerado em segundo plano, e o link chega quando fica pronto.

## 11. Texto em tela de dados

Valem as regras de [Copy](./copy.md), com atenção a três:
- **uma ideia por linha,** sem ponto e vírgula;
- **subtítulo só quando ajuda a decidir.** Nunca para explicar o cálculo, repetir o título ou repetir o período que já está no filtro;
- **nada quebra palavra por palavra:** chip, filtro e valor ficam inteiros, e texto que não cabe ganha reticências e tooltip.

## 12. Antes de mostrar uma tela de dados

1. **Revisão visual de cada quadro**, em 1440, 1280 e no celular, olhando a imagem, e não só conferindo erros.
2. **Procurar:**
   - texto quebrado;
   - sobreposição;
   - controle solto numa linha;
   - coluna desalinhada;
   - painel vazio onde deveria haver conteúdo;
   - cor com dois sentidos;
   - a mesma história repetida;
   - número sem referência.
3. **Tela de que a pessoa não gostou** ganha duas direções em mockup antes de qualquer remendo.

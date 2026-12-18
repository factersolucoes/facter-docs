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

- **No Analytics, a placa é texto, sem pílula** → a placa em semibold, sem fundo nem borda, com modelo e transportadora apagados embaixo (ou depois, conforme a linha); a pílula de placa fica nas telas de operação (tablet e pátio) → no Analytics quem lê é o gestor, e a pílula repetida em cada linha pesa mais que o número que a linha mostra; no pátio ela é o que se procura com o olho → mockups `analytics-ativos-fluxos` e `analytics-hub` (listas, Parados agora, Faltas, Ficha do ativo, Ativos com falha).
- **Página de detalhe de um drill-down continua análise, e a lista vem por último** → quem clica numa barra (Freio em Confiabilidade) recebe em cima o número do recorte com uma comparação, onde ele concentra (as partes somando o todo) e a repetição; embaixo, a lista de ativos com poucos casos por linha, cada linha abrindo a ficha → uma tabela de cadastro sem comparação nem concentração interrompe a investigação e devolve ao gestor o trabalho de somar → mockup `analytics-ativos-fluxos`, seção Ativos com falha (direções A e B).
- **Recorte de falhas ganha "Por que o {sistema} falhou" depois de Onde concentra** → até três linhas, cada uma só quando o dado existe: voltou depois do conserto (em até 30 dias), quebrou com a preventiva vencida ou adiada no dia da falha, e quanto a peça durou entre trocas por marca; cada linha diz a parte contra o total da página ("3 das 8") e leva aos ativos dela; a comparação entre marcas espera 20 falhas (antes disso, só quanto durou); sem nenhuma linha, o bloco some; ícones em contorno, sem cor → o gestor quer a causa que dá para atacar (conserto mal feito, preventiva atrasada, peça pior), não só onde a falha cai → mockup `analytics-ativos-fluxos` (#falhas-det, direção A).
- **O drill-down abre sozinho o ramo que mais pesa.** Painel vazio pedindo "escolha uma parte" é só um estado, nunca o padrão.
- **Toda página de dentro termina em "Análises relacionadas":** 3 cartões que continuam a investigação, inclusive em outra área, cada um com o motivo ("ligado à alta de pneus").
- **O contexto vai junto ao cruzar de área:**
  - o destino abre filtrado igual à origem, com "Vindo de…" e os chips removíveis;
  - o trilho conta o **caminho da investigação**, e cada passo volta exatamente como estava;
  - filtro que não se aplica no destino aparece como tal ("transportadora não se aplica aqui"), nunca some calado.
- **"Por quê?" começa num cartão de Precisa de atenção** → "Ver por quê" abre a página de investigação daquele cartão: uma pergunta por vez, a resposta escrita como título sobre um gráfico só, as respondidas recolhidas em cima (uma linha cada, reabrem com o mesmo caminho) e a próxima pergunta oferecida embaixo. A cadeia termina na OS, com "Vamos agir". Pergunta alternativa que outra página já responde vira link para ela (Confiabilidade filtrada pelo sistema, Ficha do ativo, a peça no Estoque) → profundidade guiada por perguntas mantém o gestor no fio da investigação, e a barra lateral de filtros não diz por onde ir → Truck, Analytics · Ativos, mockup `analytics-ativos-fluxos` seção 10.
- **O estado mora no endereço:** o link copiado abre a mesma análise, com os filtros e o caminho.
- **A opção geral** ("Tudo", "Todas as unidades") não vira chip removível. Só o filtro de verdade vira chip, em tom suave.
- **Filtro sem resultado diz a combinação e oferece as saídas que mantêm um filtro cada** → o título nomeia o que se cruzou ("Selvíria não tem bitrem"; com 3 filtros ou mais, "Nenhum ativo com esses filtros"), abaixo de "Escolha um caminho para continuar", as saídas são cartões de escolha lado a lado (2 ou 3, empilhados no celular), cada um tirando um filtro só: o que muda em cinza ("Sem o filtro de tipo"), o recorte em negrito ("Todos os tipos em Selvíria") e a prévia da resposta, com o número grande e leve do indicador principal da página ("94,1%", "Disponibilidade · 41 ativos"), a linha dos 12 meses e a seta redonda primária; da maior contagem para a menor, e a saída que também daria 0 não aparece. Sem "Limpar filtros" repetindo o "Limpar" ao lado dos chips. A prevenção mora no menu do filtro: todo menu de filtro do Analytics (Unidade, Tipo, Frota e os demais) lista só as opções que têm ativos com os outros filtros, com a contagem à direita em cinza (cabeçalho "Ativos em Selvíria"); opção com zero não aparece, menos a já escolhida, que fica na lista com 0 para o chip fazer sentido. Tirar um chip no × refaz os outros menus com as contagens cheias. Assim o "não tem" só aparece para quem chega por link ou quando a frota mudou depois da escolha → "tire um filtro" não diz qual nem por quê, e uma opção que leva ao vazio não deveria nem ser oferecida → Resumo de Ativos, estados de sem resultado do mockup de fluxos de Ativos.
- **No Analytics, o título da página fica no corpo, menos no resumo do pilar.** O resumo (a porta do pilar, "Analytics › Ativos") não tem título no corpo: a barra do topo já diz o nome, e a página começa pela linha de filtros. Página de análise e recorte (o que se abre a partir do resumo) são documentos lidos de cima para baixo. A barra do topo diz só a área ("Analytics" e o pilar, "Ativos"), nunca o nome da página. No corpo, nesta ordem: trilho, título de verdade (Sora, 22px, o nome simples, sem contagem nem verbo, "Ativos ociosos") e a linha de números. O trilho mostra só o caminho até ali, sem repetir o título. Onde já está: Ativos · fluxos e Custo (as 6 páginas: Custo evitável, Variação do custo por km, Ativos acima do grupo, Ponto de troca, Preço acima da referência, Custo da espera).
- **Pouco histórico não vira cartão.** Sem cartão de "aprendendo" nem barra de progresso: cada número leva o próprio estado onde se aplica ("Só 2 falhas até agora"), a comparação que pede 12 meses simplesmente não aparece ainda (sem "vs 2025"), e uma linha discreta no fim da linha de filtros diz desde quando há dado ("Histórico desde 24/08/2026 ⓘ", tooltip "A comparação com 2025 aparece com 12 meses de dados"). Onde já está: Truck, Resumo de Ativos.
- **Gráfico por mês com pouco histórico começa no primeiro mês com dado** → enquanto não há 12 meses (sem a linha do ano anterior), o eixo vai do primeiro mês com dado até o mês do filtro (Ago a Dez), e o cursor nunca para num mês vazio; com 12 meses volta o ano inteiro (Jan a Dez) → mês vazio desenhado parece queda ou falha de dado e espreme o que existe → `YoYLineChart` do `@facter/ds-core` (sozinho, sem opção) e Truck, Resumo de Ativos.
- **A tabela do gráfico mostra a mesma comparação que ele** → sem o ano anterior: Mês, o valor do ano, Meta e Diferença para a meta (em p.p. com sinal, na cor do significado, com o ⚠ nessa célula); com o ano anterior: Mês, os dois anos, Diferença e Meta, com o ⚠ no valor do ano. Coluna de comparação vazia não existe, valor que falta é "—" (lido como "sem dado"), mês com meta trocada diz as duas ("93% → 94% em 15/12") e é julgado pela meta de cada dia, e o mês em andamento não ganha fundo (o "· até o dia 16" já diz) → a tabela é o gráfico lido em números; coluna vazia e ⚠ na meta mudam a pergunta → `YoYTable` do `@facter/ds-core`; Truck, Resumo de Ativos.
- **A meta é nomeada na própria linha, nunca na legenda** → a legenda do gráfico de linha fica só com os anos; a meta tracejada leva o rótulo em cima dela ("Meta 94%"), sempre desenhado; quando outro gráfico precisar de item tracejado na legenda, o símbolo é um traço horizontal curto (16×2) igual à linha, nunca uma marca vertical → a marca vertical tracejada foi lida como dois-pontos ("⁝ Meta geral"), e repetir na legenda o que a linha já diz é descrever o que a tela mostra. **Exceção, gráfico de colunas:** a referência é um traço por coluna (2px, um pouco mais largo que a coluna) e vai na legenda com um traço igual ("Orçamento do mês", com o valor na dica quando varia de mês a mês; sem orçamento, "2025 no mesmo mês"), nunca como rótulo dentro da área do gráfico nem como linha contínua; o rótulo acima de cada coluna mostra a diferença para a referência em % ("+3%", "−1%"), porque o eixo já dá o total: apagado dentro de ±2%, verde de 2% a 5% abaixo, verde em negrito 5% ou mais abaixo, vermelho acima de 2%; a dica diz em palavras ("1% abaixo do orçamento do mês") e traz o total, a referência e a diferença em R$, porque lá o rótulo disputa a linha com os totais das colunas e empurra o total do primeiro mês para fora da coluna → `YoYLineChart` e `SeriesLegend` do `@facter/ds-core`; Truck, Resumo de Ativos; a exceção no Gasto com manutenção por mês, mockup `analytics-custo`.
- **Gráfico de linha mensal escreve o valor de todo mês na série principal e só o último valor dela no fim** → no notebook, a série principal (o ano atual ou a linha escolhida) leva o valor de cada mês, curto e sem unidade ("93,1", "21,2"), pequeno (11px) e apagado, acima do ponto; abaixo quando o ponto está sob a meta ou quando acima já está ocupado; sem rótulo onde não cabe sem sobrepor linha, meta, marcador ou outro rótulo. O último mês é o valor do fim: só a série principal o leva, no fim da linha, forte, com a unidade e o ponto, sem o mês (o eixo já diz "Dez"). É o único valor do gráfico com verde ou vermelho: tinta de perigo quando está do lado ruim da referência (a meta ou o contrato da linha) e de sucesso do lado bom, pela direção do indicador (disponibilidade abaixo da meta é perigo, custo acima do orçamento é perigo); os valores dos meses ficam apagados e neutros. O ano anterior, a média e "Todas as …" não levam rótulo no fim: a legenda e a dica dizem o que são. O rótulo da meta ou do contrato fica à esquerda, no começo da própria linha ("Contrato 94%", "Meta 93% até 14/12"), embaixo dela quando a série principal começa acima, para a coluna da direita guardar um valor curto só. O mês em aberto (dezembro até o dia 13) é parcial: o trecho até ele tracejado, o ponto vazado, o valor mantido, e a dica e a tabela dizem "Dez · até o dia 13", para a queda de um mês incompleto não ser lida como colapso. Não há rótulo de extremo à parte. No celular, só o valor do fim da série principal; os meses ficam na dica e em Ver como tabela → quem lê o gráfico de gestão compara mês a mês sem caçar no eixo, e a unidade só no fim mantém os números curtos → mockup `analytics-ativos-fluxos` (Resumo de Ativos, Disponibilidade, Confiabilidade, Ficha do ativo).
- **Marcador de leitura num gráfico chega fechado e abre ao lado** → só a estrelinha num círculo violeta suave (28 px) no alto da haste, sobre o ponto ou a coluna, com a haste crescendo a partir do ponto (200 ms) e o ícone entrando com leve subida (180 ms), sem movimento quando o sistema pede movimento reduzido; passar o mouse ou focar o ícone abre a leitura ao lado, do lado que cabe no cartão, numa linha só (texto longo corta com dica, mas a leitura deve ser curta), e tirar o mouse ou o foco fecha; no celular, tocar no ícone abre e fecha e tocar fora fecha; sem × e sem guardar estado; a legenda "O que explica a variação" fica para dizer o que é o ícone → aberto por padrão, o marcador quebrava, saía do cartão e cobria totais e rótulos em larguras menores; fechado, o gráfico fica limpo e a leitura continua a um gesto → Ativos (Disponibilidade, Ficha, Confiabilidade) e Custo, seção 6b do mockup de fluxos de Ativos.
- **Clicar num mês de um gráfico de tempo estreita o que está embaixo, na mesma página** → vale para a lista de fatos (as paradas na Ficha e na Disponibilidade). O mês ganha uma faixa no tom `primary-soft`, o ponto em destaque e uma linha fina da faixa até a borda da lista, que ganha o mesmo tom. Sem chip no notebook: a faixa e a linha destacada do gráfico de cima já mostram o que está escolhido, e a frase da lista nomeia o mês e a linha. A volta fica à direita do título, em links discretos que dizem o destino ("Ver o ano todo" ou o período do gráfico, como "Ver os 12 meses"; "Ver todas as transportadoras", pela dimensão), um por filtro. Clicar de novo na faixa ou Esc também voltam. No celular, com o gráfico fora da tela, uma linha presa no topo da lista diz "Novembro · Ver o ano todo". A dica do mês diz o que o clique faz ("Clicar mostra as paradas de setembro"). A frase soma até o valor do mês. Mês sem fato diz "Nenhuma parada em julho". Setas andam entre os meses e Enter escolhe. Só onde o gráfico e a lista contam o mesmo fato; não se cria gráfico para isso → quem lê vê de onde veio o filtro sem procurar, e o número do mês se explica pelos fatos dele → mockup `analytics-ativos-fluxos` (Ficha do ativo #ficha-mes, Disponibilidade #disp-como).
- **Clicar num mês mostra as paradas do mês (a lista da Ficha) com chips de causa e uma linha que compara com a média, nas duas direções** → o período fica no título ("Paradas em novembro", "Paradas da Rota Verde em novembro", sem mês "Paradas em 12 meses", igual na Ficha) e não se repete embaixo: número grande e leve das horas paradas ("38.455 horas paradas") e uma linha discreta "540 paradas · 7.510 a mais que a média" (ou "a menos"), só a diferença em horas na cor do significado; o vazio diz "Nenhuma parada no mês"; no celular os links ficam ao lado do título e a faixa do mês só fixa no topo depois que o título sai da tela, comparando com a média dos 12 meses anteriores do mesmo recorte; a comparação sai quando o mês está a até 5% da média ou tem menos de 20 paradas. O valor do mês e a distância da meta não se repetem: o gráfico e a lista de cima já mostram. Chips de causa discretos, com as horas pequenas em cinza, "Todas" escolhido, sem variação. O cartão não mostra tudo: as 5 paradas mais longas em ranking (placa e motivo, a barra da duração contra a mais longa com "20 dias", data de início e dono em cinza), cada linha abre a Ficha do ativo no mês, e "Ver as 540 paradas" (o número e a causa seguem o filtro: "Ver as 212 paradas esperando peça") leva à página Paradas, lista inteira no padrão das listas de recorte, com os mesmos filtros, Exportar planilha e a próxima página no scroll com "Carregando mais" e os pontos. A Ficha, de um ativo só e com poucas paradas, segue com a lista inteira → os cartões de causas e as linhas a mais foram lidos como informação demais → mockup `analytics-ativos-fluxos` (#disp-como, #ficha-mes).
- **Meta que mudou no meio da série vira degrau com o valor de cada trecho** → a linha da meta só aparece onde há dado, cada trecho leva o próprio rótulo ("Meta 93% até 14/12", "Meta 94%") e a meta não entra na legenda; meta que não mudou continua "Meta 94%" na linha → um número só na legenda contradiz o degrau desenhado → `goal.stretches` do `YoYLineChart` e `seriesGoals` do resumo; Truck, Resumo de Ativos.
- **O gráfico de linha usa a área do cartão: domínio justo e rótulos do fim compactos** → o eixo vertical cobre o dado, a referência e o ano anterior com uma folga pequena e passos redondos (91% a 95%, não 86% a 96%), e nunca começa longe do menor valor; a coluna da direita tem a largura do único rótulo desenhado ali, o valor do fim da série principal ("91,4%"), nunca uma coluna fixa; a faixa do mês escolhido para antes dela, e faixa, rótulo do mês e valor do fim nunca se encostam, e o plano corre até perto da borda. Anotação que mora embaixo da linha entra no domínio → espaço vazio no alto, embaixo e à direita achata a variação que o gráfico existe para mostrar → `YoYLineChart` do `@facter/ds-core` (domínio pelo dado e coluna do fim medida); mockup `analytics-ativos-fluxos` (Resumo, Disponibilidade, Confiabilidade, Ficha).
- **"Meta" basta; "meta geral" só onde um contrato aparece junto** → rótulo do gráfico ("Meta 93%") e frase do cartão ("0,5 p.p. acima da meta de 93%") dizem "meta". "Meta geral" fica onde a linha da empresa precisa se distinguir do contrato no mesmo elemento: a lista por transportadora ou por oficina, em que umas linhas têm contrato e outras usam a meta, a dica dessas linhas e a tela de metas → o adjetivo só carrega sentido quando há outra meta ao lado → mockup `analytics-ativos-fluxos` (Disponibilidade por …, Metas e alertas).
- **Parte de um todo sem direção (horas por causa) → tom primário; contribuição para uma distância com direção (O que explica) → cor do significado** → horas por causa, sistemas, peças: barra no `primary` (o mesmo da linha do ano no gráfico), trilho no neutro suave, Outros em cinza. Cada parte do "O que explica os X p.p." pinta pelo que faz com o indicador: `danger` o que puxa para o lado ruim (abaixo da meta, custo a mais), `success` o que ajuda, trilho neutro. O violeta é só o marcador do insight (o brilho, o fundo do cartão) e nunca pinta dado → cor sem significado faz a pessoa procurar um sentido que não existe → Truck, Resumo (O que explica, já codado assim); mockups `analytics-ativos-fluxos` (Resumo), `analytics-hub`, `analytics-hub-insights`.
- **No recorte, o que a lista é vira chip neutro na barra de filtros** ("Ociosos ⓘ", com a definição no hover), que sai com o x. Faixa violeta é de insight, nunca de filtro.
- **A contagem aparece uma vez só.** Em cima, numa linha pequena, dois ou três números para decidir ("17 ociosos · R$ 80 mil por mês para manter · 4 faltam em Ribas do Rio Pardo"). Nada de repetir no título, no cabeçalho da tabela nem no chip.
- **O que se repete em toda linha vira grupo ou sai.** Unidade, transportadora ou motivo repetidos viram o cabeçalho do grupo, com a contagem. O que o chip já diz (tipo, ano, motivo) não volta na linha.
- **Cada coluna serve à decisão da lista, não aos atributos do ativo.** Ociosos: dias sem rodar, custo para manter e a ação sugerida ("Realocar para Ribas ›"). Parados por lona: dias parado, chegada da lona e custo da espera. Ordem pelo que pesa mais, colunas com largura justa, sem vão entre elas.
- **A tabela abraça o conteúdo** (largura natural, até uns 880px), e a coluna da direita (320px, fixa ao rolar) leva um quadro que serve à decisão: nos ociosos, "Onde falta", com o que Ribas do Rio Pardo precisa e quais ociosos cobrem, e uma ação ("Realocar os 4 para Ribas"). Na lona, "Pedidos de lona" com o prazo por fornecedor. Sem um fato de decisão, não há quadro: a tabela fica centrada na largura de leitura, sem esticar. No celular o quadro vem antes da lista, compacto.
- **Uma ação primária por tela, a concreta.** Quando o quadro ao lado traz a ação que resolve ("Pedir lona no Truck", "Realocar os 4 para Ribas"), ela é o único botão cheio. "Vamos agir", que só registra quem cuida e o que acompanhar, fica contornado. Onde já está: Ativos · fluxos, recorte da lona. Botão cheio nunca serve para "ver todos".
- **O "ver todos" de um cartão é um rodapé dentro do cartão:** linha fina, link centralizado que diz o destino ("Ver os 23 cavalos ›", "Ver os 17 ativos ociosos ›"). Nunca botão solto abaixo do cartão, nem link no cabeçalho. Onde já está: Ativos · fluxos, Idade e renovação, Utilização e Disponibilidade.
- **Tabela dentro de cartão ocupa o cartão inteiro:** as linhas vão de borda a borda e os divisores se alinham com o do rodapé. Com poucas colunas, a coluna de barra (custo, dias, contagem) fica com a largura que sobra, numa escala só para todas as linhas. Agrupe por tipo com a contagem no cabeçalho do grupo ("Cavalo · 23") em vez de repetir o tipo numa coluna. A comparação aparece por extenso na primeira linha do grupo ("+64% vs cavalos dentro da idade") e só o número nas outras. No celular, um cartão por grupo, com uma linha por item. Onde já está: Ativos · fluxos, Idade e renovação e Utilização.
- **Ordem de toda página de análise:** números do topo, faixa do insight, o indicador da página no tempo (contra 2025 e a meta), as causas (por sistema, por tipo), o detalhe (por modelo, a lista) e as análises relacionadas. Página sem série no tempo pula esse passo e mantém o resto da ordem. Onde já está: Ativos · fluxos, Confiabilidade e Utilização.
- **Ponte que divide a variação de um indicador em fatores (preço, uso, frota) usa o valor de Shapley de cada fator** → nenhum passo é medido às custas de outro e inverter os anos inverte os passos; custo de quem não tem a medida do denominador (implemento sem km) nunca entra no passo de composição, porque não muda a mistura; o título e o motivo do passo saem do mesmo grupo dominante; passo que arredonda a R$ 0,00 não é desenhado e os outros fecham no total ao centavo → ordem fixa mede o primeiro passo a preço velho e o último absorve a interação, e o custo sem km virou −R$ 0,41 de "frota" no demo → Truck, Variação do custo por km (4.2.9), `per-km-bridge.ts`.
- **O gráfico que explica a distância vem logo depois da série no tempo** (a ponte da meta ao total), antes das quebras por sistema ou por tipo. Dois níveis da mesma quebra (sistema e, dentro do freio, o componente) vão num gráfico só, com a barra do assunto dividida nas partes, em tons da cor de destaque, rótulo dentro da parte quando cabe e no tooltip quando não cabe. No celular, a barra dividida ganha uma listinha embaixo. Meia largura lado a lado, numa linha só e empilhando no celular, fica para dois gráficos curtos que respondem perguntas diferentes. Um gráfico leva no máximo uma pílula. Onde já está: Ativos · fluxos, Confiabilidade (Falhas por sistema com o freio dividido) e Utilização (Km por ativo e Reserva por unidade, lado a lado).
- **Análise relacionada mostra o gráfico que abre:** a miniatura é uma versão pequena do primeiro gráfico do destino (linha para série, barras para ranking, pontos para o gráfico de pontos). Destino que é uma lista fica sem miniatura. Nunca a mesma figura genérica em todos os cartões. Onde já está: Ativos · fluxos.
- **Tabela fácil de ler, os seis pontos:**
  1. Tabela cujo trabalho é ordenar uma medida vira lista de barras: rótulo, barra numa escala só que começa no zero e valor, com o valor secundário apagado depois dele ("9.800 km · 18 de freio"). Coluna só de números fica para quando a pessoa procura um valor.
  2. Ocupa a largura do cartão, colunas na largura natural, sem vão morto, divisores alinhados com o do rodapé.
  3. Linhas que não se comparam (cavalo e rodotrem, transportadora e oficina) vão em grupos, cada grupo com a sua referência.
  4. A referência que a pessoa usa para julgar (meta, contrato, média do mesmo tipo) aparece como marca tracejada em cinza escuro nas barras ou como um "vs …" apagado, uma vez por grupo.
  5. Nenhuma linha em negrito sem motivo. O destaque é a barra na cor primária da linha de que a tela fala, e as outras ficam neutras.
  6. Valor igual em todas as linhas sai da tabela (o filtro já diz), contagem não se repete, e o "ver todos" é o rodapé centralizado.
  Onde já está: Ativos · fluxos, Reserva por unidade, Faltas no período, Ativos ociosos e Ativos acima da idade.
- **Gráfico que troca de contexto por uma dimensão usa um chip de seleção na linha do título,** igual aos chips do filtro do topo ("Cavalo ⌄"), à direita do título. O menu lista as opções que a empresa tem, com a contagem que importa em cinza à direita ("23 acima") e a marca na ativa; a contagem mora no menu, não no chip. A cor de alerta fica nos dados. Dentro do cartão, o chip tem borda de 1px (a borda do tema, sem sombra), com a mesma altura e o mesmo raio dos chips do topo, e o hover em fundo cinza: no cartão branco some o contraste da faixa de filtros. No celular, o mesmo chip ao lado do título. Se o filtro do topo já escolheu a dimensão, o chip some. Onde já está: Ativos · fluxos, Idade e renovação.
- **Linha de uma altura só:** a placa e o tipo na mesma linha, o tipo em cinza depois da placa.
- **Custo por km de um ativo só se compara com o próprio grupo** → o ranking de ativos vem em grupos de mesmo tipo e faixa de idade, cada um com a média tracejada dele, e unidade ou transportadora se medem contra o esperado para a frota delas (a média de cada grupo pesada pelos km dela) → um rodotrem de 9 anos sempre custa mais que um cavalo de 3, e a média geral faz parecer cara quem só tem frota velha → mockup `analytics-custo` (roteiro, Ativos acima do grupo).
- **Sem orçamento ou meta cadastrada, a tela não fala deles** → a comparação passa a ser com os mesmos dias do ano anterior, o valor do fim do gráfico pinta pela direção contra o ano anterior → julgar contra um número que não existe inventa a régua → mockup `analytics-custo` (Resumo, sem e com orçamento).

## 3. Onde agir

- **Uma lista só, no máximo 5 itens,** ordenada pelo que mais pesa. Cada linha tem uma grade de 3 colunas alinhadas à margem do cartão:
  - o valor;
  - o problema numa frase, com um detalhe em cinza;
  - **uma** ação visível à direita.
- **Toda a coluna de valor na mesma unidade e natureza** (reais por mês, por exemplo), com selo "estimado" quando for o caso. Nunca misturar custo acumulado, desvio da média e diferença contábil como se fossem comparáveis. O que não é custo (diferença com o SAP) sai da lista.
- **A mesma história não aparece duas vezes** na mesma tela, nem em formatos diferentes.
- **A lista tem memória:** cada item mostra o estado (novo, em ação com a decisão ligada, voltou) e "desde quando". O que está dentro da meta vira uma linha só, no fim.
- **"Ver por quê" e "Vamos agir" ficam sempre visíveis** no rodapé do cartão de atenção, no notebook e no toque → ação escondida atrás do mouse não é achada e não existe no tablet → Truck, Analytics · Ativos, cartão de Precisa de atenção. "Vamos agir" abre já ligado ao problema, com uma linha só para escrever.
- **A base é sempre uma contagem com o nome do que é** ("212 OS", "9 notas", "4 chamados", nunca "registros"), sem "alta confiança": a contagem já diz. **Base pequena vira o fato, com a base primeiro: "Só 9 notas até agora"** ("Só 1 falha até agora", "Só 4 paradas até agora", "Só 3 semanas de histórico"), em tinta âmbar sobre âmbar suave, com o triângulo de aviso do DS (`warning`, tinta âmbar), ao lado do valor, e o tooltip completa "O número pode mudar com mais notas", sem tomar o lugar do detalhe útil. O nome "Primeiro sinal" saiu porque precisava de explicação: o fato contado se lê sozinho. O ícone é o triângulo de aviso, no selo e no aviso do topo (fundo âmbar suave): a ampulheta fica só para o status parado ("Parado há 9 dias"), onde lê como espera, e o "!" em círculo fica com a comparação ruim dos indicadores. O seletor de estado do mockup chama esse estado de "Poucos casos" ("dados" é palavra de sistema).
- **Poucos casos avisa no topo, mantém os blocos e não conclui sobre grupo** → enquanto a base é pequena (no Truck, menos de 20 falhas no período), a tela mostra o aviso no topo ("Só 1 falha até agora. A comparação por grupo aparece a partir de 20 falhas", com "O número pode mudar com mais falhas" no tooltip) e mantém todos os blocos (o gráfico, a ponte da meta ao resultado, a quebra por sistema). O texto não tira conclusão sobre pior grupo: no lugar, diz o fato ("A comparação por grupo aparece a partir de 20 falhas. Hoje é 1.") → os blocos mostram o que aconteceu, mas com base pequena a diferença entre grupos é ruído e a frase viraria decisão errada → Truck, Confiabilidade.
- **Média só com metade da base** → quando menos da metade dos itens do recorte tem o dado que a média usa (ano de fabricação na idade média), a tela não mostra a média nem conclui a partir dela: mostra o que falta ("Sem o ano de 36 de 37 ativos") com o link para completar. Com metade ou mais, mostra a média com a base escrita ("Baseado em 30 de 37 ativos") → uma média de 1 em 37 fala de um ativo, não da frota → Truck, Resumo e Idade e renovação.
- **Mês sem medida fica vazio, nunca zero** → um mês sem falha ou sem km lido não tem km entre falhas: o gráfico não desenha ponto nele, e com menos de dois meses medidos a linha dá lugar à lista do que aconteceu → zero desenhado no eixo parece o pior resultado possível → Truck, Confiabilidade.
- **Cartão de Precisa de atenção, o impacto primeiro** → todo item de Precisa de atenção, em qualquer pilar → nesta ordem:
  - o título dá nome ao problema em até duas linhas, **nunca cortado** e sem reticências, com o sujeito e a referência ("Agregado João Batista em 50%, abaixo do contrato de 90%"). O parceiro vem com o nome como está no cadastro, sem artigo adivinhado ("Transportadora Rota Sul: cavalo esperando turbina há 7 dias"), e a peça pelo nome quando o pedido está ligado ("esperando turbina", "esperando 3 peças"; sem pedido, "esperando peça");
  - o impacto como número grande e leve, na unidade do pilar ("−1,8 p.p."), com o que ele mede logo embaixo ("da disponibilidade em 30 dias"). Só uma seta pequena leva a cor de perigo; o número fica neutro;
  - quando há custo, uma linha menor embaixo ("**R$ 24 mil** de custo da espera em 30 dias"), que some sem a permissão de custo;
  - um rodapé numa camada mais clara: à esquerda o estado e a idade ("há 9 dias", pílula contornada "Novo", "Voltou", "Em andamento"); à direita, sempre à vista, "Ver por quê" em texto e "Vamos agir" em botão suave. Em andamento, só "Ver a ação";
  - chip do ícone contornado, no tom do julgamento. Os cartões da linha têm a mesma altura.
  - → o número que decide a prioridade precisa ser lido antes da frase, e um título cortado esconde justamente o sujeito ou a referência → Truck, Analytics · Ativos, mockup `analytics-ativos-fluxos` seção 12, e o resumo dos pilares.
- **Lista que pede uma decisão se agrupa pela ação que ela pede, não pela categoria** → faixas com o nome da ação e o critério em cinza ("Trocar · custo acima do mínimo quase todo mês", "Rever antes de trocar · um reparo grande pesa no custo"), cada linha com o detalhe que justifica a ação dela (os 12 meses, o reparo nomeado), a mesma escala de barra em todas as faixas, e a regra escrita quando duas ações valem para o mesmo item → quem decide lê primeiro o que fazer, e o tipo ou a categoria já está na linha → mockup `analytics-custo` (Ponto de troca).
- **Custo da espera e custo de manutenção são dois números com dois nomes, nunca "custo da parada"** → custo da espera é horas paradas vezes o valor da hora da política do tipo, e é o R$ do cartão de atenção, do pilar Custo e da coluna do recorte; custo de manutenção é peças e mão de obra das OS, e aparece só onde a pergunta é a OS (a tabela "Quais OS?"), com a definição no tooltip → um nome para os dois faz o gestor somar ou comparar coisas diferentes → Truck, Analytics · Ativos e Custo.

**O resumo de um pilar responde quatro perguntas, nesta ordem:** estou cumprindo o contrato ou a meta (os números)? Por quê (o resumo da tela, logo depois dos números, e o gráfico)? O que eu faço (Precisa de atenção)? Onde eu aprofundo? O que não serve a nenhuma delas sai da tela (decidido em 15/12/2026, no resumo dos Ativos).
- **Todas as causas ficam no resumo da tela. As exceções listam só o que pede decisão.** O que não tem decisão a tomar (chuva) explica no resumo e não vira cartão. As exceções falam na unidade do pilar, com o mesmo valor da causa no resumo (nos Ativos, 0,9 e 0,7 p.p.). O que ainda vai acontecer diz quando ("Podem tirar 0,6 p.p. em janeiro"). O valor em R$, quando existe, vem numa linha menor embaixo do número.
- **"Para entender melhor" segue a história:** primeiro a página que explica o número principal, depois as causas, por último o contexto.

## 4. Número grande (indicador)

- **Anatomia fixa:**
  - o nome curto, com a unidade ("Custo de manutenção por km"). O período fica no filtro do topo; o cartão só diz o período quando é outro, e por quê ("Custo no ano, contra o orçamento", "Previsão do custo de dezembro", com "Pela média dos últimos 30 dias" embaixo);
  - o número com a tendência na mesma linha, sem fundo e sem pílula: o ícone de tendência e a variação no tom do que ela significa, e "vs 2025" menor, em cinza ("R$ 3,12  ↗ 1% vs 2025"). Compara com os mesmos dias do ano anterior. Ao passar o mouse, um balão claro acima mostra a base ("1 a 13 de dezembro de 2025: R$ 3,09"), sem cobrir o conteúdo e sem texto de destino;
  - embaixo, o julgamento contra a meta, em tom ("4% acima da meta de R$ 3,00"). A meta julga, a tendência mostra para onde vai;
  - número e unidade nunca se separam em duas linhas ("91,4%").
  - minigráfico só quando a tela não tem um gráfico de tendência do mesmo número.
- **Um destaque por área.** Os outros números ficam menores, numa linha compacta. Nunca 4 cartões iguais competindo.
- **Um número grande por linha.** O número principal ocupa a linha inteira, num cartão só. O que o explica fica dentro dele, à direita, em tamanho secundário: no Custo, a previsão do mês; nos Ativos, os parados agora com a barra por motivo e o valor ao lado de cada nome. Nada de segundo cartão com outro número grande ao lado, nem cartão meio vazio (decidido em 15/12/2026).
- **Número grande em peso leve,** com algarismos de largura fixa e sem centavos em valores grandes (mil, mi).
- **A meta fica escrita abaixo do número, sem barra:** "4% acima da meta de R$ 3,00", no tom do julgamento. A barra que começa no zero foi testada no resumo do Custo e saiu (15/12/2026): numa escala do zero, 4% acima da meta vira um risco que ninguém vê, e o número que importa é justamente esse excesso.
- **Previsão se escreve como previsão:** num cartão ao lado do número, "Previsão do custo de dezembro: R$ 4,48 a 4,76 mi", com o método embaixo ("Pela média dos últimos 30 dias"). Nunca "ritmo": a palavra não diz qual conta foi feita, e a trava do `check:mockups` barra.
- **Sem ícone de informação em cada cartão.** O cartão inteiro é clicável. A definição aparece ao passar o mouse no nome, acima dele, nunca sobre o conteúdo do cartão.
- **Número honesto:**
  - "estimado" quando for estimativa;
  - mês em andamento mostra a projeção em faixa;
  - "até ontem" quando o dado está atrasado;
  - quem não pode ver custo vê o cartão sem o valor, com o motivo.
- **No celular,** o destaque fica em cima e os outros viram uma lista compacta.

- **O número grande é o que o contrato ou a meta cobra.** A linha de números menores responde às outras perguntas do pilar, um cartão por pergunta, no máximo três (nos Ativos: utilização, confiabilidade e idade). O que só importa quando sai do normal (documentos) não ganha cartão: vira exceção quando pede decisão e entra na linha "Dentro da meta" quando está bem.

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

**O filtro do topo define o período, e só ele** ("1 a 13 de dezembro"; no celular "1–13 dez", com o texto inteiro ao tocar). Cada elemento escolhe a própria comparação pela pergunta dele e diz onde está: a tendência do número contra o ano anterior, o julgamento contra a meta, o gráfico de ano contra ano no subtítulo, o ranking contra os pares; item de estoque ou de atenção não compara. **Quando a comparação é o ano passado, são os mesmos dias** (1 a 13 de dezembro de 2025), nunca o mês fechado.

| Período no filtro | O que a tela mostra | A tendência compara com |
| --- | --- | --- |
| Este mês, até hoje | 1 a 13 de dezembro | 1 a 13 de dezembro de 2025 |
| Mês passado | Novembro inteiro | Novembro de 2025 inteiro |
| Últimos 30 dias | 14/11 a 13/12 | Os mesmos dias de 2025 |
| Este ano, até hoje | 1º de janeiro a 13 de dezembro | O mesmo trecho de 2025 |
| Últimos 12 meses | 14/12/2025 a 13/12/2026 | Os 12 meses anteriores |

A tendência fica curta ("↗ 1% vs 2025"), o filtro guarda o período inteiro, e mês aberto nunca se compara com mês fechado.

**Como escrever a variação.** A pergunta que decide é uma só: **o número já é uma porcentagem?** Vale para a tendência e para o julgamento contra a meta.

| O indicador é | A variação se escreve | Ao passar o mouse |
| --- | --- | --- |
| Uma porcentagem: disponibilidade, preventiva em dia, retrabalho, OS no prazo | Em p.p.: "↘ 0,8 p.p. vs 2025", "1,6 p.p. abaixo do contrato de 93%" | Por extenso: "0,8 ponto percentual: era 92,2% em 2025" ("2 pontos percentuais" a partir de 2) |
| Um valor: R$ por km, km, horas, dias, anos | Em %: "↗ 1% vs 2025", "4% acima da meta de R$ 3,00" | A base: "1 a 13 de dezembro de 2025: R$ 3,09" |
| Uma contagem pequena (base abaixo de 20) | Na própria unidade: "↗ 3 a mais vs 2025", nunca "+75%" | "4 em 2025, 7 agora" |
| Um total grande em dinheiro | Em %: "↗ 3% vs 2025" | Os dois valores: "R$ 49,1 mi contra R$ 47,7 mi em 2025" |

Por que p.p.: o hub é lido por gestão e financeiro, onde "p.p." é o padrão e cabe na linha curta. O balão escreve por extenso para quem não conhece a sigla (decidido em 15/12/2026).

**Cuidados:**
- uma comparação principal por número, e as outras no tooltip ou na página;
- nunca dois percentuais que se contradizem lado a lado;
- mês incompleto se compara com os mesmos dias do outro mês;
- o balão da tendência diz a base com o mesmo recorte: indicador de período com os mesmos dias ("1 a 13 de dezembro de 2025: 17.300 km"), indicador de posição (idade, tamanho da frota) com a data ("13 de dezembro de 2025: 5,8 anos"). Nunca só "Dezembro de 2025" nem "em 2025";
- base pequena aparece em número absoluto ("3 a mais"), nunca "+150%".

**Antes e depois do produto.** Quando o cliente traz histórico de outro sistema (ordens do SAP, planilha antiga), todo gráfico e indicador do produto entende a mesma regra, sem configurar tela por tela:
- **um marco por empresa:** o dia em que ela começou a usar o produto, gravado uma vez na implantação. Todo gráfico com eixo de tempo marca esse dia com uma linha tracejada e o rótulo "Começou a usar o Truck";
- **o histórico importado fica à parte:** tabela própria, marcado com a origem, só leitura. Ordem do SAP continua ordem do SAP e não ganha número de OS. Nos gráficos, os meses de antes aparecem em cinza ("Histórico do SAP") e os de depois na cor da série;
- **só entra o que o histórico tem:** indicador que precisa de dado que a origem não trazia (serviço por serviço, mecânico, peça a peça, custo por km sem km) começa no marco. Antes dele, nada de zero nem de estimativa: a série simplesmente começa ali;
- **sem histórico, nada muda:** a série começa no marco e a comparação cai para a próxima da tabela acima que já tenha dado (mês passado em vez de ano passado). Enquanto não houver base, a tela diz "Base a partir de março" em vez de mostrar uma variação;
- **a comparação "antes × depois"** (média dos 12 meses antes do marco) é uma das comparações da tabela, usada no primeiro ano de uso, quando ainda não existe "mesmo mês do ano passado" dentro do produto.

Por quê: o cliente quer provar o efeito do produto desde o primeiro mês, e misturar dado de outra fonte com o nosso esconderia de onde vem cada número. Onde já está: mockup da Implantação, seção 5 (decidido em 16/12/2026).

## 6. Bom e ruim: cor de tom

- **Cada indicador declara a sua direção boa,** num lugar só, na definição do indicador. A tela pergunta ao indicador e não decide sozinha.
  - **Quanto menor, melhor:** custo, panes, espera, retrabalho, garantia perdida.
  - **Quanto maior, melhor:** disponibilidade, preventiva em dia.
  - **Dentro da faixa:** estoque, carga da oficina.
- **Verde e vermelho só onde há julgamento:** a variação, o marcador, o ícone, o trecho que passou da meta. O número, a barra inteira e o fundo continuam neutros.
- **Âmbar é "chegando perto"** (95% da meta, prazo em 7 dias). Dentro da variação normal, **sem cor**.
- **Nunca só a cor:** sempre ícone e texto junto.
- **Um texto colorido por cartão: a tendência.** A linha de julgamento pinta só o ícone (perigo, sucesso ou neutro). O texto fica em cinza, e o número que importa fica na cor normal, em negrito, para ser lido primeiro ("**1,6 p.p.** abaixo do contrato de 93%", "Abaixo da meta de **R$ 0,65**").
- **A tendência sempre tem o tom do que significa,** qualquer que seja o tamanho: disponibilidade que cai é perigo, custo que cai é sucesso, sem mudança fica cinza com "=". O tom vem da direção boa do indicador, nunca do sentido da seta. Ícone de tendência e texto, sem fundo (decidido em 15/12/2026, no lugar da pílula cinza que só ganhava cor fora da variação normal).

## 7. Gráficos

- **O tipo segue a pergunta:**
  - **"De que é feito?"** → barra de 100% com o percentual escrito, e o total à parte.
  - **"Qual pesa mais e o que mudou?"** → barra com a marquinha do ano passado.
  - **"Por que mudou?"** → ponte, ou "compramos mais ou ficou mais caro".
  - **"Quanto custa por unidade?"** → número, sem gráfico.
  - **"Como evolui?"** → linha no tempo.
  - **"Quem está abaixo da própria meta ou contrato, e por quanto?"** → barra divergente a partir de zero (p.p.): cada linha mostra a distância até a própria referência, abaixo para a esquerda em alerta e acima para a direita em sucesso, a pior primeiro, com o valor e a referência escritos à direita ("86,3% · contrato 92%"). Onde já está: Truck, Disponibilidade por …; `GapBarChart` do `@facter/ds-core`.
- **Título do gráfico é o nome do indicador** em toda tela viva (resumo, página de análise, ficha): frase curta, sem verbo, sem número e sem período ("Disponibilidade do SUZ4E21", "Disponibilidade por transportadora"). O gráfico muda com o filtro e o título não. É como fazem Stripe, Shopify, Datadog, Google Analytics, Amplitude e Power BI.
  - **A conclusão mora no insight:** a pílula violeta no ponto, gerada, com a origem ao passar o mouse, e só quando traz causa ou consequência que o gráfico não mostra ("7 rodotrens parados por lona" no ponto da Rota Verde). Sem nada a acrescentar, não há pílula.
  - **Toda afirmação da pílula bate com os pontos do gráfico:** o mês em que começa, o valor e a contagem.
  - **Título com a conclusão só em saída fixa:** relatório, PDF e e-mail de segunda, que não mudam com filtro.
  - Nunca narra as linhas. Abaixo do título só a legenda. Onde já está: todos os gráficos do mockup Ativos · fluxos de aprofundamento.
- **Cor fixa por categoria em todo o produto** (no Truck: Peças azul, Mão de obra laranja, Pneus verde-azulado, Socorro amarelo). O que não é categoria (variação, ranking) usa cinza com um destaque só. Uma cor nunca muda de sentido entre dois gráficos da mesma tela, e a categoria nunca usa verde nem vermelho.
- **Escala honesta:** barras de valores diferentes nunca com o mesmo comprimento, a não ser em barra de 100% com o percentual escrito.
- **O rótulo do eixo leva a unidade quando cabe** ("Até 1 ano", "1 a 2 anos", "9 anos ou mais"), e aí não há legenda de eixo. No notebook cabe sempre: cada número do eixo leva a unidade ("20 mil km", "10 paradas", "30 falhas"; % e R$ já vêm no número), alinhado à esquerda na borda do conteúdo do cartão (o mesmo x do título), e o gráfico começa 10px depois do número mais largo, medido pelo texto real ("21 mil km" ≈ 64px em Inter 12px), nunca uma margem fixa, e o total escrito sobre a barra também ("20,0 mil km"). Valor de barra do meio da ponte fica curto ("−2,0"). A legenda curta ("anos") só entra quando o rótulo precisa ser curto, como no celular ("1–2"). Rótulo sem unidade ("0–1") não diz o quê. A tabela do gráfico usa o rótulo completo. Onde já está: Ativos · fluxos, Idade e renovação.
- **Grade discreta:** de 4 a 6 linhas em passos redondos (0, 2, 4, 6, 8, 10), linha fina e clara (borda a 50%, 1px), a linha do zero um pouco mais forte (borda cheia). Os números dos eixos (vertical, horizontal e o do topo dos rankings) ficam menores e mais claros que os rótulos de categoria: 11px no notebook e 10px no celular, peso 400, cinza a 70%. Rótulo de categoria embaixo da barra (Meta, Rodotrem 2017) segue no tamanho normal, e o do assunto fica escuro. No celular, e só nele, a unidade do eixo vertical ("paradas", "mil km") fica acima do eixo, a pelo menos 12px do último número, alinhada à esquerda com os números, em cinza e menor (11px). No notebook ela vai nos números do eixo. Onde já está: Ativos · fluxos, Idade e renovação.
- **Faixa com nome no gráfico não entra na legenda:** a chuva já vem escrita dentro da faixa, e a legenda fica só com as séries. A pílula de um ponto fica onde não cobre nenhuma linha nem marca. Onde já está: Ativos · fluxos, Km entre falhas e Disponibilidade de todos os ativos.
- **A forma segue a pergunta:** quando a pergunta é a distância até uma meta, as barras saem da linha da meta. Abaixo da meta para a esquerda, na cor de alerta, com a diferença escrita ("−7,1 mil"). Acima para a direita, em neutro ("+2,1 mil"). A linha de que a tela fala fica na cor de perigo. O nome da meta fica na própria linha ("Meta 20 mil km"), com "abaixo da meta ◀ │ ▶ acima da meta" em cima, sem legenda separada. Contagem continua em barras a partir do zero. Duas listas de barras iguais na mesma página indicam que uma delas responde à pergunta errada.
- **"Como ler" em gráfico pouco conhecido:** um ⓘ à direita, no canto de controles do cabeçalho do cartão (ao lado de "Ver como tabela"), só na ponte, no gráfico de pontos, nas barras em torno da meta e na decomposição (nunca em linha ou barra simples). No notebook, passar o mouse no ⓘ (depois de 150 ms) ensina no próprio gráfico, sem nada por cima dele, e tirar o mouse desfaz: o resto apaga um pouco e três marcas numeradas apontam partes reais com os números reais. Cada marca tem duas linhas: o papel em cima, em semibold 13px na cor do texto, e o detalhe deste gráfico embaixo, em 12px apagado (na ponte: ① "Referência" / "a meta, 20,0 mil km", ② "Quanto cada grupo muda" / "Rodotrem 2017 tira 2,0 mil km do resultado", ③ "Resultado" / "todos os ativos, 18,4 mil km". Nos pontos: ① "2026" / "Rota Verde, 88,2%", ② "2025" / "91,6%", ③ "Contrato" / "dela, 94%", ou "Meta geral" / "93%"). A marca fica ao lado do ponto, nunca em cima. As três marcas aparecem juntas, com uma linha que fecha a lição ao lado do ⓘ ("Somando os grupos, o resultado fica 1,6 mil km abaixo da meta."), sem botão. Clicar no ⓘ fixa a lição (clicar de novo ou fora solta), e o foco do teclado no ⓘ também mostra. No celular, um toque abre e mostra uma marca por vez, com "Próximo" e "Entendi". O texto das marcas nasce do glossário "Como ler" (abaixo) com os valores do próprio gráfico. Na primeira vez que a pessoa encontra cada tipo, o ⓘ pulsa uma vez, depois fica quieto. O tour do "?" da barra do topo usa o mesmo texto quando passa por esses gráficos. Onde já está: Ativos · fluxos, Disponibilidade, Utilização e Confiabilidade.
- **"Quem explica a distância" é uma ponte:** da referência (meta, contrato) até o total, uma barra do meio por grupo, do maior para o menor. Cada barra do meio é a parte da distância que aquele grupo explica, ponderada pelo peso dele no total, e elas somam exatamente o total menos a referência. A que puxa para baixo na cor de alerta, a que puxa para cima em neutro, e a parte de que a tela fala na cor de perigo. Valor escrito em toda barra, ligação pontilhada entre eles, e o tooltip diz o fato e quanto a parte tira ou soma ("Rodotrem 2017: 9.800 km entre falhas, 18 falhas de freio · tira 2,0 mil km do resultado"). No celular, a ponte vira linhas na horizontal. Onde já está: Ativos · fluxos, Km entre falhas, da meta ao resultado (Confiabilidade).
- **Na ponte, as barras do total começam no zero ou levam a marca de quebra do eixo:** quando o zero achata as barras do meio, o eixo começa perto dos valores e as barras da referência e do total ganham o corte em zigue-zague na base. Nunca uma barra de total cortada sem a marca. Onde já está: Ativos · fluxos, Km entre falhas, da meta ao resultado.
- **Tooltip acompanha a linha sob o mouse** e some quando o mouse sai. Nunca o title nativo do navegador, que fica parado em outro lugar. Onde já está: Ativos · fluxos, todas as listas de barras.
- **Uma dica só para todo gráfico** → superfície clara do tema (`popover`), raio 12, sombra suave; o nome do que está sob o ponteiro (com a cor da série quando há séries); o valor grande (20px, Sora leve) com a comparação numa pílula do tom pelo significado ("−1,0 p.p." em alerta, "+1,1 p.p." em sucesso, "0,0 p.p." neutro); a referência embaixo, em cinza ("Meta geral 93%", "Contrato 92%"); depois de um traço, as outras séries que têm dado, uma por linha, nome à esquerda e valor à direita ("2025 · 92,6%"). Abre ao lado da marca, do lado vazio, sem cobrir o nome nem o valor de outra linha, e o teclado abre a mesma dica; no celular vira uma faixa embaixo, aberta pelo toque, que fecha no x → uma frase corrida numa caixa preta não se lê de relance, e a caixa que cobre a linha vizinha esconde o que se compara → mockup `analytics-ativos-fluxos` (seção Dicas dos gráficos); `ChartTooltip` do `@facter/ds-core`.
- **Linha de referência é neutra:** idade de renovação, contrato, meta e qualquer limite são tracejado curto (3 3), 1px, em cinza escuro (`muted-foreground`), com o rótulo em semibold, um tamanho menor (11px) e no mesmo cinza. Nunca preto, nunca a cor primária: a primária é do dado em destaque e do que se clica. Onde já está: Ativos · fluxos, todos os gráficos.
- **Cada linha com a própria referência:** quando cada item tem o seu alvo (o contrato de cada transportadora), não existe linha única. Cada linha ganha um traço curto no próprio valor, no mesmo cinza tracejado, com a legenda "┆ Contrato de cada transportadora" e o valor no tooltip. O conjunto (todos os ativos, as unidades, os tipos) se compara com a meta geral, numa linha só ("Meta 93%"), e o texto do conjunto fala em meta, nunca em contrato. Onde já está: Ativos · fluxos, Disponibilidade.
- **Um ponto fora da curva não achata os outros** → na barra divergente, quando a maior distância passa de 4 vezes a seguinte, o eixo para num passo redondo acima da seguinte, e a barra de fora sai cortada na borda com a marca de quebra e o rótulo inteiro ("−44,1 p.p."). Sem isso, um −44,1 p.p. joga o eixo para ±40 e o −0,7 some → Truck, Disponibilidade por …; `GapBarChart` do `@facter/ds-core`.
- **A referência de cada linha se nomeia na própria marca** → num ranking em que cada linha tem a sua referência (reserva planejada de cada unidade), o nome vai escrito uma vez sobre a marca da primeira linha ("planejada") e repete na dica; nada de chave tracejada vertical na legenda, que se lê como dois-pontos → Truck, Reserva por unidade; `BarRankChart` com `seriesLabels.referenceMark`.
- **Dois gráficos lado a lado pela largura que cabe, não pelo tamanho da tela** → cada um precisa de 520 px; abaixo disso eles empilham, e um ranking com menos de 680 px troca para ticks curtos com a unidade em cima e a nota embaixo da linha → Truck, Utilização (Km por ativo e Reserva por unidade, lado a lado num notebook de 1232 px).
- **Barra sempre começa no zero.** Quando a diferença é pequena entre percentuais próximos (disponibilidade de 88% a 96% por transportadora), usar pontos numa escala comum: um ponto por linha, o ano passado como traço cinza, a meta tracejada, o destaque no tom de acento e o valor na ponta. Barra num eixo cortado faz 4 p.p. parecerem 4 vezes pior. Onde já está: Disponibilidade por transportadora, unidade e tipo, no mockup Ativos · fluxos de aprofundamento.
- **Gráfico no tempo (o modelo aprovado):**
  - compara com o mesmo período do ano anterior;
  - épocas em faixas suaves com o nome dentro (chuva, safra);
  - meta tracejada, com o valor na ponta;
  - decisões marcadas com número;
  - a dica do gráfico com os dois anos;
  - "Ver como tabela", porque a tabela traz os dois anos que a linha não escreve;
  - faixa da variação normal quando ajuda.
- **"Ver como tabela" só quando a tabela mostra o que o gráfico não escreve:** linha no tempo com dois anos, pontos em que 2025 é só um traço, várias séries. Gráfico com todo valor escrito e nenhuma série escondida (barras da idade, com o número em cada barra) não tem a troca; a planilha sai em "Exportar planilha" da página. Onde já está: Ativos · fluxos.
- **Clicar num gráfico filtra a página** (com chip removível), e arrastar no tempo foca um período.
- **A tabela espelha o gráfico e troca no lugar.** "Ver como tabela" vira a tabela no mesmo cartão e o botão passa a "Ver como gráfico". No gráfico no tempo, uma linha por mês: Mês, os dois anos, Diferença (p.p. para porcentagem, % para valor, cor pelo significado e seta), a meta ou o contrato com alerta no mês fora dele e "O que aconteceu", com as faixas, decisões e pílulas do gráfico no mês em que começam. O mês aberto diz até que dia ("Dez · até o dia 13"). Números alinhados à direita com algarismos de mesma largura. "Baixar em Excel" no canto de cima, no padrão da seção 10. No celular, a tabela rola de lado com o Mês fixo. Onde já está: Disponibilidade da frota e Custo de manutenção por km, no mockup do hub.
- **Estrelinha = o que o sistema encontrou ou respondeu** (insight, anotação, Perguntar); nunca em estado, botão comum ou novidade. Ícone de dica ou aviso comum é outro (ⓘ).
- **Tamanho do insight, pelo alcance do que explica:**
  - **ponto** explica um número ou um ponto do gráfico: uma linha sob o número ou uma pílula no gráfico. Nunca abre no lugar. Clicar leva à página que explica (ex.: Variação do custo). A origem aparece ao passar o mouse, num balão claro;
  - **linha sob um número só quando diz o que o resumo da tela não diz.** Nunca no número principal quando o resumo explica esse mesmo número, e nunca empilhada com uma linha de julgamento colorida, a não ser que traga um fato novo. Ela vai para um número menor cuja causa não está no resumo ("Mão de obra por km" com "Hora extra caiu 18% com o turno da noite"). O número principal fica com nome, valor, tendência e uma linha de julgamento (decidido em 15/12/2026);
  - **resumo da tela** é um só cartão logo depois das linhas de números e antes do gráfico, fechado por padrão, abre pela seta. A ordem da tela é quanto está, por quê, desde quando (o gráfico), o que fazer e onde aprofundar. **Nunca repete o número principal:** diz o que explica a distância ("O que explica os 1,6 p.p.: Rota Verde parada por lona e cavalos acima da idade de renovação"), com a base embaixo ("668 ativos"). **Aberto, lista todas as causas com o tamanho de cada uma**, mesmo as que não pedem ação (chuva), e a sobra como "Outros", somando a distância (0,9 + 0,7 + 0,3 − 0,3 = 1,6 p.p.). Aberto, um subtítulo diz o que se explica só quando traz um fato que o título não tem ("O que deixa dezembro R$ 170 mil acima da meta" mostra o total em reais, e "O que deixa todos os ativos 1,6 p.p. abaixo da meta geral" repete o título e sai) e cada parte vem numa linha, da maior para a menor: barrinha do quanto explica, nome, valor em negrito alinhado e o motivo apagado. As linhas não são links: passar o mouse acende onde a parte mora na tela. Uma ação só, no rodapé, à direita, que diz a página aonde leva: "Ver a variação do custo" (na OS, "Ver o histórico da OS"). Abre e fecha só pela seta, sem rótulo. No celular, a barra fica acima do texto. Na OS ("O que esta OS diz"), um ponto de gravidade no lugar da barra. Abrir empurra o conteúdo, e a tela lembra se ficou aberto. Substitui a pílula de contagem na barra do topo e o cartão que abria em cada número;
  - **o insight mantém uma comparação só do título à lista** ("O que explica os 4% acima da meta" e, aberto, "O que deixa dezembro R$ 170 mil acima da meta"). No resumo da tela, o indicador é o do número principal logo acima, e a distância nomeia a comparação ("os 4% acima da meta", "os 1,6 p.p."). Fora dele, o insight nomeia o indicador. A outra comparação, como contra o mês anterior, fica na página que explica;
  - **grupo sem valor na dimensão nunca é causa, fica em "Outros"**: quando o resumo ou o insight diz o que explica a distância, os ativos sem unidade, sem oficina responsável ou sem ano de fabricação entram só em "Outros", e se só eles explicariam, a explicação passa para a próxima quebra (ou o bloco some) → "Sem unidade" não é uma parte em que alguém possa agir e lido como causa engana → Truck, Analytics · Ativos, resumo e Disponibilidade (a frota própria, sem transportadora, continua sendo grupo com nome).
  - **análise** responde uma pergunta inteira: uma página ou a resposta do Perguntar.
- **Família do insight** (no DS, o componente `Insight` com `size`; a faixa reaproveita o `SuggestionCard`):

  | Tamanho | Onde | Fundo | Medidas |
  | --- | --- | --- | --- |
  | `linha` | sob um número | nenhum | ícone 14, gap 8, texto 14/20 |
  | `pilula` | anotação no gráfico, com linha fina até o ponto | fraco | altura 28, padding 0 12, raio 999 |
  | `faixa` | resumo da tela, fechado por padrão | suave | padding 12 16, raio 12, chip 32 (raio 8), ícone 16, gap 12 |
  | `cartao` | resposta do Perguntar, e-mail de segunda, celular | suave | padding 16, raio 16, ícone 16, gap 12 |

  - o mesmo em todos: a estrelinha alinhada à primeira linha do texto; um tom só, com o fundo crescendo com o tamanho; a conclusão em peso normal e só o número em negrito; a origem como o período e a base contada pelo nome do que é ("212 OS", "9 notas"); base pequena vira o fato contado ("Só 9 notas até agora") em âmbar suave; abrir e fechar em 200 ms (altura e opacidade); carregando em esqueleto no fundo fraco do tom; claro e escuro. Escala de espaço 4 · 8 · 12 · 16;
  - **tom próprio `insight`** (`--insight`, `--insight-soft`, `--insight-faint`, `--insight-ink`), violeta suave, aprovado com o mockup de insight em 15/12/2026. Serve só para insight, nunca para marca, link, sucesso, perigo, alerta ou cor de categoria. **A estrelinha tem uma cor só na tela inteira:** busca, Perguntar e todo insight;
  - sem link solto, sem painel "Por que" separado, sem pílula de contagem no topo e sem botão flutuante. O tooltip escuro fica só para o valor de um ponto do gráfico. Sem degradê.
- **Veredito não é insight:** o cartão do efeito de uma decisão é o cartão de resultado, no tom do resultado (sucesso, perigo, neutro), sem violeta e sem estrelinha.

- **Nunca descrever o que a tela já mostra.** Legenda, faixas, eixos, período do filtro e comparação já estão na tela. Uma linha que os repete ("Disponibilidade contra o mesmo mês de 2025", "1 a 13 de dezembro" com o filtro aberto) sai. Subtítulo ou linha de explicação só existe para um fato que não está visível (o total de R$ 170 mil que as barras somam, a base de 212 OS).
- **Marca sem rótulo sai do gráfico.** Colchete, faixa ou traço só ficam se disserem o que marcam.

### Como ler (glossário)

Um texto por tipo de gráfico, igual em todo o produto. É a base das marcas numeradas, que trocam o genérico pelos valores do gráfico aberto. No mockup, o objeto `CHART_GUIDES` (com `ann` e `foot` para as marcas).

- **Ponte:** Cada barra do meio é quanto um grupo piora (laranja) ou melhora (cinza) o indicador. A primeira barra é a referência e a última, o total.
- **Gráfico de pontos:** Cada ponto é o valor de 2026. O traço cinza é 2025 e o tracejado, o contrato ou a meta. Quanto mais à direita, melhor.
- **Barras em torno da meta:** A linha do meio é a meta. Barra para a esquerda fica abaixo dela (laranja) e para a direita, acima (cinza). O número diz a distância.
- **Decomposição:** Cada caixa abre o total em partes, da esquerda para a direita. A barra de cada caixa compara com a meta, no tracejado. O caminho destacado leva à parte que mais pesa.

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
- **O efeito compara o antes e o depois contra o mesmo período do ano anterior** e conclui: melhorou, sem efeito claro, piorou, **voltou antes da ação** ou ainda é cedo. "Voltou antes da ação" vale quando o indicador volta à referência antes de a ação ser marcada como feita; o cartão pergunta "Foi feita" ou "Não precisou", sem creditar a ação → atribuir à decisão uma melhora que veio sozinha ensina a decisão errada → Truck, Analytics · Ativos, mockup `analytics-ativos-fluxos` seção 11.
- **Ao agir, o cartão sai de Precisa de atenção** e o efeito volta numa linha embaixo dos cartões e em Em andamento, com o antes e o depois na escala do próprio indicador e a marca numerada da decisão no gráfico mensal → Truck, Analytics · Ativos, seção 11.
- **O resultado vem num cartão de veredito** (no tom do resultado, sem violeta e sem estrelinha):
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
- **"Exportar planilha" de uma página sai do servidor, num lugar só:** a página manda os mesmos filtros da tela e a API escreve o XLSX em stream (ExcelJS `WorkbookWriter`), lendo em blocos de 500 linhas e com teto de 10 mil linhas (acima disso, `EXPORT_TOO_LARGE`, que a tela traduz como pedido de recorte menor). A permissão e o alcance de base são os da lista, e o texto do arquivo vem de um arquivo de tradução por idioma (`Accept-Language`). Por quê: o mesmo motor e as mesmas definições da tela, e memória que não cresce com o cliente (10 mil linhas: 0,5 s e +49 MB de pico). Onde já está: Truck, `apps/api/src/platform/export/` (`writeXlsx`, `sendFile`, `MAX_EXPORT_ROWS`) e Ativos com falha (`GET /analytics/assets/failing/export`).

## 11. Texto em tela de dados

**Quem lê:** o hub de análise é lido por gestores, coordenadores e financeiro, nunca pelo pátio. O texto usa o vocabulário de gestão que eles leem todo dia: p.p., orçamento, centro de custo, contrato, variação, previsão, km entre falhas. O vocabulário do pátio fica nas telas de operação. Continuam proibidos o jargão de sistema (registros, ids, códigos de status), duas ideias numa linha e número sem indicador, período ou comparação. Frase vaga ou coloquial, que um gestor não usaria num relatório ("o que puxa", "dinheiro parado"), vira o termo preciso.

Valem as regras de [Copy](./copy.md), com atenção a estas:
- **uma ideia por linha,** sem ponto e vírgula;
- **subtítulo só quando ajuda a decidir.** Nunca para explicar o cálculo, repetir o título ou repetir o período que já está no filtro;
- **nunca descrever o que a tela já mostra:** legenda, faixas, eixos, período do filtro e comparação já estão na tela. Linha de explicação só para um fato que não está visível;
- **a causa num insight diz o tamanho:** "quase tudo por pneus e peças", "metade por pneus". Quando as causas têm tamanho parecido, o insight fica sem causa e a lista mostra. Nunca "puxado por";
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
   - tabela que não passa nos seis pontos do §2 (ordenar uma medida sem barra, vão morto, tipos misturados sem grupo, sem a referência, negrito sem motivo, valor repetido em toda linha).
3. **Cada número e cada frase de dado responde:**
   1. qual indicador, com sujeito explícito ("O custo por km deve fechar", nunca "Dezembro deve fechar");
   2. qual período;
   3. contra o quê (meta, mesmo período do ano anterior, mês anterior);
   4. título e detalhe usam a mesma comparação, e a outra fica na página que explica;
   5. as partes somam o todo, ou a sobra aparece como "Outros";
   6. o mesmo número tem o mesmo valor em toda a tela;
   7. o link diz o destino ("Ver a variação do custo", nunca "Ver mais" ou "Ver a análise completa").
   8. o título de cada gráfico é o nome do indicador, sem verbo, número ou período, e a conclusão, quando existe, está numa pílula que bate com os pontos.
   9. **título de gráfico ou cartão sem vírgula** → o recorte ("por tipo", "por grupo", "mês a mês") o próprio gráfico já mostra, então sai do título ou entra numa frase natural ("Custo por km ao longo da vida", nunca "Custo total por km, por idade"), e o mesmo vale para rótulo e cabeçalho de faixa ("menor custo R$ 2,90 por km aos 9 anos") → a vírgula no título soa como planilha e empurra o nome do indicador para longe → mockup `analytics-custo` (Resumo e páginas 1 a 4).
4. **Trava antes de subir:** `npm run check:mockups` (e o gancho de pre-push do `facter-docs`) recusa ponto e vírgula, travessão, link genérico, palavra de sistema ("registros", "poucos casos", "alta confiança"), "puxado por" e frase que começa pelo período sem o indicador. O resto da lista acima é revisão de quem desenha.
5. **Tela de que a pessoa não gostou** ganha duas direções em mockup antes de qualquer remendo.

## 13. Antes de mostrar uma página de pilar

Lista curta para passar em **cada estado** de um resumo ou página de pilar. O detalhe está nas seções indicadas.

- **Cada pilar no próprio mockup, com as peças de um lugar só** → `static/mockups/truck/analytics-<pilar>/` com o conteúdo do pilar, carregando casca, filtros, cartões, estados e gráficos de `analytics-shared/`; gráfico novo nasce em `analytics-shared/charts.js`, não no pilar → um pilar dentro do mockup de outro confunde quem revisa, e peça copiada diverge → `analytics-ativos-fluxos` e `analytics-custo`.

**Fluxo**
- Resumo: uma pergunta por linha, um número grande e leve com sujeito, período e comparação ([§4](#4-número-grande-indicador)). Cada bloco leva à página dele, e o link diz o destino.
- Profundidade por perguntas guiadas. A camada mais funda é a mais simples: uma frase que responde, uma lista, linhas que levam aonde se age ([§2](#2-aprofundar-sem-se-perder)).
- Clicar num mês de linha mostra a lista do mês embaixo, no padrão das Paradas ([§2](#2-aprofundar-sem-se-perder)).
- Cartão = 5 primeiros em lista de barras + "Ver as N …" (N segue os filtros). A página inteira: título só na barra do topo, chips numa linha, Exportar planilha à direita, números à direita com barra fina e seta da ordem, coluna some quando o filtro deixa um valor só, scroll infinito com "Carregando mais …", cartões no celular.
- Linhas levam à Ficha do ativo ou à OS.

**Números**
- Porcentagem → p.p., valor → %, contagem pequena → a própria unidade. Cor pelo significado do indicador. Sem comparação dentro de ±5% ou com base pequena ([§5](#5-comparações-qual-usar), [§6](#6-bom-e-ruim-cor-de-tom)).
- Comparação curta com a referência no tooltip. Título e detalhe com a mesma comparação. Partes somam o todo ou "Outros". O mesmo número com o mesmo valor em toda tela ([§12](#12-antes-de-mostrar-uma-tela-de-dados)).
- Base pequena: "Só N … até agora" com o triângulo âmbar ([§3](#3-onde-agir)).
- Vocabulário de gestão, uma palavra por conceito em cartão, lista, Ficha e planilha ([§11](#11-texto-em-tela-de-dados)).

**Gráficos e tabelas**
- Linha mensal no padrão do `YoYLineChart`: mês aberto tracejado e vazado, valor do fim só na série principal e pela direção, Meta à esquerda, domínio justo ([§2](#2-aprofundar-sem-se-perder), [§7](#7-gráficos)).
- Parte de um todo → primário (categorias de custo com a cor fixa). Contribuição para uma distância → perigo ou sucesso. Violeta só no insight.
- Nada de lista simples: ranking vira lista de barras, grupos que não se comparam ficam separados, a referência aparece ([§2](#2-aprofundar-sem-se-perder), seis pontos).

**Filtros e estados**
- Menu de filtro só com opções que têm dado, contagem à direita. Sem resultado: canvas pontilhado, ilha de 580 px e cartões de escolha com prévia. Mês que começou hoje: um cartão "Mês passado inteiro".
- Todo estado: carregando, vazio, sem resultado, sem permissão (diz uma vez o que está escondido), poucos casos, erro, celular, escuro.

**Visual e texto**
- Ilhas suaves no fundo cinza, sem borda nítida em tudo, neutros na maior parte, primário em três níveis, botões cheio, suave ou texto. Sem barra lateral colorida, sem degradê.
- [Copy](./copy.md): benefício primeiro, sem travessão, sem "X, não Y", palavra que importa primeiro, nada que a tela já mostra.

**Planilha e processo**
- XLSX com os filtros na primeira linha e a aba "Como ler", na ordem da tela ([§10](#10-relatórios)).
- "E se não der?" em cada estado, comparar com o pilar já aprovado, números coerentes com a demonstração.

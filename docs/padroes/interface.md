---
title: Interface
sidebar_position: 1
tags: [padroes, interface, ux, design]
---

# Padrões de interface

Decisões de interface que valem para **todos** os produtos Facter (Truck, TechCare, Shop, Chef, Vagas, Hub). Tomou uma decisão de tela que serve para mais de um lugar? **Registra uma linha aqui, no mesmo PR.** Antes de criar uma tela, leia esta página e **repete o padrão; não reinventa**.

Formato de cada entrada: **quando** acontece, **o que usar**, **por quê**, e **onde já está** (pra copiar).

---

## Trocar de contexto × filtrar

**Quando:** a pessoa muda o que a tela **é** (ex.: ver Itens, depois Categorias, depois Extras do catálogo) vs. apenas **recortar** o que já está na tela (ex.: filtrar os itens por categoria).

**Use:**
- **Trocar de contexto** → **tab em estilo de link** (`Tabs` do `@facter/ds-core`). A descrição da tela acompanha a tab ativa.
- **Filtrar dentro do contexto** → **chip pequeno** (`FilterChip` / `FilterChipGroup`), com a opção "geral" em tom muted.

**Por quê:** contexto muda o conteúdo da página; filtro só reduz o que já está nela. Misturar os dois (tab que filtra, ou chip que troca de tela) confunde o que é navegação e o que é recorte.

**Onde já está:** `facter-shop-web/src/features/items/components/items-screen.tsx` (tabs Itens/Categorias/Extras) e `FilterChipGroup` nas listas do Truck.

- **Reagrupar um gráfico** (a mesma medida por transportadora, oficina, unidade ou tipo; falhas por sistema ou por componente) → **a escolha mora no título**: a última palavra é o gatilho do menu ("Disponibilidade por [oficina ˅]"), em `primary-ink` com a seta, sublinhado ao passar o mouse, área de toque de 40 px no celular; o menu diz "Agrupar por" e lista cada opção com quantas linhas ela tem ("5 oficinas"); no celular abre como folha de baixo → não é troca de contexto nem filtro, então não é tab nem chip, e assim o título sempre diz o que está na tela → mockup `analytics-ativos-fluxos` (Disponibilidade e Utilização).

**Faixa de filtros no celular:** o `SegmentedControl` de filtro vai numa linha só (`fullWidth={false}`, `className="w-max whitespace-nowrap"`) dentro de uma faixa que rola sozinha (`-mx-4 min-w-0 overflow-x-auto px-4`). Nunca deixar a pílula quebrar o rótulo ("Em / aberto", "Tudo / 10") nem a página rolar para o lado. Onde já está: Pedidos, Cobranças e Novidades do `facter-shop-web`.

**Barra de filtros de select (Analytics e listas com vários recortes):**
- **Quando:** a tela tem vários filtros de escolha única lado a lado (período, de quem é o número, unidade, tipo).
- **O que usar:**
  - Todos na mesma família de chip, inclusive o de quem é o número. Nada de segmentado no meio dos chips.
  - No valor padrão, o chip fica apagado (`muted`) e sem X.
  - Com outro valor escolhido, o chip fica azul e ganha um X dentro dele, que volta só aquele filtro ao padrão (`aria-label` "Limpar filtro de unidade"). O X é o que diz que aquilo não é o padrão.
  - A ordem no chip escolhido é nome, X e seta ("Parceiros × ˅"). O X é um alvo próprio; o resto do chip, seta incluída, abre o menu.
  - O anel de foco contorna o alvo inteiro: o chip todo, seta incluída, quando o foco está no menu; só o X quando está no X. Nunca corta o chip no meio.
  - O período padrão ("Este mês") não tem X. Escolhido outro período, o X volta.
  - O período mostra o nome ("Este mês", "Últimos 30 dias"), e as datas ficam no menu e na dica.
  - "Limpar" só aparece com dois ou mais filtros fora do padrão.
  - No menu, a opção geral ("Todas as unidades") fica em `muted` mesmo escolhida.
  - No celular a faixa rola sozinha, o chip e o X têm 40 px de alvo (X de 24 px dentro), e o menu abre como folha de baixo com a pergunta no título.
- **Por quê:** estilos misturados e o mesmo azul para padrão e escolha não deixam ver, num olhar, o que está recortando o número. O X mostra o recorte e desfaz um de cada vez.
- **Onde já está:** mockup `analytics-hub` (seção Filtros) e `analytics-ativos-fluxos`; `FilterSelect` e `FilterClearAll` no `@facter/ds-core`; Truck, Resumo de Ativos.

---

## Opção neutra e ação num select

**Quando:** um select/dropdown tem, além das opções de dado, uma opção **neutra/baseline** (ex.: "Sem categoria", "Geral", "Todos") e/ou uma **ação** (ex.: "+ Nova categoria").

**Use:**
- **Opção de dado** (ex.: "Teste") → estilo normal.
- **Neutra/baseline** → **tom muted/cinza**. É ausência de escolha, não compete com os dados.
- **Ação de criar** → **destacada** (accent + o "+") e **separada** do grupo (divisória), porque é ação, não valor.

**Por quê:** baseline e ação não são "mais uma opção". Tratá-las igual faz a pessoa ler "Sem categoria" como se fosse uma categoria e "+ Nova" como se fosse um item. A cor e a posição dizem o papel de cada uma. É a mesma lógica da "opção geral em muted" nos chips de filtro.

**Trava:** está no DS (1.46.0). Baseline usa `<SelectItem variant="muted">`, que fica cinza mesmo quando escolhida. A ação usa `<SelectSeparator />` + `<SelectItem variant="action">`, que já desenha o "+" e não leva o check. Não estilizar na mão. **Onde já está:** "Aparece em" no cadastro de produto do Shop.

---

## Texto de exemplo é cinza, valor é escuro

**Quando:** um campo ainda sem valor mostra um texto de exemplo ("Escolha o plano", "Selecione...", "dd/mm/aaaa").

**Use:** o texto de exemplo em `muted-foreground`. Só o valor escolhido sai na cor do texto. Vale para todo campo: `Input`, `Textarea`, `Select`, `Combobox`, `DatePicker`.

**Por quê:** na cor do valor, o exemplo parece já escolhido, e a pessoa pula o campo achando que está preenchido.

**Onde já está:** `facter-design-system` 1.44.1 (`Select.tsx`, `data-[placeholder]:text-muted-foreground`). Os outros campos do DS já faziam assim.

---

## Campo não puxa o histórico do navegador

**Quando:** qualquer campo de texto (`Input`, `Textarea`, `NumberInput`, e as versões `Form.*`).

**Use:** `autoComplete="off"` em todo campo de dado do negócio (cargo, peça, placa, busca). O valor real (`username`, `current-password`, `email`, `tel`) só onde a pessoa digita **os próprios** dados, como no login.

**Por quê:** sem isso o navegador oferece tudo o que já foi digitado em qualquer campo parecido: no cadastro de cargo aparecia "capacitor" e "lona 4516".

**Onde já está:** Truck, com trava no lint (`eslint.config.mjs`: campo sem `autoComplete` reprova). **Trava ideal:** o DS já vir com `off` por padrão.

---

## Diálogo lidera pelo título

**Quando:** qualquer diálogo de ação (criar, editar, confirmar).

**Use:** título com **verbo + objeto** ("Registrar ajuste", "Abrir OS"). **Não** usar `ActionDialog.Context` (o eyebrow com ícone que repete o que está sendo mexido) por reflexo — só quando agrega significado de verdade.

**Por quê:** o título já diz o que vai acontecer; o contexto repetido vira ruído.

**Onde já está:** `facter-docs/docs/truck/engenharia/padroes/interface-e-ux.md`.

---

## Botões do diálogo nunca descem

**Quando:** o rodapé de qualquer diálogo, com a linha de consequência ao lado dos botões.

**Use:** a consequência encolhe e quebra o próprio texto; os botões ficam sempre na mesma linha, à direita. Num diálogo pequeno, a consequência fica curta ("Sai do Shop na hora"); o detalhe vai na descrição embaixo do título.

**Por quê:** botão que desce para outra linha parece outro bloco e quebra o ritmo de confirmar; no diálogo pequeno acontecia com qualquer frase um pouco maior.

**Onde já está:** mockup da equipe do Hub (`static/mockups/hub/equipe`). Celular continua com os botões ocupando a largura, embaixo.

---

## Cor só por token de tom

**Quando:** qualquer cor com significado (deu certo, atenção, erro, informação).

**Use:** os tokens de tom do DS (`success`, `warning`, `danger`, `primary`, `info`) com `-ink`/`-soft`. **Nunca** literal do Tailwind (`text-green-600`, `bg-amber-50`).

**Por quê:** literal não troca com o tema (o modo escuro não vem junto) e a mesma ideia fica com tons diferentes em telas diferentes.

**Onde já está:** `facter-design-system` (`src/utils/tone.ts`).

---

## Tooltip quase preto

**Quando:** qualquer tooltip, em qualquer produto, no tema claro e no escuro.

**Use:** o `SimpleTooltip`/`TooltipContent` do DS sem `variant`. O padrão é o balão quase preto (cor `tooltip` do preset, igual nos dois temas). As variantes `light`, `dark` e `inverted` ficam só para caso pensado.

**Por quê:** o balão branco some em cima de cartão branco, e o `inverted` fica branco no modo escuro. Com o padrão certo no DS, ninguém precisa lembrar de passar a variante.

**Onde já está:** `facter-design-system` (`Tooltip.tsx`, cor `tooltip` no `tailwind-preset.ts`).

---

## Toda tela entrega todos os estados

**Quando:** qualquer lista ou tela de dados.

**Use:** skeleton (carregando), vazio (nada ainda), sem resultado (busca/filtro), sem permissão, erro, e paginação — **de uma vez**. Carregamento com skeleton; `dots` só no scroll infinito ou quando não há layout pra espelhar.

**Por quê:** estado faltando é bug que aparece só em produção, com o cliente na frente.

- **Estado de página inteira mostra o fantasma da página e a próxima ação** → quando a página não tem nada para mostrar: a mensagem ocupa o lugar do topo da página, na largura do conteúdo, e embaixo vêm os gráficos da própria página como contorno discreto (linha, barra, pontos, prazos), sem número, sem a pílula cinza do carregando e sumindo para baixo num degradê; vazio traz os passos que fazem a página aparecer, numerados numa coluna, com uma barra fina de progresso ("1 de 3 feito"), o primeiro pendente como botão principal, os outros com link e o feito apagado numa linha só; sem permissão usa o mesmo fantasma, só com formas genéricas, e um cartão com o cadeado e o botão que manda o pedido a quem administra, nomeado, e o estado "Pedido enviado"; erro com dado anterior mostra a página com o último dado e um aviso no topo ("Mostrando os dados das 14:32") com "Tentar de novo"; erro sem dado anterior usa o mesmo lugar com "Tentar de novo"; sem permissão e vazio não mostram filtros; o quadro do mockup mostra uma tela de notebook (900 px) ou de celular → ilha pontilhada com ícone parece tela que ninguém desenhou, cartão baixo sobre um vazio parece tela quebrada, cartão flutuando corta os gráficos, fantasma em pílulas se confunde com o carregando, e o fantasma mostra o que vem e transforma o vazio no próximo passo → Truck Analytics, Custo (Resumo, Custo evitável, Variação do custo por km), `CUST` em `analytics-custo/cu.js`.
- **Cartão sem dado dentro de página com dado some ou vira uma linha** → quando um cartão de uma página com dados fica sem dado: o cartão cujo gráfico não tem dado desaparece; se o fato importa, vira uma ilha fina de uma linha (ícone e frase), e o cartão vizinho ocupa a linha inteira; nunca um título de gráfico sobre uma frase explicando a falta, nunca um cartão esticado quase vazio → cartão vazio esticado ao lado de um cheio parece erro e repete o que outro gráfico já mostra → Truck Analytics, Custo página 1 (garantia sem nada para cobrar, só garantia).
- **Faixa que convida a cadastrar tem duas linhas e o link ao lado** → quando falta um cadastro para a página mostrar algo (valor de compra, orçamento, tempo padrão, valor da hora parada): ícone; na linha 1 o benefício em negrito ("Veja a idade de menor custo e a ordem de troca contra o orçamento"); na linha 2, embaixo e apagado, como fazer, no imperativo ("Cadastre o valor de compra e o preço do ativo novo de cada tipo"); o link numa linha só (`white-space: nowrap`), à direita e centralizado na altura, dizendo o destino ("Cadastrar na política do tipo"); no celular o link desce para baixo das duas linhas → benefício e como fazer numa frase só viram parágrafo, e link que quebra em duas linhas parece texto → Truck Analytics, Custo páginas 4, 5 e 6 (`.iv` em `cu.css` e `.md-note` em `mobd.css`).
- **Sem resultado de filtro espera uma escolha, então usa a tela pontilhada** → a área de conteúdo inteira vira a tela de pontos suaves, que somem nas bordas (máscara radial), como em toda área que espera uma escolha; por cima, uma ilha branca com a sombra suave, o ícone num quadrado `primary-soft` de 36 px ao lado do título que nomeia a combinação filtrada e de uma linha cinza, e as saídas como cartões de escolha em superfície cinza, sem borda, que sobem de leve no hover e ganham anel primário no foco, cada um mostrando a prévia da própria resposta (número grande e leve, contagem e linha dos 12 meses); no escuro, os pontos num tom acima da superfície; nada de halo nem de botão primário "Limpar filtros" repetindo o "Limpar" dos chips → o vazio de filtro é um ponto de escolha com saídas conhecidas, e a prévia diz antes do clique o que cada saída mostra → Truck Analytics, Resumo de Ativos (mockup de fluxos de Ativos); regra de texto e contagem nos menus em `analise.md`.

---

## Seção sem dado não aparece; quando cabe, vira CTA

**Quando:** uma seção depende de dado que pode não existir ainda (ex.: preço na landing enquanto o produto não tem plano no Hub; depoimentos, banners, integrações).

**Use:** se o dado não veio, a seção **some** — nada de placeholder, "em breve" ou valor inventado. Onde a ausência tem uma próxima ação óbvia (preço → "fale com a gente" / "começar"), o buraco **vira um CTA** que direciona, em vez de sumir calado.

**Por quê:** seção vazia parece bug e preço hardcoded vira mentira no dia que ninguém atualiza. Sumir mantém a página honesta; o CTA transforma a ausência em caminho. O par de arquitetura disso (preço sempre do Hub) está em `arquitetura.md`.

**Onde já está:** `facter-landing/app/techcare/Planos.tsx` — sem plano no Hub, a seção de preço não renderiza e entra o CTA. (Shop hoje tem `plans: []` no Hub, então nasce já nesse modo.)

---

## Mobile-first não é mobile-only

**Quando:** telas de gestão (painel, notebook).

**Use:** o desktop é **projetado**, denso e comparativo — não a tela de tablet esticada.

**Por quê:** quem decide no notebook precisa de densidade; quem opera no celular precisa de toque. São telas diferentes.

---

## Área de trabalho vazia, esperando uma escolha ao lado

**Quando:** a tela tem uma lista de um lado e o trabalho do outro, e nada foi escolhido ainda (planta de pneus, editor de modelo, começar checklist).

**Use:** o `EmptyState` do DS com `surface="canvas"`: fundo pontilhado na cor de borda do tema, ícone no círculo `primary-soft`, título que diz o que escolher e uma dica curta. Se houver o que retomar, um cartão "Continuar de onde parou" por cima dos pontos.

**Por quê:** o vazio com textura diz "aqui vai aparecer o trabalho" sem parecer tela quebrada, e o mesmo visual em todo produto dispensa reinventar a cada tela.

**Onde já está:** `facter-design-system` (`EmptyState`, desde a 1.43.0); no Truck, a movimentação de pneus e os modelos de checklist.

---

## Título da tela uma vez só, na barra do topo

**Quando:** toda tela, em qualquer produto.

**Use:** o nome da tela na barra do topo, com o grupo do menu em cima (eyebrow) e o nome embaixo, os mesmos textos do menu lateral. O corpo da tela não repete o nome com título grande nem cabeçalho de página. O que é do conteúdo (a placa aberta, o cliente, o pedido) continua no corpo.

**Por quê:** repetir o nome gasta a altura que a área de trabalho precisa e cria dois nomes para a mesma tela ("Movimentação" na barra, "Movimentação de pneus" no corpo).

**Onde já está:** Truck, modo console da casca (`useConsoleMode`), com receita em `truck/engenharia/padroes/interface-e-ux.md`, seção 15; checklists e pátio já seguem.

---

## Contadores lado a lado têm o mesmo peso

**Quando:** uma fileira de cards de número clicáveis (contadores do Início, resumos no topo de lista).

**Use:** todos com a mesma borda e o mesmo fundo. O que pede ação aparece na lista logo abaixo (botão Confirmar, chip de status), nunca numa borda forte só num card.

**Por quê:** num grupo de cards clicáveis, borda forte em um lê como "selecionado", não como "urgente".

**Onde já está:** mockup `shop/inicio`. O painel do Shop em produção ainda tem a borda em "Pedidos novos" (`Kpi` com `hot` em `home-screen.tsx`) e sai quando o Início novo for implementado.

---

## Cadastro novo começa rápido; o completo abre em "Mais detalhes"

**Quando:** um cadastro que a pessoa repete muitas vezes seguidas (produto, peça, item) e que tem muitos campos opcionais.

**Use:** criar abre só o que o registro precisa para existir (no produto: fotos, nome, preço, categoria), com o resto vindo de padrão do negócio (ex.: "Pronta entrega" pelo tipo da loja). Um botão **Mais detalhes** abre o formulário completo, com o mesmo estado, sem perder o que foi digitado. Editar abre completo. **Salvar e cadastrar outro** limpa o formulário e mantém o que costuma repetir (categoria, preço). **Duplicar** cria uma cópia fora da loja (rascunho).

**Por quê:** uma cliente com 150 peças desistiu do formulário completo e voltou para um catálogo pronto mais simples (nov/2026). O campo opcional não pode atrasar quem só quer pôr a peça no ar.

**Onde já está:** Shop, `item-dialog.tsx` (modo rápido, várias fotos de uma vez, salvar e cadastrar outro) e Duplicar no menu do catálogo; protótipo em `static/mockups/shop/cadastro-rapido`.

---

## Classificação que falta vem do padrão do registro, à vista

**Quando:** um registro precisa de uma classificação (componente, categoria, motivo) que quase sempre é a mesma para o tipo escolhido, e quem registra não deve parar para escolher.

**Use:** o campo aparece já preenchido com o padrão do tipo, editável, com uma dica discreta no rótulo ("Componente · padrão do serviço"). Trocar o valor tira a dica. Não pede toque a mais e não bloqueia o botão principal. Tipo sem padrão deixa o campo vazio e opcional. Nunca aplicar o padrão escondido: o que vai ser gravado fica à vista.

**Por quê:** registrar sem atrito (o que o sistema pode inferir, não pergunta) sem gravar dado que ninguém viu. O indicador depende da classificação, e quem registra precisa poder corrigir na hora.

**Onde já está:** mockup `static/mockups/truck/adicionar-servico` (#d, componente padrão do tipo de serviço no modelo C); no Truck, o serviço já herda `defaultComponentId` do tipo ao salvar.

---

## Campo de digitar com 16 px no celular

**Quando:** qualquer campo onde se digita (input, textarea, select nativo) aparece numa tela de celular.

**Use:** 16 px de letra até 639 px de largura. A partir daí, volta o tamanho do componente (`text-sm`). Já vem pronto no preset do DS (`facterPreset`). Não diminuir a letra do campo na mão.

**Por quê:** o Safari do iPhone aproxima a tela sozinho quando a letra do campo é menor que 16 px, e a pessoa precisa afastar com os dedos a cada campo. Travar o zoom pela tag viewport tira o zoom de quem precisa dele para ler.

**Onde já está:** DS 1.46.0 (`themes/tailwind-preset.ts`). Vale para Shop, Hub e Vagas, que usam o preset.

---

## Formulário longo no celular é tela inteira

**Quando:** um diálogo com formulário longo (cadastro de produto, ficha com várias partes) abre no celular.

**Use:** `<ActionDialog mobileFullScreen>`. No celular ocupa a tela toda, sem puxador e sem cantos, com o X no cabeçalho. No computador continua diálogo. Com o teclado aberto, a tela termina em cima das teclas e o rodapé com os botões fica à vista. Confirmações e escolhas curtas seguem como folha de baixo.

**Por quê:** a folha de baixo deixa pouco espaço para um formulário longo. Com o teclado do iPhone aberto, ela ficava escondida atrás das teclas, com a página aparecendo por cima.

**Onde já está:** Novo, Editar e Duplicar produto no Shop (DS 1.46.0).

---

## Subtítulo de página mostra estado, não instrução

**Quando:** uma página tem título (`PageHeader`) e cabe uma linha embaixo.

**Use:**
- **Lista:** contagem ou situação viva ("23 na loja · 112 em rascunho", "2 em aberto · 1 aprovado").
- **Detalhe de um registro:** de quem e de quando ("Para Joana Martins · vale até 06/12", "Aprovado em 29/11").
- **Criação:** sem subtítulo fixo; se houver, o resumo que vai se formando ("Para Joana · 3 peças · R$ 221,60").

Até umas 8 palavras, a palavra que importa primeiro, sem repetir o título e sem "aqui você pode". Se tirar o subtítulo e nada fizer falta, ele não deveria estar lá.

**Por quê:** instrução a pessoa lê uma vez e depois vira ruído. Dado vivo ela olha toda vez que volta à tela.

**Onde já está:** Catálogo e Orçamentos (lista, novo e detalhe) no Shop.

---

## Cards de seção num formulário

**Quando:** um formulário longo dividido em blocos (Para quem, Peças, Entrega, Condições, Resumo).

**Use:**
- **Uma casca só para todos:** borda suave (`border-border/60`), sem sombra, mesmo raio, mesmo respiro (16 px no celular, 20 px a partir de 640 px), mesmo espaço entre os campos.
- **Cabeçalho igual em todos:** título à esquerda; à direita, quando existir, o resumo vivo do bloco ("3 peças · R$ 76,14"), na mesma linha de base.
- **Lista dentro do card:** só divisória entre os itens, nada de linha em cima e embaixo da lista. A borda do card já fecha.
- **Opções em cards (radio visual):** mesma altura, borda suave; o escolhido ganha fundo leve e borda um tom acima, sem anel grosso nem cor de marca.
- **Linha de item:** foto, nome e detalhe colados (o detalhe pertence ao nome), controles numa linha só, centralizados entre si; o valor alinha pela direita com o total embaixo.

**Por quê:** blocos com cascas e cabeçalhos diferentes fazem a tela parecer remendada. Borda forte em tudo compete com o conteúdo; o que precisa chamar atenção é o escolhido e o valor.

**Onde já está:** editor de orçamento do Shop (`Section` em `quote-editor.tsx`).

---

## Nome longo no celular quebra em duas linhas

**Quando:** lista ou resultado de busca com nome que pode ser longo, no celular.

**Use:** até 2 linhas (`line-clamp-2`) com o texto inteiro no `title`; a coluna do conteúdo com `min-w-0` e o grid da página com `minmax(0,1fr)`, para nada empurrar a largura. Ação da linha vira botão redondo só com ícone (o nome fica no `sr-only`); com texto a partir de 640 px.

**Por quê:** no celular não existe hover, então tooltip não serve. Duas linhas mostram o nome quase sempre inteiro e mantêm a página na largura da tela.

**Onde já está:** busca de peças do orçamento no Shop.

---

## Montar algo no celular: barra de ação no lugar do menu

**Quando:** uma tela em que a pessoa monta um registro com várias partes (orçamento, e o mesmo vale para pedido manual).

**Use:**
- **Barra fixa no rodapé, como carrinho:** resumo à esquerda ("2 peças", total em destaque) e uma ação principal à direita. Ela substitui a barra de menu nessa tela e some enquanto o teclado está aberto.
- **Escolha feita vira cartão:** a cliente escolhida aparece como inicial, nome, WhatsApp e "Trocar", no lugar dos campos.
- **Bloco opcional fecha numa linha:** título mais o resumo do que está valendo ("Vale até 06/12 · sem desconto · sem sinal"), e um toque abre os campos.
- **Topo:** só a seta de voltar e o título, numa linha.
- **Campo com lista** (busca, cliente): ao focar no celular, ele sobe para o topo da tela, e a lista aparece acima do teclado.

**Por quê:** no celular, o total e o salvar no fim de uma página longa obrigam a rolar tudo a cada conferida. Campos que já têm resposta ocupam a tela sem precisar.

**Onde já está:** editor de orçamento do Shop (`isComposing` em `config/navigation`).

---

## Tela de configuração: alteração não salva aparece onde o dedo está

**Quando:** uma tela que junta várias configurações e salva tudo de uma vez.

**Use:** `FloatingBar` que sobe só quando há alteração, com "Alterações não salvas", **Descartar** e **Salvar**. No celular ela fica acima da barra de menu, no computador flutua embaixo. Sair da tela com alteração pendente pergunta "Salvar as alterações antes de sair?" (Salvar e sair / Continuar / Sair sem salvar), inclusive pela barra de menu do celular (`navigateGuarded`). Recarregar ou fechar a aba usa o aviso do navegador.

**Por quê:** o Salvar pequeno no topo some quando a pessoa rola até o campo; ela sai achando que salvou.

**Onde já está:** Configurações do Shop (`useLeaveGuard` em `src/hooks`).

---

## Configuração que muda número: cada valor datado, salvo no lugar

**Quando:** uma configuração muda o que as telas calculam ou comparam (meta, contrato, custo por hora, idade de renovação, reserva).

**Use:** edição no lugar, como no Jira, uma de cada vez: o valor vira campo com "Vale a partir de" (hoje, por padrão) e Salvar ao lado. Cada valor mostra "Vale desde 01/03/2026 · alterado por Ana Souza" e um histórico que abre na própria linha. Salvar fecha o período anterior, que fica no histórico. A data de início nunca volta antes do valor atual. O que refaz o passado (como o jeito de calcular) pede confirmação num diálogo que mostra o efeito no número. Quem salva depois de outra pessoa vê o valor dela e escolhe. Sem a permissão, a tela é só leitura e diz quem pode alterar. Aqui não vale a `FloatingBar` de salvar tudo: cada valor tem a própria data.

**Por quê:** número de análise sem data recalcula o passado em silêncio. A meta de 2025 tem de continuar a de 2025, e quem lê um gráfico antigo precisa saber qual régua valia.

**Onde já está:** mockup Metas e alertas, em Ativos · fluxos (`static/mockups/truck/analytics-ativos-fluxos`, frame `flmetas`).

---

## Valor que pertence a um cadastro: mora no cadastro, o painel de configuração lista e edita o mesmo

**Quando:** um valor que muda número é de um cadastro (o contrato da transportadora ou da oficina, o custo e a idade de renovação do tipo de ativo, a reserva planejada da base, a reserva e a oficina responsável do ativo) e também aparece num painel que junta as configurações (Metas e alertas).

**Use:** o valor é guardado uma vez, no cadastro dono dele. Tela que já existe não muda de jeito: o valor entra no diálogo Editar que ela já tem (Transportadoras, Bases e boxes), como uma seção a mais marcada com "novo", e cadastro sem diálogo ganha um bloco no lugar onde a tela já mostra detalhes (o Resumo do veículo). Mudar um valor datado usa o histórico de Definir transportadora: "Vale a partir de" com Hoje, Ontem ou Outra, e "Como fica o histórico", com o período que fecha e o novo. Cadastro novo copia o vizinho mais parecido (Oficinas parceiras copia Transportadoras). O painel lista os mesmos valores e o nome de cada linha abre o cadastro ("Editar Rota Verde em Transportadoras"). A permissão para alterar é a mesma nos dois lugares. O que se marca em cada item (o veículo está na reserva, qual oficina responde por ele) fica só no item; o painel mostra o total e leva à lista.

**Por quê:** quem cadastra a transportadora procura o contrato na ficha dela, e quem revisa as metas quer ver todas juntas. Dois lugares guardando o mesmo valor divergem; dois lugares mostrando o mesmo valor, não.

**Onde já está:** mockup Metas nos cadastros do Truck (`static/mockups/truck/truck-metas-cadastros`) e Metas e alertas (`analytics-ativos-fluxos`, frame `flmetas`).

---

## Onde cada coisa mora no menu do painel

**Quando:** decidir em que grupo do menu entra uma tela nova, ou se uma regra vira página própria ou parte de Configurações.

**Use:**
- **Vendas:** o que acontece com uma cliente (pedidos, orçamentos, cobranças, clientes, cupons).
- **Loja:** o que a cliente vê (catálogo, aparência, contato, link na bio). Contato mora aqui, junto da cara da loja.
- **Gestão:** dinheiro e regras de vender às quais ela volta (Financeiro, Entrega, Pagamentos). Cada uma é página própria.
- **Configurações** (no pé do menu): só o que se define uma vez e se esquece (integrações, ramo, conta).
- No celular, a barra de baixo leva o que ela abre todo dia (Início, Pedidos, Catálogo, Clientes); o resto vai para "Mais".

**Por quê:** com tudo em Configurações, a taxa de entrega e o desconto no Pix ficavam escondidos atrás de uma tela de "mexo uma vez", e o dinheiro aparecia espalhado em quatro telas. Um grupo que só abraça Configurações não organiza nada.

**Onde já está:** `facter-shop-web/src/config/navigation.tsx` (`navBlocks`), `SettingsScreen` com `parts`.

---

## Botão principal aparece desabilitado, não some

**Quando:** a ação principal de uma tela depende de um valor que a pessoa ainda vai preencher (salvar o rendimento, salvar um treino novo, enviar um formulário).

**Use:** o botão **já está no lugar desde o começo, desabilitado** (opacidade baixa, sem toque), e acende quando o valor chega. Nunca renderizar só depois do preenchimento.

**Por quê:** sem botão na tela, a pessoa não sabe se está no caminho certo e sai antes de digitar. Na tela de rendimento da receita do Viviny foi exatamente isso: "como não tem nada até colocar valor, me confundi e saí". O botão apagado mostra qual é o próximo passo antes de ele estar disponível.

**Onde já está:** `viviny/src/components/ui/pill-button.tsx` (prop `disabled`), usado em `viviny/src/app/receitas/[id]/rendeu.tsx` e `receitas/[id]/index.tsx`.

---

## Hierarquia conferida bloco por bloco, antes de mostrar

**Quando:** qualquer tela ou mockup, antes de mandar para aprovação; principalmente blocos com número e rótulo (anéis, métricas, cartões de resumo) e linhas com título e subtítulo.

**Use:** em cada bloco, dizer qual é o primário, o secundário e o terciário, e conferir se cor, tamanho e peso dizem o mesmo. Número em destaque na cor forte do texto; rótulo embaixo, menor, no cinza secundário; complemento ("de 4", unidade) também no cinza. Título de linha forte, subtítulo cinza. Quem desenha faz essa conferência sozinho; não espera a revisão apontar.

**Por quê:** a hierarquia da tela inteira pode estar certa e cada bloco brigar por dentro. Nos anéis da aba Você do Viviny os rótulos saíram na mesma cor do número, e a leitura ficou sem ponto de partida até ela apontar.

**Onde já está:** `viviny/src/components/profile/week-rings.tsx` (`value` em ink, `of` e `label` em inkSoft), `viviny/PLANEJAMENTO.md` etapa 4.

---

## Três críticas antes de liberar um mockup: UX, UI e plataforma

**Quando:** todo mockup, antes de ir para aprovação, em qualquer produto.

**Use:** três críticas escritas, nesta ordem, e as correções aplicadas no mockup antes de mandar.
1. **UX:** a tarefa se resolve; regras que faltam (duplicado, editar, apagar, desfazer); estados sem dado; obrigação nova; risco emocional e de privacidade; toques de cada caminho.
2. **UI:** hierarquia da tela e de cada bloco; um jeito só de agir por linha; títulos de seção iguais; paleta; alvos de toque.
3. **Plataforma profissional:** app mede pela régua de app nativo (alcance do polegar, gestos, folhas, teclado, fonte grande, leitor de tela, permissões, backup, o que a loja e a conta exigem); web mede pela régua de produto web de primeira linha (teclado, foco, responsivo, desktop projetado).

O que ficar de fora vai escrito no mockup, com o porquê.

**Por quê:** no mockup do Peso do Viviny as três críticas, feitas só depois de ela pedir, acharam o peso vazando em print de story, a média sem sentido no ritmo semanal, a folha que perdia o número e as fotos fora do backup. Tudo isso teria chegado ao código.

**Onde já está:** `viviny/PLANEJAMENTO.md` etapa 10; mockup `facter-docs/static/mockups/viviny/peso/`.


## Anotar começa em folha baixa e cresce para tela cheia

**Quando:** uma ação de registro tem várias formas de começar (buscar, foto, voz, código de barras, repetir).

**O que usar:** folha baixa só com as formas de começar (busca em pílula, botões grandes, "Igual a ontem"); tocar em qualquer uma faz a folha crescer para tela cheia, com X à esquerda e o nome da coisa no meio. No Viviny é o `Sheet` com `full`.

**Por quê:** a folha baixa decide o caminho sem esconder a tela de trás; digitar e revisar precisam da tela inteira e do teclado sem brigar por espaço. É o padrão de apps de diário de comida maduros.

**Onde já está:** `viviny/src/components/food/meal-sheet.tsx`; mockup `facter-docs/static/mockups/viviny/fluxo-comida/`.


## O que vem pronto do app tem outra forma que o que é da pessoa

**Quando:** a mesma tela mostra coisas que a pessoa cadastrou e coisas que o app oferece prontas (planos, modelos, sugestões).

**O que usar:** o que é dela fica na lista branca agrupada (linhas com divisória e chevron); o pronto vira catálogo: capas coloridas numa fileira que desliza, com a próxima aparecendo na borda, cor de tom da paleta, sem rótulo "pronto" em cada uma (o título da seção diz).

**Por quê:** na mesma lista branca, um plano pronto parece algo que ela cadastrou e esqueceu. A forma diferente diz a origem sem texto, e capas que deslizam são o padrão dos apps de treino profissionais.

**Onde já está:** `viviny/src/components/movement/plan-covers.tsx`; mockup `facter-docs/static/mockups/viviny/movimento-redesenho/`.

## Lista "precisa de atenção": valor, problema, ação

**Quando:** uma lista curta de problemas para agir, ordenada pelo que mais pesa (resumos de painel, reunião semanal).

**O que usar:** grade de 3 colunas alinhada ao padding do card: valor (112px, 20/600, números tabulares, cor do texto, na mesma linha de base do título da linha) · título do problema numa frase com uma linha de detalhe apagada (uma ideia só) · um link com substantivo e chevron, encostado na borda direita do conteúdo. Divisória de 1px entre linhas, padding vertical igual, linhas sem cara de cartão. Ação secundária ("Vamos agir") só no hover no notebook e sempre visível no toque. Pouco dado vira um chip apagado junto ao valor, com tooltip.

**Por quê:** um número grande por linha e a ação no mesmo lugar deixam a lista legível de relance; ações repetidas em toda linha viram ruído.

**Onde já está:** mockup `facter-docs/static/mockups/truck/analytics-hub/` (todos os resumos).

## Ir mais fundo em análise: cartões com a conclusão e a prévia do gráfico

**Quando:** o fim de um resumo leva às páginas de detalhe, e o fim de cada página leva às análises que continuam a investigação.

**O que usar:** cartões em ilha suave, sem borda, com o nome curto apagado, a conclusão de hoje (até 2 linhas, tooltip se cortar), uma prévia pequena do tipo de gráfico que está dentro (apagada, com um destaque, sem eixos, diferente em cada cartão) e chevron. No notebook, grade de 3; no celular, fileira que desliza com encaixe. No fim da página, "Análises relacionadas" com 3 cartões e uma linha apagada dizendo o motivo da ligação, cruzando pilares quando o dado liga.

**Por quê:** a resposta vem antes do clique e a prévia diz o que se vai ver; a lista de relatórios não guia ninguém.

**Onde já está:** mockup `facter-docs/static/mockups/truck/analytics-hub/` (todos os resumos e páginas).

## Cruzar de área numa análise leva o contexto junto

**Quando:** um cartão ou link leva de uma análise para outra, principalmente de outro pilar ou módulo.

**O que usar:** o destino abre já filtrado, com uma barra de contexto abaixo do trilho ("Vindo de …", um chip removível por filtro e "Ver tudo"). O trilho conta o caminho da investigação, e cada passo volta com o estado exato, inclusive pelo voltar do navegador. Filtro que não vale no destino aparece como chip apagado ("não se aplica aqui"), nunca some calado. "Copiar link da análise" leva filtros e caminho, e as ações dali já vêm preenchidas com o contexto.

**Por quê:** quem investiga perde o fio quando a tela seguinte esquece o recorte; filtro que some calado faz o número parecer errado.

**Onde já está:** mockup `facter-docs/static/mockups/truck/analytics-hub/` (Pneus vindo de Variação do custo; Faltas vindo de Transportadoras).

## Página de análise ocupa a largura da tela

**Quando:** qualquer página de Analytics ou de gestão (resumo, análise, metas) no notebook.

**O que usar:** a largura e o respiro que o shell já dá às outras telas de gestão (veículos, OS), sem `max-w` próprio nem segundo `px` dentro do shell; trava só em tela muito larga, com `mx-auto w-full max-w-screen-2xl` (1536 px).

**Por quê:** coluna estreita no centro (`max-w-6xl`, `max-w-[1200px]` somado ao respiro do shell) deixa um notebook pequeno com faixas vazias dos lados e aperta números e gráficos; a trava em 1536 px só segura a leitura em monitor grande.

**Onde já está:** `features/analytics-assets/pages/assets-summary-page.tsx` e `features/analytics-goals/pages/goals-page.tsx` (Truck).

## Analytics é um espaço próprio, com a sua navegação

**Quando:** qualquer tela dentro de `/analytics`.

**O que usar:** o menu lateral do sistema leva um item só, "Analytics", sem submenu, que entra no espaço. Lá dentro, o shell troca o menu pelo do Analytics: "Voltar ao sistema" no alto (volta para onde a pessoa estava; aberto direto, vai para o Início), a seção "Analytics" com os pilares que já têm número e a seção "Para todos os pilares" (Metas e alertas). Pilar ou item que ainda não existe não aparece. Mesmo comportamento recolhido e aberto do menu do sistema; no celular a barra de baixo troca do mesmo jeito. A barra do topo segue "Analytics › Ativos".

**Por quê:** análise é outro modo de trabalho (ler e comparar, não operar); um grupo no meio do menu do pátio esconde os pilares e mistura os dois modos.

**Onde já está:** mockup `analytics-hub` (`hubSide`); Truck, `app/shell/analytics-nav.tsx`.

## Menu lateral em seções com nome

- **Menu do sistema com muitos módulos** → seções pelo trabalho (Principal, Operação, Materiais, Cadastros, Gestão) com o nome em 11 px, caixa alta, `muted-foreground` e espaço entre as letras, 16 px antes de cada seção; recolhido, só ícones e uma linha fina no lugar do nome; seção sem item visível (papel ou plano) some inteira; Novidades e Configurações no pé, fora das seções; no celular a barra de baixo fica com os lugares fixos e "Mais" abre o resto numa folha nas mesmas seções, com o nome em 13 px, sem a seção que só tinha itens da barra → numa lista única a pessoa lê tudo para achar um módulo, e o assunto da seção leva direto a ele → mockup `menu-lateral` (direção A); Truck, `app/shell/system-nav.ts` (agrupar e filtrar, função pura com teste) e `system-nav-menu.tsx`.

## Linha de detalhe numa lista densa: uma ideia, numa linha

Ver também [Análise e dados na tela](./analise.md), seção 11.

**Quando:** a linha de baixo de um item (detalhe de "precisa de atenção", legenda de indicador, meta de cartão) tem espaço para um só fato.

**O que usar:** um fato só, o que ajuda a decidir; o segundo vai para a tela de destino. Nada de juntar dois com "·" ou ";". Nome que não cabe corta com reticências e tooltip; filtro, chip e valor nunca quebram linha (`white-space: nowrap`), o grupo de filtros quebra inteiro. Em notebook de 1280 e no celular, a linha continua uma só: no celular, a coluna extra (sparkline) sai antes de o nome cortar.

**Por quê:** duas ideias numa linha quebram em 1280 e viram parágrafo; palavra sozinha numa linha ou nome cortado em "Prev..." não se lê.

**Onde já está:** mockup `facter-docs/static/mockups/truck/analytics-hub/` (Precisa de atenção de todos os pilares; Panes evitáveis no celular; catálogo de Relatórios).

---

## Celular com a qualidade do Socorro

**Quando:** qualquer tela de celular, de operação ou de gestão.

**O que usar:** as medidas abaixo, tiradas do celular do Socorro (motorista, socorrista, despachante e gestor). Valores em px, com o celular de 390.

| Quando | O que usar | Por quê |
| --- | --- | --- |
| A tela é um passo de uma tarefa | Faixa `primary` no topo (respiro 18 18 54) com o contexto em 13 px a 80% e a pergunta ou o estado em 24 px Sora 600. O corpo sobe 38 px sobre a faixa. O nome da tela segue a regra da barra do topo. | Quem pega o celular entende num olhar onde está e o que falta. |
| O fluxo tem etapas | Uma pergunta por tela e o botão de seguir embaixo. Progresso em segmentos de 4 px com 6 px entre eles, dentro da faixa. | Uma decisão por vez cabe na tela sem rolar. |
| Agrupar conteúdo | Ilha `card` com raio 16, sem borda, sombra `--lift`, respiro 16. Entre ilhas, 12 px. Nas laterais, 14 px. Dentro da ilha, linha de 1 px em `border/.6`. | A ilha separa os blocos sem riscar a tela. |
| Escrever o texto | Título de ilha 15 px Sora 600. Item 15 px (opção) ou 14,5 px (linha), peso 600. Detalhe 13 a 13,5 px em `muted-foreground`. Nada abaixo de 12,5 px no conteúdo. | Celular se lê com o braço esticado, na cabine ou no pátio. |
| Um número responde a pergunta | 44 px Sora 300, `tabular-nums`, com a unidade ou o contexto em 15 px `muted` ao lado. Um por tela. | Número grande e leve se lê de longe. |
| A tela tem uma ação principal | Rodapé fixo (`sticky`, respiro 12 14 24) com um botão de 52 px, raio 14, texto 16 px, largura toda. O secundário é `grey` ou `soft`. | O botão fica onde o polegar já está. |
| Algo se toca | Alvo mínimo de 40 px. Opção de lista com 58 px, quadro de escolha com 96 px em grade de 2, ligar em círculo de 44 px. | Dedo com luva e mão em movimento erram alvo pequeno. |
| A pessoa escolhe uma opção | O cartão inteiro é o alvo. O escolhido ganha anel `0 0 0 2px primary, 0 0 0 5px primary/.15` e rádio de 22 px. Ícone em chip de 36 px, raio 11. Sempre existe "Não sei". | Quem não sabe responder segue sem travar. |
| A tela mostra um estado | Ícone de 16 px no tom e texto 13,5 px peso 600 na cor do texto. Placa em chip `muted` de 24 px, 13 px peso 700, espaçamento .04em. | O texto continua legível nos dois temas. |
| A pessoa decide sobre o que está na tela | Folha de baixo com raio 24 em cima e puxador de 40×4. Título 19 px Sora com a pergunta e o valor ("Aprovar R$ 2.537 no chamado 141?"). Subtítulo 14 px com o fato. Botões lado a lado em `1fr 1.4fr`, 52 px, 28 px de folga embaixo, o principal à direita. | O botão principal maior evita o toque errado. |
| Uma lista de casos | Um cartão por caso, com até três linhas: quem (placa, empresa e estado à direita), o que e onde, e dois botões de 40 px que dividem a largura. | Cada caso se resolve no próprio cartão. |
| Um aviso de segurança ou de regra | Nota de 14 px em fundo `-soft` do tom, ícone de 16 px no tom, raio 12, respiro 12 14, sem borda. | O aviso se destaca sem parecer erro. |
| Sem sinal, erro, atraso ou vazio | Cada um é uma tela do fluxo. Sem sinal abre com uma faixa escura no topo e mostra o que ficou guardado. Erro diz que nada se perdeu e oferece tentar de novo. Vazio fica dentro da ilha, com título de 17 px e dica de 14 px. | No campo, o caminho infeliz é o de todo dia. |
| O fluxo é de uma tarefa só | Sem barra de menu embaixo. | Menos alvos perto do botão principal. |
| A tela conta o que já aconteceu | Linha do tempo com bolinha de 28 px e traço de 2 px. Feito em `primary/.12`, agora em `primary` cheio, próximo a 55%. Hora tabular à direita. | Quem fez o quê e quando cabe sem tabela. |
| Antes de mostrar | Conferir em 320 px de largura e no tema escuro. | Celular pequeno é comum na frota. |

**Por quê:** o celular do Socorro é o padrão que a equipe aprovou para tela de toque. Repetir as medidas dá a mesma qualidade em todo produto.

**Onde já está:** mockup `facter-docs/static/mockups/truck/socorro/` (motorista, socorrista, despachante e gestor no celular). As medidas estão no bloco `phone` do `socorro.css`..

## Analytics no celular: faixa azul, 2 por 2, um gráfico

Ver também [Análise e dados na tela](./analise.md) e "Celular com a qualidade do Socorro" acima, que vale para o resto.

**Quando:** qualquer página de Analytics ou de gestão aberta no celular (resumo, página de um pilar, detalhe de um indicador).

**O que usar:**

| Parte | O que usar |
| --- | --- |
| Topo | Faixa `primary` sólida, inclusive no tema escuro, sem degradê e sem tom claro. Nela, a marca num círculo branco de 36 px, a busca em pílula (`white/.16`, 36 px, texto cortado com reticências), o sino e o avatar em círculos de 36 px. |
| Folha | O conteúdo sobe 18 px sobre a faixa, com raio 24 em cima e respiro de 16 nas laterais. |
| Cabeçalho da folha | O nome do pilar ou da página em 22 px 600 à esquerda e o chip do período à direita (`primary`, 34 px, ícone de calendário e seta). O chip abre a folha de baixo com os outros filtros. Sem fileira de chips. |
| Indicadores | Grade de 2 por 2 com 4 cartões compactos: rótulo de 13 px com ícone de informação, valor de 24 px 600 `tabular-nums` com a unidade em 13 px, uma linha de comparação de 12 px em `muted` ("+R$ 2,1 mi vs 2025") e o selo da variação no tom do significado do indicador (custo que sobe e disponibilidade que cai em `danger`), com seta. Chip de ícone de 28 px no tom `-soft` no canto. Escolha entre 3 opções vira 3 cartões selecionáveis lado a lado, com o anel do escolhido. |
| Gráfico | Um cartão só: título com o nome do indicador e até 2 pílulas de controle à direita ("6 meses ▾"), 2 números de apoio em linha com o ponto da variação, e o gráfico de uns 200 px com no máximo 3 marcas no eixo, meses embaixo, preenchimento liso e o ponto tocado com balão quase preto. Legenda numa linha embaixo. |
| Para entender melhor | Um cartão com 3 linhas compactas: a pergunta em 14 px 500, a conclusão de hoje em 12,5 px `muted` e chevron. |
| Navegação | Pílula `primary` flutuante no pé (`sticky`, 14 px da borda) com os ícones dos pilares; o pilar aberto vira pílula branca com o nome. O conteúdo rola por baixo, com folga no fim. |
| Detalhe | Tocar num indicador abre a tela dele: voltar nativo e o nome do indicador no topo, o mesmo cartão do indicador, um gráfico compacto e um cartão branco com as 3 linhas que mais pesam e "Ver todos". |
| Não usar | Números gigantes e leves (os 44 px do Socorro são para a tela de tarefa, não para análise), um cartão grande por resposta, uma pergunta por tela para deslizar, a página do notebook espremida numa coluna. |

**Por quê:** no celular o gestor confere e não investiga; a faixa azul dá a cara do produto, 4 números compactos se leem num olhar e um gráfico só responde a pergunta da página sem rolar três telas. Os cartões grandes e o roteiro de uma pergunta por tela foram mostrados e recusados por parecerem amadores.

**Onde já está:** mockup `facter-docs/static/mockups/truck/analytics-custo/#mobile` (Custo Resumo, Ponto de troca, Ativos Resumo e o detalhe de um indicador).

## Lista curta dentro de cartão de análise

- **Lista curta dentro de cartão de análise** (as 5 que mais pesam, o que cobrar) → item em duas linhas (o nome em negrito e o contexto apagado embaixo), o motivo apagado no meio e o valor à direita em negrito; o valor sem sufixo repetido ("R$ 27,1 mil", não "R$ 27,1 mil acima") e a legenda da coluna uma vez, apagada e alinhada à direita sobre os valores ("Pago acima", "Custo a mais"); tendência colorida no meio quando a lista pede decisão (seta e tom de tinta: piorando ou subiu em perigo, melhorando ou caiu em sucesso, estável apagado), e o valor fica neutro; mesma altura de linha e o mesmo hover suave em todas → a pessoa lê o nome, entende o porquê e compara os valores numa coluna limpa, sem a mesma palavra em cada linha → mockup `analytics-custo` (Ponto de troca e Preço acima da referência, e a Garantia para cobrar do Custo evitável); no celular, a lista do padrão D já traz a legenda uma vez ("a mais no ano").
- **Decisões lado a lado viram quadros que escolhem a lista** → quando a página separa os mesmos itens em duas a quatro decisões (Trocar, Rever antes de trocar, Manter): um quadro por decisão com o ícone num chip do tom (perigo, atenção, sucesso), o nome, o número grande com o dinheiro apagado ao lado e uma linha do que significa; o escolhido ganha o anel e a setinha que aponta para a lista curta dele, logo embaixo; um quadro sozinho fica estreito; no celular os quadros ficam lado a lado, sem a linha do significado → a pessoa compara as decisões e vê os itens da escolhida sem trocar de tela → `DecisionTiles` e `DecisionRows` no `@facter/ds-core`; Truck Analytics, Custo · Ponto de troca.


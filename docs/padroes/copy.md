---
title: Copy
sidebar_position: 3
tags: [padroes, copy, texto, voz]
---

# Padrões de copy

A voz do Facter em qualquer texto de tela, e-mail, PDF ou landing. O detalhe completo (por tipo de texto) está em `facter-truck/COPY.md`; aqui ficam as **regras que valem pra todos** e que mais pegam.

---

## As que mais pegam

- **Benefício, não mecanismo.** Fale o que a pessoa **ganha** ("nenhuma peça some"), não como o sistema faz ("baixa automática de estoque na conclusão").
- **A palavra que carrega o sentido vem primeiro.** "Placa já cadastrada", não "Já existe um cadastro com essa placa". As pessoas leem as duas primeiras palavras.
- **Na língua de quem lê.** A palavra do balcão/pátio, nunca a do código. Veja o vocabulário de cada produto antes de inventar.
- **O registro segue quem lê.** Tela de operação usa a palavra do pátio. Tela de gestão e análise usa o vocabulário de gestão (p.p., orçamento, centro de custo, variação), sem jargão de sistema. Ver [Análise, seção 11](./analise.md).
- **Analytics indica, não decide.** Quando: número de análise ao lado de uma referência (orçamento, meta, mínimo do tipo). O quê: o fato e a referência lado a lado, sem veredito ("cabem", "deveria", "precisa trocar"); a decisão é do gestor. Por quê: o gestor sabe o que a tela não sabe (contrato, caixa, prioridade). Onde já está: Custo, Ponto de troca ("6 primeiros R$ 3,55 mi · Economia estimada R$ 324 mil" contra "Orçamento de renovação 2027 R$ 3,6 mi"). O `check:mockups` barra essas palavras nas telas de Analytics, o título de página em pergunta, em primeira pessoa ou com verbo na frente, a vírgula em título de cartão e gráfico e o sufixo repetido no valor de cada linha.
- **Caixa só no início** (e nomes próprios), em tudo: títulos, botões, abas.
- **Sem gíria na tela.** Rótulo e seção usam a palavra comum ("Feito", "Não fiz"), nunca "Já rolou" ou "Não rolou". Gíria pode entrar no que a pessoa publica (compartilháveis), nunca na interface. Já está no Viviny (Hoje e a pergunta da semana).
- **Uma ideia por linha.** Subtítulo, descrição, detalhe e tooltip levam uma frase curta só. Nada de duas ideias costuradas por ponto e vírgula ("Este mês; tonelada pela importação do SAP") nem duas frases no mesmo subtítulo: se as duas importam, são duas linhas; se não, fica a que ajuda a decidir. Já no Analytics Hub e no Truck, onde `translations.spec.ts` falha com `;` em texto de tela.
- **Quando o escopo importa, "todos os ativos", nunca "a frota".** "A frota" pode ser lida como a de uma transportadora ou um conjunto só: comparação e total dizem "que a média de todos os ativos", e a meta do conjunto é "Meta geral". "Frota" fica só quando o filtro diz de quem ("frota da Rota Verde", "frota própria"). Já no Analytics, Ativos · fluxos.
- **Descrição de opção só com um fato novo.** Numa lista de escolha, a linha embaixo do rótulo diz o que o rótulo não diz ("O veículo saiu do box"); se repete ou só troca a palavra ("Refeição / Almoço", "Sem pessoal / Sem pessoal disponível agora"), a opção fica sem descrição. Já no Truck, motivos de pausa.
- **Ponto final** só em frase completa de corpo. Rótulo, botão e título **sem ponto**.

## Cara de IA — proibido

- **Sem travessão** (—).
- **Sem antítese "X, não Y"** como floreio ("é uma lista de tarefas, não um painel de vaidade").
- **Sem clichê** nem jargão técnico (`undefined`, código de erro, "requisição", "servidor retornou").
- Sem exclamação, sem emoji, sem reticências decorativas.

## Botão

- Verbo + objeto quando o contexto não basta ("Abrir OS", "Cadastrar veículo"). Nunca "OK", "Enviar", "Confirmar".
- O rótulo diz o que **acontece ao clicar** — e tem que ser verdade (se abre o WhatsApp, não promete "Agendar demonstração").

## Antes de subir

Revisar **todo** texto novo contra estas regras. Procurar: jargão/termo técnico, antítese de IA, travessão, palavra que estreita o produto (ex.: "oficina"/"conserto" quando o produto também atende outros ramos), e mais de uma ideia por linha.

**Fonte completa:** `facter-truck/COPY.md`.

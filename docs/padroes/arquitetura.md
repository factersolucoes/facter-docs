---
title: Arquitetura
sidebar_position: 2
tags: [padroes, arquitetura, decisoes]
---

# Padrões de arquitetura

Decisões de arquitetura que valem para **todos** os produtos. Antes de usar uma "ferramenta pesada" (flag, fila, cache, evento), veja se já existe decisão aqui. Tomou uma nova que serve pra mais de um repo? **Uma linha, no mesmo PR.**

Memória, banco, jobs, HTTP e custo de servir têm página própria, com o checklist antes de subir: [Desempenho e custo](./desempenho-e-custo.md).

---

## Feature flag × entitlement × nada

O Hub tem **dois** sistemas que vivem sendo confundidos. Decida **nesta ordem**:

1. **O liga/desliga é por PLANO pago?** → **entitlement** (`Feature` / `PlanFeature` / `Entitlement`, consultado via a porta de plataforma do produto, ex.: `PlatformService.can(company, 'quotes')`). **Nunca** feature flag — flag não cobra.
2. **É código novo que pode dar ruim em produção, que você quer soltar aos poucos, testar, ou ligar só pra um cliente piloto?** → **feature flag** (`FeatureFlag` no Hub, avaliada por `POST /api/feature-flags/evaluate`).
3. **Nenhum dos dois?** → **NÃO use flag. Sobe o código direto.** É a maioria dos casos. O **default é não ter flag**; flag demais é bagunça.

**Regra de bolso:** se o motivo é **dinheiro** (plano) → entitlement. Se é **risco/tempo** (lançar com segurança) → flag.

### Quando for feature flag, só assim
- Sempre por um **helper** (`flag('produto.chave', ctx)`), nunca chamando o endpoint do Hub na mão.
- Toda flag tem **default seguro**: Hub fora do ar → cai no default, a tela **nunca quebra**.
- O **nome diz o destino**: `rollout_*` (morre quando chegar a 100%) ou `ops_*` (kill-switch, fica).
- Flag `rollout_` que assentou em 100%: **tira o if e arquiva**. Não deixa acumular.

### Nunca
- Flag pro que é plano (vira bagunça de cobrança).
- Flag sem default (Hub dorme no free tier → tela quebra).
- `fetch` direto no endpoint de evaluate, fora do helper.

**Onde já está:** sistema de flag completo no `facter-hub-api` (`src/application/feature-flags/`, entidade `feature-flag.entity.ts`): tipos BOOLEAN/PERCENTAGE/SEGMENT, regras de targeting, override por empresa, cache e endpoint de avaliação.

**Produto que ainda não fala com o Hub** → helper local `flag('produto.chave')` com o default no código e liga só em dev (`VITE_FLAGS`) → a tela já nasce pelo helper e, quando a integração vier, só o helper muda → Truck: `apps/web/src/shared/feature-flags.ts` (`truck.rollout_attention`, Precisa de atenção em backlog); integração no plano 4.1.17.

---

## Preço vem do Hub, sempre

Qualquer lugar que mostra plano ou preço (landing, painel, checkout) **lê do Hub**, nunca tem valor escrito no código. O Hub é a fonte única: `GET /api/pricing/<slug>` devolve `{ data: { productName, plans, features } }`, preços em **centavos**, `priceYearly` é o total do ano. Mudou o preço? Muda só no Hub, pela tela, e todo mundo acompanha. Preço hardcoded na landing vira mentira no dia que alguém esquece de atualizar.

- Buscar com **timeout** e tratar falha: Hub fora do ar (free tier dorme) **não quebra a página**.
- Produto sem plano cadastrado (`plans: []`) é estado normal, não erro — veja o par disso em `interface.md` (seção sem dado some e vira CTA).

**Onde já está:** `facter-landing/app/techcare/Planos.tsx` (fetch com AbortController, desembrulha `data`, `brl(cents)`, delta "tudo do plano X e mais"). O Hub já serve `shop`, `techcare` e os demais em `/api/pricing/<slug>`.

---

## Dinheiro e histórico (lembretes gerais)

- **Dinheiro em centavos** (inteiro), nunca `float`. Formatação na borda, por `Intl`.
- **Histórico não se apaga.** Fato (transição, movimentação, pagamento) só recebe insert; correção é estorno, não update/delete.
- **O que não vai acontecer se cancela, com motivo; o que terminou se arquiva.** Quando um registro de trabalho (OS, pedido, comanda) foi criado por engano ou o cliente desistiu, use um status terminal `CANCELLED` alcançável de qualquer estado anterior à conclusão, com motivo obrigatório e sem reabertura; depois de concluído (peça saiu, garantia emitida) não se cancela mais, e dinheiro já recebido pede estorno antes. Arquivar fica só para o que chegou ao fim. Por quê: arquivar uma ordem errada a deixa no histórico como se tivesse acontecido, e excluir apaga fato. Onde já está: `facter-techcare` (`ServiceOrder.canTransitionTo`, `ChangeStatusUseCase.validateCancellation`); o Chef tem `CANCELADA`.

## Leitura pública: do tamanho da tela

- **Rota pública devolve o que a tela mostra, nunca o agregado inteiro.** Quando uma página aberta a qualquer um (vitrine, link de proposta, página da bio) lê dados, cada tela tem a sua rota: o cabeçalho sem a lista, a lista paginada por cursor com filtro e busca sem acento feitos no banco, um item por vez, e o carrinho buscando só os próprios ids. Por quê: em novembro de 2026 a vitrine do Shop lia o catálogo inteiro da loja a cada visita (inclusive de robôs) e passou de 10 GB de egress do Supabase em cinco dias. Onde já está: `facter-shop-api` (`StorefrontReadService`, contrato 0.15.0 `STOREFRONT_PATHS`).
- **Cache curto com etiqueta, apagado quando o dono salva.** Por cima da leitura enxuta, a resposta pública fica guardada um minuto por recurso (na API e no front), e toda escrita do dono apaga na hora. Nunca cache longo sem invalidação: preço e estoque não podem ficar velhos. Onde já está: `facter-shop-api` (`StorefrontCacheService` + `StorefrontChangedInterceptor`) e `facter-shop` (`"use cache"` + `cacheTag`, `POST /api/revalidate`).
- **Foto de produto sobe leve e com miniatura.** Quando a dona sobe uma foto de produto, o painel sempre a redesenha antes de enviar: até 1200 px (o máximo que uma tela retina mostra) mais uma miniatura de 600 px para grade, sacola e relacionados, em WebP, ou JPG quando o navegador não grava WebP (o Safari do iPhone). A miniatura fica ao lado da foto, com o mesmo nome mais `-thumb`, e a vitrine cai na foto inteira se ela não existir. Logo leve passa como está, para manter a transparência, e banner vai até 1920 px. Por quê: foto de celular até 1,5 MB passava direto e a grade baixava a foto inteira, e a banda é o limite que já estourou. Onde já está: `facter-shop-web` (`lib/image/prepare-image.ts`), `facter-shop-api` (`uploads`), `facter-shop` (`lib/thumb.ts`, `Thumb.tsx`).
- **Promoção é derivada do preço, nunca uma categoria mantida à mão.** Quando a loja precisa mostrar o que está em oferta, a vitrine junta sozinha toda peça com preço promocional numa seção e página "Promoções" (chave reservada `__promo`, como `__other`); a peça continua na sua categoria de verdade. Por quê: na Vitrine Lucrativa a dona mantinha uma categoria "PROMOÇÃO" igual, à mão, às peças com preço riscado, e as duas saíam de sincronia. Onde já está: `facter-shop-api` (`PROMO_CATEGORY`, `promoWhere`), `facter-shop` (`promoSection`, `homeCards`).
- **Estoque de peça com variações: no total ou por variação, a dona escolhe.** Quando a peça tem tamanhos ou opções, ela conta um número só para a peça (como na maioria das lojas pequenas) ou um por tamanho e opção; a baixa do pedido desconta de cada linha que tem contagem, e linha sem contagem nunca esgota. Por quê: dividir um total entre tamanhos inventa número, e a migração da ESLA trouxe 53 peças contadas só no total. Onde já está: `facter-shop-web` (`stockMode` em `item-form.ts`), `facter-shop-api` (`core/stock.ts`, sem mudança de schema).
- **A equipe nunca define a senha de ninguém; entrega um link para a pessoa criar a dela.** Quando alguém entra na equipe ou esqueceu a senha, o admin gera um link de uso único (3 dias) que vai por e-mail e também aparece para copiar, caso o e-mail não chegue. Excluir conta libera o e-mail: quem nunca entrou é apagado; quem tem histórico é anonimizado (LGPD) para o histórico seguir apontando para algo real. Por quê: senha que o admin conhece não é da pessoa, e e-mail preso em conta de teste impede recriar o cliente certo. Onde já está: `facter-hub-api` (`SetPasswordLinkService`, `DeleteUserUseCase`), `facter-hub-web` (`team-dialogs.tsx`).
- **Formatador `Intl` nasce num lugar só e fica guardado.** Quando o backend precisa de dia, hora ou número numa localidade ou fuso (`Intl.DateTimeFormat`, `NumberFormat`), pede a um módulo que cria um por localidade e opções e reaproveita; um teste falha com `Intl.` criado em qualquer outro arquivo. Por quê: cada formatador guarda memória do ICU fora do heap do JS, e um por chamada levou a reconstrução do Analytics do Truck de 0,5 a 4,5 GB até morrer. Onde já está: `facter-truck` (`apps/api/src/platform/time/intl-format.ts` e `intl-format.spec.ts`).
- **Migration roda sobre dados, com o usuário de migration.** Quando uma migration muda tabela que já tem linhas (coluna `not null`, constraint, FK), ela preenche as linhas no mesmo arquivo antes da restrição, numa transação própria (`begin`/`commit`, porque o Prisma não abre uma), e tira o `force row level security` das tabelas que lê e escreve durante o preenchimento, porque o dono das tabelas também obedece ao RLS forçado. Um teste aplica a migration mais nova num banco cheio, no esquema anterior, como dono sem superusuário. Por quê: a 0114 do Truck passou no CI (banco vazio) e quebrou no banco demo com `contains null values`, porque o preenchimento não via linha nenhuma sob o RLS. Onde já está: `facter-truck` (`prisma/migrations/0114_failure_repairs`, `test/platform/newest-migration-on-data.spec.ts`).

*(Mais decisões entram aqui à medida que forem tomadas.)*

---
title: Socorro mecânico (descoberta)
sidebar_label: Socorro mecânico
---

# Socorro mecânico: o caminhão volta a rodar mais cedo e a frota sabe por que ele parou

Em discussão desde 13/12/2026. Descoberta antes de qualquer tela: quem participa, o fluxo real, onde os sistemas atuais falham e o que precisa ser gravado. O mockup só começa depois desta proposta aprovada. Pesquisa feita sobre o código do v1 (`facter-truck-v1`, `EmergencyRequest`), a [ADR-011](../../engenharia/adrs/adr-011-ecossistema-e-compartilhamento.md), a documentação pública de seguradoras, concessionárias e dos grandes players dos EUA e da Europa, e queixas públicas (Reclame Aqui, decisões judiciais, imprensa do setor). As fontes estão no fim.

## O que está em jogo

Um caminhão parado custa de R$ 3,5 mil a R$ 4 mil por dia de faturamento; um rodotrem perde cerca de R$ 4 mil por dia (SETCESP). O mesmo reparo feito na estrada custa perto de 4 vezes o feito na oficina (FreightWaves). E a pane na estrada é o melhor termômetro da manutenção: "o que quebra na estrada mostra o que a manutenção está fazendo" (TMC).

O socorro tem dois trabalhos:

1. **Na hora:** pôr o veículo para rodar ou num lugar seguro o mais rápido possível, com o motorista informado e o custo sob controle.
2. **Depois:** cada pane vira dado (o que quebrou, em qual veículo, quanto custou, quanto tempo ficou parado) e alimenta a preventiva, a compra de pneus e a escolha de prestador.

Os sistemas atuais fazem mal o primeiro e quase nenhum faz o segundo.

## Quem participa

| Quem | Onde está e com o quê | O que precisa | O que teme |
| --- | --- | --- | --- |
| **Motorista** | Na estrada ou na fazenda, celular, muitas vezes sem sinal, às vezes à noite | Pedir ajuda em poucos toques; saber quem vem, a placa e quando chega; orientação de segurança | Ficar horas sem notícia; o golpe do falso mecânico; ser culpado pela pane |
| **Torre de controle** (monitoramento da transportadora) | Escritório, notebook, telefone e WhatsApp ao mesmo tempo | Receber o chamado de qualquer canal num lugar só; local exato; histórico do veículo; quem está livre e mais perto; avisar o cliente | Perder um chamado no meio das conversas; descobrir o atraso pelo cliente |
| **Gestor de manutenção** | Escritório ou pátio, notebook | Decidir consertar no local ou guinchar; aprovar gasto acima do teto; ligar a pane à causa e à preventiva | Conta surpresa; a mesma pane voltando; não saber quanto o socorro custa por mês |
| **Despachante do socorro** (próprio ou terceirizado) | Base do socorro, notebook ou celular | Fila de chamados, de um ou de vários clientes; qual equipe e qual veículo de socorro estão livres; o que levar | Ir sem a peça certa e ter de voltar; atender e não receber |
| **Socorrista** (mecânico de socorro) | Na estrada, celular, mãos sujas, sem sinal | Ficha do veículo antes de sair; ligar para o motorista; marcar a caminho, cheguei e terminei com um toque; fotos e peças | Ser cobrado por atraso que não foi dele; registrar duas vezes |
| **Embarcador** (Suzano) | Escritório | Quantos veículos parados, por transportadora, e quando voltam; impacto na carga | Saber tarde; não ter número para cobrar a transportadora |
| **Financeiro** | Escritório | Custo separado por item (saída, km, hora, peça, guincho), ligado a uma aprovação; fatura conferida contra o aprovado | Pagar a volta vazia do guincho; cobrança em dobro |
| **Gerenciadora de risco** | Central própria | Saber de toda parada fora do plano; validar quem chega ao veículo; quem autorizou o transbordo | Roubo de carga disfarçado de pane |
| **Oficina de destino** | Pátio | Receber o veículo guinchado já com o relato e o que o socorrista viu | Começar do zero o diagnóstico |

## O fluxo de hoje e onde ele trava

| Passo | Como acontece hoje | Onde trava |
| --- | --- | --- |
| 1. **A pane** | O motorista para no acostamento ou na estrada da fazenda | Não há registro da hora real da parada; ela se perde |
| 2. **O pedido** | Ligação ou WhatsApp para a torre, a seguradora (0800) ou a concessionária | Três canais e nenhum registro único; o local vai por áudio ("perto do posto tal") |
| 3. **A triagem** | Alguém pergunta o que aconteceu, sem roteiro | O sintoma chega vago; vai o socorrista errado ou sem a peça |
| 4. **O despacho** | A torre liga para a equipe própria ou para um prestador | Ninguém registra quando foi despachado nem a previsão prometida |
| 5. **A espera** | O motorista espera | Fica sem notícia; não sabe quem vem nem quando; à noite, risco real |
| 6. **No local** | O socorrista diagnostica e conserta ou chama o guincho | Se precisar de outra peça, é uma segunda ida; se for guincho, outra empresa, outro telefonema |
| 7. **O custo** | Aprovado por telefone, quando é aprovado | A fatura chega dias depois, com itens que ninguém aprovou |
| 8. **O fim** | O veículo volta a rodar ou chega à oficina | A causa não é registrada; a pane não vira OS nem histórico; o tempo parado não é medido |

Na operação florestal (Suzano) as concessionárias e as assistências das seguradoras não entram nas estradas internas: o socorro é próprio ou contratado, e a falta de sinal é a regra. *(Inferência: não há fonte pública sobre isso; validar na entrevista.)*

## O que o v1 tinha e por que não funcionou

O desenho tinha os passos certos (aberto, a caminho, no local, em reparo, guinchando, resolvido) e a tela do mecânico no celular. Na prática:

| Problema | Onde |
| --- | --- |
| **Um chamado novo nunca chegava ao mecânico.** Ele nascia em "aberto", a atribuição exigia "aguardando" e nada fazia essa passagem: o botão "Atribuir mecânico" sempre dava erro | `assign-mechanic.ts`, `emergency-header.tsx:53` |
| **O motorista não tinha tela.** Alguém do escritório digitava por ele, e "usar minha localização" pegava o endereço do escritório | `create-emergency-dialog.tsx:44-57` |
| **O mecânico atribuído não era avisado** | `emergency-request-notification.listener.ts` |
| **Status mudava por um `PATCH` genérico**, que deixava fechar sem diagnóstico, cancelar sem motivo e atribuir sem mecânico | `update-emergency-status.ts:100-103` |
| **Só mecânico da própria empresa.** O socorro terceirizado não existia | `available-mechanics` |
| **Não virava OS.** O campo existia e nunca era preenchido | `schema.prisma:2411` |
| **Faltavam fatos:** km, causa, peças, destino do guincho, fotos (o campo existia, nada enviava), custo por item, previsão contra chegada real | `schema.prisma:2361-2430` |
| **Tempo de resposta medido errado:** da abertura até o despacho, não até a chegada | `analytics-hub.queries.ts:1123` |
| **O alerta de pânico do rastreador (Cobli, Autotrac) chegava e não abria chamado** | `cobli.mapper.ts:100`, `autotrac.mapper.ts:109` |
| Número por `max + 1`, escrita sem condição, veículo buscado sem escopo de empresa | `create-emergency-request.ts:95,104` |

**Fica do v1:** o vocabulário (chamado, socorro, a caminho, no local, guinchar, Frota ao lado da placa); as perguntas da abertura ("O que aconteceu?", "Qual veículo?", "Onde está?"); a urgência pela situação ("parado, sem rodar", "rodando com risco"); os passos do socorrista no celular; a localização gravada a cada passo.

**Sai do v1:** o `PATCH` de status, o passo "aguardando" sem dono, a prioridade sempre crítica, o custo num campo só e em `Float`, o mecânico interno como única opção.

## Como os grandes fazem

- **Um registro único do caso, com linha do tempo.** Decisiv chama de "evento de serviço"; o Volvo ASIST troca "várias ligações" por um registro com orçamento, aprovação e ordem de compra. É o ponto em que todos convergem.
- **Rede de prestadores aprovada antes da pane**, com preço combinado e avaliação (FleetNet, Michelin ONCall, TMT Road Call mostra no mapa os prestadores com nota e número de reparos).
- **Teto de aprovação.** Abaixo dele o prestador segue; acima, o serviço para até alguém aprovar (US$ 500 é o valor comum).
- **Triagem com roteiro:** luz de aviso, ruído, vazamento, perda de potência, pneu, freio. Segurança antes do reparo.
- **A pane abre sozinha pela telemetria** (Mack OneCall age pelo alerta, às vezes antes de o motorista ligar).
- **Acompanhamento ao vivo e foto no local** (Michelin LiveTrack e FixPix).
- **Fatura auditada** contra faixas de preço; fora da faixa, o prestador refaz (FleetNet).
- **Código de falha padronizado** em todo evento (VMRS), para comparar frotas e ligar à preventiva.
- **O socorro gera a OS no mesmo fluxo** e manda ao prestador a ficha, a garantia e o histórico do veículo (TMT).

No Brasil, nenhum dos sistemas de rastreamento pesquisados (Sascar, Omnilink, Cobli, Creare, Maxtrack) documenta triagem, despacho e custo do socorro. A Sascar tem o botão de pedido de ajuda e a gestão de incidentes, sem descrever o que acontece depois. As seguradoras atendem por telefone e terceirizam a execução.

## O que os sistemas atuais não resolvem e o que o Truck faz

| Dor (com fonte) | O que o Truck faz |
| --- | --- |
| Horas sem notícia, inclusive à noite em rodovia perigosa (Reclame Aqui, TJMG, BR-364) | O motorista vê quem vem, a placa do socorro e a previsão; cada mudança chega a ele |
| Golpe do falso mecânico (Olhar Digital) | Nome, foto e placa do socorrista no celular do motorista antes da chegada |
| Assistência falha e o cliente paga guincho particular, depois briga pelo reembolso | Previsão prometida contra chegada real gravada; atraso aparece para a torre antes de virar problema |
| Recusa por limite de km e cobrança considerada abusiva | O custo é aprovado por item antes do serviço; o que passa do teto pede aprovação |
| Volta vazia do guincho cobrada | Cada item de custo é separado; o financeiro confere a fatura contra o aprovado |
| Informação espalhada em WhatsApp, planilha e papel (Senior, Tractian) | Um chamado com linha do tempo, de qualquer canal |
| Diagnóstico errado, peça errada, segunda ida (truckinginfo) | Triagem com roteiro e ficha do veículo (últimas OS, pneus, preventivas vencidas) para o socorrista antes de sair |
| Tempo parado ninguém mede *(inferência)* | Hora da pane, do chamado, do despacho, da chegada, do fim e da volta a rodar, todas gravadas |
| A pane não volta para a manutenção | O socorro vira OS e a causa entra no histórico do veículo; a pane que se repete aparece |

## Os fatos que precisam ser gravados desde o primeiro dia

Pelo princípio "dados primeiro": fato não gravado na hora não se recupera.

| Fato | Quem informa | Para quê |
| --- | --- | --- |
| Hora da pane (relatada) e hora do chamado | Motorista ou torre; o servidor grava o chamado | Tempo parado real |
| Local (GPS do celular de quem está no veículo, ou do rastreador) | Automático; ajuste manual com autor | Despacho, mapa de panes por trecho |
| Km ou horímetro | Pré-preenchido pela última leitura; confirmação com um toque | Distância entre panes |
| Veículo do conjunto que parou (cavalo ou qual carreta) | Motorista ou torre | Custo e histórico no ativo certo |
| Sintoma, de uma lista curta, mais texto livre | Motorista ou torre | Triagem; o que levar |
| Quem atendeu: organização, equipe, veículo de socorro | Despachante | Desempenho por prestador |
| Despachado, previsão prometida, a caminho, chegada, início, fim | Um toque do socorrista, com hora e local do servidor | Tempo para despachar, para chegar, para resolver |
| Resultado: resolvido no local, guinchado (para onde), transbordo, cancelado (motivo) | Socorrista ou torre | Parcela resolvida no local |
| Sistema e componente que falhou, e a causa | Socorrista, pela lista de componentes que o Truck já tem | Ligar à preventiva; pane repetida |
| Peças usadas | Socorrista | Estoque e custo |
| Custo por item (saída, km, hora técnica, peça, guincho, pedágio), com a moeda | Prestador | Custo por evento; conferência da fatura |
| Aprovação: quem, quando, até quanto | Gestor | Controle de gasto |
| Fotos | Socorrista e motorista | Prova; garantia; seguro |

## E se não der?

| Caso | Como o Truck responde |
| --- | --- |
| **Sem sinal** (estrada da fazenda) | O motorista abre o chamado no celular sem rede; ele fica na fila local e sobe quando o sinal volta, com a hora em que foi aberto. A torre também pode abrir pelo telefone |
| **Motorista e torre abrem o mesmo chamado** | Um veículo tem um chamado aberto por vez; o segundo cai no existente |
| **O socorrista atrasa** | Passou da previsão, a torre vê; o motorista recebe a nova previsão com o motivo |
| **O conserto não resolve** | O socorrista marca "precisa de guincho" ou "precisa de outra peça"; o chamado segue o mesmo, com a segunda ida contada |
| **O custo passa do teto** | O socorrista não segue até o gestor aprovar; o gestor aprova pelo celular |
| **O motorista não sabe dizer o que é** | "Não sei" é uma opção; a triagem segue pelas perguntas fechadas |
| **Pane numa carreta do conjunto** | O chamado é do conjunto, com o ativo que parou marcado |
| **É acidente ou roubo** | Fora deste módulo; o chamado aponta para quem cuida (a definir) |
| **Socorro terceirizado sem Truck** | A torre registra por ele: despacho, chegada e custo informados pela torre, com autor |
| **O chamado é cancelado** (o motorista resolveu sozinho) | Cancelar pede o motivo com um toque; o tempo até cancelar fica gravado |
| **Carga perecível ou com prazo** | O embarcador vê o veículo parado e a previsão, no nível que lhe foi concedido |

## Como se liga ao resto do Truck

- **OS.** O chamado registra o evento (a parada e a linha do tempo); o trabalho do socorrista é uma OS da organização que executa, com sessões, peças e custo como qualquer outra OS. Guinchado para a oficina, a OS da oficina nasce com o relato do socorro. Isso segue a ADR-011: a OS pertence a quem executa.
- **Ecossistema.** O socorro terceirizado é uma organização; o pedido de socorro é uma solicitação de manutenção entre organizações (ADR-011, item 7), e o resultado volta ao dono do veículo no nível combinado.
- **Preventiva.** Pane no mesmo sistema dentro de um prazo curto aparece como repetida; uma preventiva vencida no momento da pane aparece no chamado.
- **Pneus.** Pneu é perto de metade das panes no v1 e o primeiro motivo de atendimento nas rodovias; a troca na estrada entra na movimentação de pneus.
- **Estoque.** As peças que o carro de socorro leva podem ser um depósito (a decidir).
- **Checklists.** Um item reprovado no checklist que vira pane depois aparece ligado a ela.

## Indicadores

Tempo para despachar, tempo para chegar (previsto e real), tempo para resolver, tempo parado total, parcela resolvida no local, custo por evento, panes por 100 mil km, sistema que mais falha, pane repetida, desempenho por prestador. Todos por tabela de agregação atualizada por evento.

## Entrega completa

**Decidido em 13/12/2026:** o socorro entra completo, sem fatias. Motorista, torre, socorrista, socorro terceirizado com custo e aprovação, rastreador e embarcador chegam juntos. O socorro estava previsto para depois do lançamento ([limites conhecidos](../limites-conhecidos.md)); esta decisão o antecipa.

### Decisões tomadas pelo padrão recomendado (em revisão)

1. **Chamado e OS:** o chamado registra a parada e a linha do tempo; o trabalho do socorrista é uma OS da organização que executa, com sessões, peças e custo como qualquer outra OS.
2. **Teto de aprovação:** configurável por organização e por prestador, em valor; sem teto, todo custo pede aprovação. Pode ser aprovado pelo celular.
3. **Kit de socorro com retorno** (pedido em 13/12/2026). O sintoma sugere as peças que costumam ser necessárias (o mesmo modelo do [kit de peças por tipo de serviço](./service-parts-kit.mdx)); quem despacha ajusta. As peças saem da base presas ao chamado, em nome do socorrista. No local, ele marca o que usou, e isso entra na OS. O que não foi usado vira devolução pendente, que a base confere e confirma (a mesma [devolução de peças](./part-return.mdx)); a pendência fica visível com quem está e há quanto tempo. Peça danificada ou perdida sai como perda, com motivo e autor. O carro de socorro tem ainda um estoque fixo (depósito próprio), e o que sai dele mostra o que repor. Fatos gravados: sugerido, levado, usado, devolvido; daí sai se a triagem acerta e como afinar o kit de cada sintoma.
4. **Transbordo entra** como resultado do chamado, com quem autorizou. **Acidente e roubo ficam fora:** o chamado marca o tipo e avisa quem cuida, sem fluxo próprio.

### Telas

| Quem | Aparelho | Telas |
| --- | --- | --- |
| Motorista | Celular | Pedir socorro (3 perguntas, funciona sem sinal); acompanhar (quem vem, placa, foto, previsão); confirmar que voltou a rodar |
| Torre de controle | Notebook | Fila de chamados com mapa; abrir chamado pelo telefone; detalhe do chamado (linha do tempo, triagem, despacho, custo, aprovação) |
| Despachante do socorro | Notebook e celular | Fila de chamados de todos os clientes; equipes e veículos de socorro livres; aceitar ou recusar o pedido |
| Socorrista | Celular | Meus chamados; ficha do veículo; a caminho, cheguei, resolvido ou precisa de guincho; fotos, peças, custo, pedir aprovação |
| Gestor | Notebook e celular | Aprovar custo acima do teto; ver panes que se repetem |
| Financeiro | Notebook | Conferir a fatura contra o aprovado, item por item |
| Embarcador | Notebook | Veículos parados por transportadora e previsão de volta, no nível concedido |
| Todos | Notebook | Indicadores do socorro; configurações (prestadores, teto, sintomas) |

## Validação com o cliente

Entrevistar a torre da JSL, a manutenção florestal da Suzano e um prestador de socorro terceirizado, levando um contrato e uma fatura real.

## O que ainda não sabemos (validar na entrevista)

Preço do socorro pesado no Brasil (saída, km, hora); o prazo de chegada combinado em contrato; o protocolo da gerenciadora de risco numa parada por pane; a parcela resolvida no local; como é o socorro nas estradas internas das fazendas e a cobertura de sinal ali. Os números dos EUA (TMC, FleetNet, 2018 a 2021) são de carga geral, em milhas, e não valem direto para rodotrem em estrada florestal.

## Fontes

- Custo do caminhão parado: [SETCESP, R$ 4 mil por dia](https://setcesp.org.br/noticias/caminhao-parado-custa-ate-r-4-mil-por-dia-e-dispara-custo-do-frete/); [SETCESP, hora parada](https://setcesp.org.br/noticias/a-lei-13-103-e-a-hora-parada/).
- Reparo na estrada e benchmarks: [FreightWaves](https://www.freightwaves.com/news/technology-stopping-truck-roadside-breakdowns); [TT News, TMC e FleetNet](https://www.ttnews.com/articles/tmc-fleetnet-america-unveil-findings-benchmarking-program); [truckinginfo, 7 erros no socorro](https://www.truckinginfo.com/articles/7-mistakes-to-avoid-for-smooth-roadside-repairs).
- Concessionárias: [Motiva Paraná](https://rodovias.motiva.com.br/parana/noticias/2026/maio/rodovias-da-motiva-parana-tem-um-atendimento-mecanico-a-cada-20-/); [ARTESP, especificação do socorro mecânico](https://dadosabertos.artesp.sp.gov.br/dataset/f9f9c624-5466-44a4-afac-79c9fe13032b/resource/7ef4a4e0-f5ef-4668-b238-8ca7ab1dc171/download/et-surod-gefor-c-ope-sau-socmec.pdf).
- Seguradoras: [Allianz Caminhão](https://www.allianz.com.br/content/dam/onemarketing/iberolatam/allianz-br/doc-para-links/L%C3%A2mina%20Allianz%20Caminh%C3%A3o_19.12.25.pdf); [Porto, guincho pesado](https://www.portoseguro.com.br/consulta-de-clientes/agregar-guincho-pesado).
- Queixas: [Reclame Aqui, Mapfre](https://www.reclameaqui.com.br/mapfre-1/guincho-para-remocao-nao-e-24h-conforme-contrato_Jo-boPK-VJmAyH9Z); [Reclame Aqui, Fusion](https://www.reclameaqui.com.br/fusion-protecao-veicular/demora-excessiva-no-reboque-em-rodovia-perigosa-durante-a-noite_WPwQSGRQ2teHArjT/); [Reclame Aqui, Max Car](https://www.reclameaqui.com.br/max-car/assistencia-24-horas-falhou-duas-vezes-e-precisei-contratar-guincho-particular_Ts407UHe4QKHmBOn/); [TJMG, 11 horas de espera](https://www.tjmg.jus.br/portal-tjmg/noticias/justica-condena-seguradora-de-carro-por-demora-no-envio-de-guincho-8ACC808B970F6784019759F09E5B22CE-00.htm); [BR-364](https://clickpetroleoegas.com.br/motorista-fica-horas-no-escuro-a-margem-da-br-364-esperando-socorro-que-nao-chegou-paga-guincho-do-proprio-bolso-e-justica-condena-concessionaria-de-rodovia-com-pedagio-de-ate-r-37-a-in-fpsv/).
- Segurança: [Olhar Digital, golpe do falso mecânico](https://olhardigital.com.br/2024/02/06/seguranca/novo-golpe-assaltantes-sabotam-carros-e-oferecem-ajuda/); [transp.net, transbordo e autorização](https://www.transp.net/blog/posts/acidente-com-carga-os-custos-alem-da-mercadoria/).
- Grandes players: [Sascar, gestão de incidentes](https://connectedfleet.michelin.com/pt-br/solucoes/gestao-de-incidentes); [FleetNet America](https://fleetnetamerica.com/?p=32); [Decisiv](https://www.ccjdigital.com/business/article/14914430/decisiv-offers-free-service-management-platform-for-fleets); [Mack OneCall](https://www.macktrucks.com/solutions/connectivity/onecall); [Mack ASIST](https://www.macktrucks.com/solutions/connectivity/asist); [TMT Road Call](https://transportation.trimble.com/en/asset-fleet-maintenance/blog/how-fleets-can-adapt-to-unexpected-breakdowns-with-tmt-road-call); [Michelin ONCall](https://business.michelinman.com/oncall/tire-service); [Fullbay](https://www.fullbay.com/mobile-truck-repair-software).
- Teto de aprovação: [Iowa DAS](https://das.iowa.gov/state-employees/fleet-services/serma/breakdowns); [SIRVA](https://driverroadservices.sirva.com/content/Getting%20Started.pdf).
- Código de falha: [VMRS](https://www.fleetequipmentmag.com/heavy-duty-truck-vmrs-service-codes/).
- Suzano: [hexatrens nas estradas internas](https://mundologistica.com.br/noticias/suzano-amplia-transporte-de-madeira-reflorestada-com-hexatrens-volvo).

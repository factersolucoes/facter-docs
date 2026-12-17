---
title: "Implantação"
sidebar_position: 60
tags: [engenharia, implantacao]
---

# Implantação

Painel de quem coloca uma empresa no Truck: as planilhas entram num lugar só, cada área diz com quem está e até quando, e o painel some de Configurações quando tudo fica pronto. Desenho aprovado: [mockup da implantação](/telas/truck/implantacao#painel), seção 1. Codado em 16/12/2026, começando pela frota.

## Modelo de dados

Migration `0106_onboarding`, contexto `onboarding` na API.

| Tabela | O que guarda |
| --- | --- |
| `onboarding_plans` | Uma linha por empresa: `starts_on` (o dia em que a oficina começa a usar), `version`, quem mudou por último |
| `onboarding_areas` | Uma linha por área do plano (`fleet`, `people`, `parts`, `tires`, `checklists`, `erp`, `history`): `state` (`with_customer`, `with_facter`, `ready`, `later`), `due_on`, quem mudou |

Cada importação da frota guarda a rodada e as linhas que ficaram para decidir (`0107_vehicle_import_runs`): é de onde saem a barra parcial da área, o "Decidir N" e a planilha do que ficou de fora.

O histórico de manutenção (`0108_maintenance_history`, contexto `maintenance`) é a sétima área:

| Tabela | O que guarda |
| --- | --- |
| `maintenance_history_import_runs` | Cada importação: arquivo, período (12, 24 meses ou tudo), contagens, quem importou e, se desfeita, quando e por quem |
| `maintenance_history_orders` | Uma ordem encerrada do SAP por linha: veículo (FK), número da ordem, tipo (`corrective`, `preventive`, `other`), abertura, fechamento, custo `numeric(14,2)` em BRL, km. Só insert; desfazer marca `undone_at` |
| `maintenance_history_pending_lines` | As linhas da importação que ficaram para decidir, com o motivo |

Uma ordem por número entre as que valem (índice único parcial `where undone_at is null`): mandar a planilha de novo não duplica, e ordem de importação desfeita pode entrar de novo. Nunca vira OS.

Empresa que nunca mexeu no plano não tem linha: a API devolve todas as áreas com a equipe dela, sem datas. **Atraso não é gravado**: é área aberta (`with_customer` ou `with_facter`) com `due_on` antes de hoje no fuso da empresa, calculado a cada leitura.

## Agregados e comandos

| Rota | Permissão | O que faz |
| --- | --- | --- |
| `GET /onboarding` | `settings.manage` | O painel: plano, hoje da empresa, `done` e, por área, estado calculado, `later`, prazo, planilha recebida, dias de atraso e os números do que já entrou |
| `GET /onboarding/summary` | `settings.manage` | Só o plano, sem perguntar aos módulos: alimenta a faixa do Início e o item de Configurações |
| `POST /onboarding/start` | `settings.manage`, `Idempotency-Key` | Muda o dia de início |
| `POST /onboarding/areas` | `settings.manage`, `Idempotency-Key` | Muda o prazo de uma área ou deixa ela para depois do início (`later`); o estado não se escolhe |
| `POST /onboarding/sheets/received` | `settings.manage`, `Idempotency-Key` | Guarda a planilha solta no painel para uma área que a Facter importa (pessoas, peças, pneus, checklists), como foi lida |
| `GET /onboarding/sheets/received/:id` | `settings.manage` | O conteúdo da planilha recebida, para a Facter baixar |
| `POST /onboarding/sheets` | `settings.manage` | Diz de que área é uma planilha solta, pelos títulos das colunas (hoje reconhece a frota e a lista de ordens do SAP; o resto volta `null`) |
| `GET /vehicle-imports/latest` | `vehicle.manage` | A última importação da frota com as linhas que ficaram para decidir |
| `POST /maintenance-history-imports/columns` | `settings.manage` | Liga as colunas da lista de ordens (Ordem, Tipo de ordem, Equipamento, Fim real…) |
| `POST /maintenance-history-imports/preview` | `settings.manage` | Classifica sem gravar: entram, já estavam, para decidir (por motivo), abertas no SAP, antes do período; e a base de custo do período |
| `POST /maintenance-history-imports` | `settings.manage`, `Idempotency-Key` | Classifica de novo dentro da transação e grava ordens, rodada e pendências |
| `POST /maintenance-history-imports/:id/undo` | `settings.manage`, `Idempotency-Key` | Desfaz em até 24 h (`HISTORY_IMPORT_UNDO_CLOSED` depois disso ou se já desfeita) |
| `GET /maintenance-history-imports/latest` | `settings.manage` | A última importação que vale, com as linhas para decidir |

As duas escritas levam a `version` lida: plano mudado por outra pessoa no meio volta 409 `ONBOARDING_PLAN_CHANGED_CONCURRENTLY`, inclusive na criação do primeiro plano.

## Leitura e performance

O painel não lê tabela de outro módulo. Cada dono expõe uma porta de contagem, reaproveitando as contagens das listas: `FleetSize` (assets: veículos, conjuntos, códigos do SAP em `external_refs`), `WorkforceSize` (people: pessoas e turnos), `StockSize` (stock: peças, pneus em serviço e montados) e `ChecklistLibrarySize` (checklists: modelos) e `MaintenanceHistorySize` (maintenance: ordens do histórico e pendências). A ordem acha o veículo pela porta `VehicleKeys` de assets (código do SAP em `external_refs` ou placa), nunca lendo a tabela de veículos. As leituras do plano são por chave (`org_id`), com teste de plano de consulta.

## Testes

Unitários do domínio (atraso, `done`, data válida) e das regras da tela (ordem da linha até o início, áreas que ficam depois de um novo início). Integração: painel vazio, números vindos dos módulos, permissão e isolamento, versões, atraso, `done`, data inexistente, reconhecimento da planilha. Restrições: uma linha por área, área conhecida, área presa a um plano, planilha recebida só para área da Facter e nunca vazia. Tela: painel com estados, planilha da frota reconhecida abrindo o Conferir, planilha não reconhecida, mudar área com a versão lida, aviso do início, erro de carga.

## Decisões

- **Uma área de soltar para todas as planilhas.** A equipe não precisa saber em que módulo cada uma entra; o Truck reconhece pelas colunas e o Conferir abre colunas, prévia e resultado dentro da Implantação (`/settings/onboarding/fleet`), com o mesmo fluxo da importação em Veículos.
- **Planilha solta fica na memória da aba.** Um arquivo escolhido no navegador não pode ser relido depois de recarregar; a lista some na recarga e o arquivo é escolhido de novo.
- **Ainda fora da tela**, porque o dado não existe: o treino por turno na linha até o início. Importação de pessoas, peças, pneus e checklists vem depois; até lá, planilha dessas áreas aparece como "Não reconhecemos" e, com a área escolhida, "A Facter importa esta".
- **Histórico de manutenção (codado em 16/12/2026):** ordens encerradas do SAP entram numa tabela própria, com origem e número da ordem, só leitura, sem virar OS. O marco "começou a usar o Truck" fica no plano da implantação (`starts_on`) e é a única referência de antes e depois para todo indicador (regra em `padroes/analise.md`, seção 5). Mockup: Implantação, seção 5.
- **Estado da área vem do dado (codado em 16/12/2026, migration 0109):** com a sua equipe até o dado entrar; com a Facter quando a planilha chegou pelo painel e ainda não entrou; pronta quando entrou e nada ficou para decidir. Linhas para decidir devolvem a área à equipe. A integração com o SAP ainda não tem sinal próprio e fica com a equipe até ser deixada para depois. Pessoa só decide o prazo e o `later`. `onboarding_sheets` é só insert; a mais nova de cada área vale. O diálogo da área virou "Prazo de &lt;área&gt;", com a planilha recebida para baixar.
- **Conjuntos pelo Local de instalação (codado em 16/12/2026):** a importação da frota monta um conjunto por local (`IMP-FL-CJ-022` vira `CJ-022`). O tipo sai das carretas e dollies, sem olhar a ordem das linhas; cada uma vai para a posição do seu tipo e o cavalo é engatado. Conjunto que já existe fica como está. Fica para conferir, sem montar: local com linha para decidir, dois cavalos, composição sem tipo ou veículo já em outro conjunto. Gravação em lote (`assembleMany`), sem laço no banco. Reenviar a frota com os veículos já cadastrados oferece "Montar N conjuntos".
- **Período termina no mês corrente:** 24 meses em dezembro de 2026 vão de janeiro de 2025 a dezembro de 2026, como no mockup.
- **Desfazer por um dia, sem apagar:** a importação e as ordens dela ficam marcadas como desfeitas; as OS do Truck não mudam.
- **Ainda fora da tela do histórico:** "Ver um veículo" e "Analytics com 24 meses de base" do resultado. A tela do veículo e o Analytics ainda não mostram o histórico; os links entram quando o desenho aprovado deles ganhar o estado de antes e depois.

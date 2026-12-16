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
| `onboarding_areas` | Uma linha por área do plano (`fleet`, `people`, `parts`, `tires`, `checklists`, `erp`): `state` (`with_customer`, `with_facter`, `ready`, `later`), `due_on`, quem mudou |

Empresa que nunca mexeu no plano não tem linha: a API devolve todas as áreas com a equipe dela, sem datas. **Atraso não é gravado**: é área aberta (`with_customer` ou `with_facter`) com `due_on` antes de hoje no fuso da empresa, calculado a cada leitura.

## Agregados e comandos

| Rota | Permissão | O que faz |
| --- | --- | --- |
| `GET /onboarding` | `settings.manage` | O painel: plano, hoje da empresa, `done` e, por área, estado, prazo, dias de atraso e os números do que já entrou |
| `GET /onboarding/summary` | `settings.manage` | Só o plano, sem perguntar aos módulos: alimenta a faixa do Início e o item de Configurações |
| `POST /onboarding/start` | `settings.manage`, `Idempotency-Key` | Muda o dia de início |
| `POST /onboarding/areas` | `settings.manage`, `Idempotency-Key` | Muda estado e prazo de uma área |
| `POST /onboarding/sheets` | `settings.manage` | Diz de que área é uma planilha solta, pelos títulos das colunas (hoje reconhece a frota; o resto volta `null`) |

As duas escritas levam a `version` lida: plano mudado por outra pessoa no meio volta 409 `ONBOARDING_PLAN_CHANGED_CONCURRENTLY`, inclusive na criação do primeiro plano.

## Leitura e performance

O painel não lê tabela de outro módulo. Cada dono expõe uma porta de contagem, reaproveitando as contagens das listas: `FleetSize` (assets: veículos, conjuntos, códigos do SAP em `external_refs`), `WorkforceSize` (people: pessoas e turnos), `StockSize` (stock: peças, pneus em serviço e montados) e `ChecklistLibrarySize` (checklists: modelos). As leituras do plano são por chave (`org_id`), com teste de plano de consulta.

## Testes

Unitários do domínio (atraso, `done`, data válida) e das regras da tela (ordem da linha até o início, áreas que ficam depois de um novo início). Integração: painel vazio, números vindos dos módulos, permissão e isolamento, versões, atraso, `done`, data inexistente, reconhecimento da planilha. Restrições: uma linha por área, área e estado conhecidos, área presa a um plano. Tela: painel com estados, planilha da frota reconhecida abrindo o Conferir, planilha não reconhecida, mudar área com a versão lida, aviso do início, erro de carga.

## Decisões

- **Uma área de soltar para todas as planilhas.** A equipe não precisa saber em que módulo cada uma entra; o Truck reconhece pelas colunas e o Conferir abre colunas, prévia e resultado dentro da Implantação (`/settings/onboarding/fleet`), com o mesmo fluxo da importação em Veículos.
- **Planilha solta fica na memória da aba.** Um arquivo escolhido no navegador não pode ser relido depois de recarregar; a lista some na recarga e o arquivo é escolhido de novo.
- **Ainda fora da tela**, porque o dado não existe: barra de progresso por área, "Baixar o que ficou de fora" (precisa guardar as linhas pendentes) e o treino por turno na linha até o início. Importação de pessoas, peças, pneus e checklists vem depois; até lá, planilha dessas áreas aparece como "Não reconhecemos" e, com a área escolhida, "A Facter importa esta".
- **Histórico de manutenção (desenhado, não codado):** ordens encerradas do SAP entram numa tabela própria, com origem e número da ordem, só leitura, sem virar OS. O marco "começou a usar o Truck" fica no plano da implantação e é a única referência de antes e depois para todo indicador (regra em `padroes/analise.md`, seção 5). Mockup: Implantação, seção 5.

---
title: "Pessoas"
sidebar_position: 20
tags: [produto, pessoas]
---

# Pessoas

Quem trabalha na oficina — cargos, funcionários, equipes e horários. É o cadastro que sustenta o **custo de mão de obra** e **quem executa cada serviço**. Separado de **Membros** (quem acessa o sistema): um funcionário pode existir sem login, e quem tem login nem sempre é da oficina.

**Status:** Em construção · **Desde:** 10/2026 (task 2.2)

## Para quem

| Papel | O que faz aqui |
| --- | --- |
| Administrador / Gestor | Cria e gere cargos, funcionários e turnos; define o valor da hora; designa base/turno; desativa |
| Supervisor de manutenção | Designa base e turno de quem trabalha na sua base; vê os cadastros |
| Finance | Vê os funcionários e o valor da hora para custo, sem poder alterar |
| Qualquer membro com `employee.view` | Lê as listas e a ficha |

## Fluxos

1. **Criar cargo** — nome + grupo (Oficina ou Liderança). O valor da hora entra depois, no reajuste, e vale a partir da data escolhida.
2. **Adicionar funcionário** — nome e cargo bastam (o cargo já traz grupo e valor); base, equipe e matrícula são opcionais.
3. **Criar horário** (aba Horários em Turnos) — os dias e o horário desenhados numa régua do dia (bloco de trabalho e intervalo que se arrastam) e a pausa automática. Ex.: Manhã, Tarde, Noite.
4. **Criar equipe** (aba Equipes) — nome, responsável (alguém da Liderança) e a escala: **Fixa** (o horário digitado ali mesmo, que fica salvo com o nome da equipe na aba Horários, ou um horário já cadastrado) ou **Gira** (sequência de horários e folgas, trocando toda semana, todo dia ou a cada N semanas). Diz-se só onde a equipe está esta semana (ou hoje); daí em diante o sistema conta sozinho e mostra as próximas trocas.
5. **Designar** — mudar a base ou a equipe de alguém (ação nomeada, não edição livre).
6. **Corrigir** — nome e matrícula depois do cadastro.
7. **Reajustar valor** — abre um novo valor datado para o cargo; o passado não é reescrito.
8. **Mudar responsável da equipe** — troca quem responde pela equipe, sem mexer na escala.
9. **Desativar / reativar** — sai das listas e das novas designações; o histórico fica guardado.

## Regras de negócio

- **O cargo carrega o grupo** (Oficina executa serviço; Liderança responde por turno e aprovações). O funcionário **herda o grupo do cargo** — é o que separa Oficina de Liderança na sidebar e nas listas.
- **Valor da hora com histórico datado.** Um reajuste abre um novo período; sessões já fechadas mantêm o valor congelado do passado. Ler o valor pede `labor_rate.view`; definir pede `labor_rate.manage`.
- **Horário é o padrão semanal** (dias + janela de trabalho + intervalo opcional). A exceção planejada (plantão de domingo/feriado) é outra tela, futura.
- **Equipe segue uma escala.** Fixa fica sempre no mesmo horário; a que gira percorre a sequência em ordem e volta ao início. A troca semanal acontece na segunda, 00:00 (a oficina não trabalha domingo). Mudar a escala vale a partir de hoje; o passado fica gravado.
- **Horário em uso não sai.** Desativar um horário que alguma equipe ativa usa é recusado — primeiro muda-se a escala dela.
- **O responsável é da equipe e é alguém da Liderança.** Não é um rótulo: é quem responde pela equipe e aparecerá como responsável nas OS dela (comportamento ligado em 2.4). Por isso é da Liderança.
- **Mudança é por ação nomeada, nunca edição livre** — cada ação valida e mantém a consistência (ex.: trocar a equipe não mexe no valor; mudar o responsável não mexe na escala).
- **Busca sem acento e sem caixa** — "meca" encontra "Mecânico".
- **Toda mudança do funcionário é gravada** (base, cargo, equipe, nome, matrícula, situação) como fato imutável — fato não gravado não se recupera.

## Permissões

| Ação | Papéis padrão |
| --- | --- |
| Ver listas e ficha (`employee.view`) | Admin, Gestor, Supervisor, Finance |
| Designar base e equipe (`employee.assign`) | Admin, Gestor, Supervisor, Planner |
| Criar/corrigir/desativar cargo, funcionário, equipe, horário (`employee.manage`) | Admin, Gestor, Supervisor |
| Ver o valor da hora (`labor_rate.view`) | Admin, Gestor, Finance |
| Definir o valor da hora (`labor_rate.manage`) | Admin, Gestor |
| Mudar o responsável da equipe (`shift.assign_responsible`) | Admin, Gestor, Supervisor |

## Indicadores

Alimenta o **custo de mão de obra** (valor/hora por cargo, somável por base e por turno) e, pela **movimentação** gravada, a leitura de mudanças no tempo (turnover, remanejamento) — a base do organograma/BI e do custo por turno, que acendem com as sessões (2.4). Definições de custo em `engenharia/`.

## Limites conhecidos

- O **comportamento do turno** (horas trabalhadas, hora extra, noturno, pausa no tablet) depende das sessões — entra na 2.4.
- O **responsável nas OS** é gravado agora, mas só aparece na OS quando as sessões ligarem (2.4).
- **Boxes** não entraram nesta fatia.
- A tela de **histórico de movimentação** e o **planejamento de exceções** (plantão, troca avulsa de uma pessoa) estão desenhados (mockups) e entram depois.

## Histórico

| Data | Mudança | PR / ADR |
| --- | --- | --- |
| 10/2026 | Módulo Pessoas: cargos, funcionários, turnos — cadastro, ações, permissões, busca e paginação | ADR-018 |
| 12/2026 | Turnos que giram: **Equipes** (fixa ou girando por semana, dia ou a cada N semanas) e **Horários**; o responsável passa do horário para a equipe | mockup turnos-rodizio (modelo A, bloco R2) |

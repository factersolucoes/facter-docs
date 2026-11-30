---
title: "Veículos"
sidebar_position: 4
tags: [engenharia, ativos, veiculos]
---

# Veículos

Contexto `assets`, funcionalidades `vehicles`, `vehicle-bases`, `meters`, `trailer-sets`. Esquema em [schema-v2/ativos](../schema-v2/ativos.md).

## Base de casa (decidida em 30/11/2026)

- **O que é:** a base a que o veículo pertence. Opcional; sem ela, o veículo está "Sem base".
- **Como muda:** `POST /vehicles/:id/base` (`vehicle.manage`, `Idempotency-Key`), com a base ou `null`. Fecha o período atual e abre o novo na mesma transação, com quem e quando (AST-21). Mudar para a mesma base não grava nada. Evento `vehicle.base_changed`, que recalcula a agenda do veículo.
- **Consultas:** `GET /vehicles/:id/base` (atual e histórico) e `GET /vehicles/without-base` (filtro "Sem base", com cursor).
- **Preenchimento inicial:** a base da última OS de cada veículo ativo; quando a portaria (2.20) existir, a última entrada também conta.
- **OS em outra base:** usa a base da OS naquela passagem e não muda a base de casa.
- **Agenda:** o cartão usa a base da OS aberta; sem OS, a base de casa; sem as duas, só aparece sem filtro de base.
- **Tela:** o campo no cadastro do veículo e o filtro "Sem base" chegam com as telas (hooks em `features/vehicles/vehicle-base-api.ts`).

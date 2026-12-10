---
title: Las piezas
---

# Las piezas

`bond-orchestrator` coordina el ciclo completo de tus tickets, pero trabaja apoyado en tres piezas independientes y enfocadas: **Bond** (app de escritorio), **hc** (`herdr-core`) y **bond** (la CLI). Esta página explica qué hace cada una y cómo se comunican.

```text
┌────────────────────────────────────────────────────────────────────┐
│ Anfitrión (tu máquina)                                             │
│                                                                    │
│  Bond (app escritorio) ── HTTP + token ──▶ bond-orchestrator       │
│         │                                   │  ▲                   │
│         │ conecta máquina hc                │  │ docker exec +     │
│         ▼                                   ▼  │ FIFO pr.fifo      │
│  ┌──────────────────────────────────────────────────────────────┐  │
│  │ Contenedor Docker aislado (bond-app-runner:p5)               │  │
│  │   hc (máquina bond-<run>) ──▶ bond tui / bond team           │  │
│  │     ├── t1: gru (agente principal)                           │  │
│  │     └── t2..tn: minions (delegados en worktrees)             │  │
│  └──────────────────────────────────────────────────────────────┘  │
└────────────────────────────────────────────────────────────────────┘
```

## Bond — la app de escritorio

**Bond** (`bond-app`, versión **1.1.0**, repo [`bond-labs-hq/bond-app`](https://github.com/bond-labs-hq/bond-app)) es la interfaz gráfica del orquestador (un fork de `herdr-app`). Se abre con `bond app` o `bond-orchestrator open`.

- **Layout y mods integrados**: trae de serie el layout `bond` (su único layout), los temas `bond-light` y `bond-dark`, y los siete mods `bond-*` (`bond-board`, `bond-settings`, `bond-agents`, `bond-pane`, `bond-tabs`, `bond-titlebar` y `bond-status`).
- **Comunicación local**: los mods consultan la API local en `http://127.0.0.1:6969/api/v1` autenticándose con `~/.bond-app/token`.
- **Espacio por run**: pulsar la tarjeta de un run vivo abre en Bond el espacio de su máquina `hc`, con el orquestador como primera pestaña y un botón por run para alternar entre modo **PESTAÑAS** (una pestaña por agente) o **PANELES** (rejilla 2×2).
- **Ocultar sin matar**: cerrar la pestaña (`×`) o pulsar **«Ocultar»** en un agente lo aparca (`terminal.park`) sin detener el proceso; vuelve al pulsar **«Sincronizar Terminal»**. Si el orquestador del run termina de forma anómala, el run pasa a **En espera** y se relanza en una terminal nueva.
- **Actualización propia**: se descarga desde sus releases (`latest.json` con verificación SHA-256 por plataforma) y se actualiza de forma autónoma. Requisito mínimo del orquestador: Bond ≥ **1.0.0**.

## hc — `herdr-core`

**hc** (`0.1.22` en la imagen `bond-app-runner:p5`, desde [`herdr.dev`](https://herdr.dev)) es el núcleo multiplexor de terminales pensado para agentes.

- **Máquinas efímeras sin red entrante**: al arrancar un run, el orquestador registra el contenedor como máquina `bond-<run>` vía `docker exec`, sin abrir puertos ni depender de SSH. Al terminar o borrar el run, la máquina desaparece con el contenedor.
- **Estado de terminales en vivo**: el orquestador consulta `hc ls` para poblar el panel **Agentes** (`bond-agents`). Solo cuentan como agentes los agentes de código (`bond`, `pi`, `claude`, `codex`, `copilot`, `opencode`, `crush`, `agy`, `gemini`…); las shells auxiliares o servidores `npm`/`node` no ensucian el contador de activos.
- **Verificación estricta**: su binario va fijado por versión y hash `sha256` tanto en el host como en la imagen runner (`https://releases.herdr.dev/core/latest.json`).

## bond — la CLI

**bond** (`1.18.0`, repo [`bond-labs-hq/bond`](https://github.com/bond-labs-hq/bond)) es la herramienta que prepara repositorios, traduce configuraciones entre agentes y coordina equipos tanto dentro de los runs como en tu puesto local. Se instala exclusivamente con npm:

```sh
npm install -g @bond-labs-hq/bond
```

(`bond-orchestrator setup` la instala automáticamente.)

### Qué resuelve `bond` en cada capa

1. **Configuración única por repo (`.bond/bond.toml`)**: declaras una sola vez los agentes (`pi`, `claude`, `copilot`, `codex`, `opencode`, `crush`, `agy`), servidores MCP, skills y comandos. `bond sync` genera los ficheros nativos de cada herramienta sin pisar lo que hayas editado a mano (salvo con `--force`, guardando `.bak`).
2. **Bondificación automática en runs**: si lanzas un ticket contra un repo sin `.bond/bond.toml` (y dejas activado *bondificar*), el run ejecuta `bond init --yes` antes de arrancar el agente para que disponga de skills, reglas y herramientas desde el primer segundo.
3. **Equipos paralelos (`bond team`)**: tanto dentro de un run (`--engine hc`, vía `BOND_APP=1`) como en tu máquina con Herdr clásico, levanta worktrees aislados con un agente por rama —o una rama vertical coordinada en un **hub**—.
4. **Bond Extensions para `pi`**: al inicializar un repo con `pi`, `bond init` enlaza `~/.bond/pi` en `.pi/settings.json` añadiendo pie de estado (`status-line.ts`), cabecera (`bond-header.ts`), la herramienta `repo_map`, `record_decision` y registro de presupuesto (`budget.ts`).
5. **Catálogos y decisiones**: comparte skills, comandos y MCPs versionados por git (`bond catalog`) y registra decisiones técnicas trazables en Markdown (`bond decisions`).

### Resumen rápido de grupos de comandos

| Ámbito | Comandos principales | Ver detalle |
| --- | --- | --- |
| **Máquina** | `bond setup`, `bond doctor`, `bond models`, `bond run`, `bond update` | [Referencia CLI](/referencia) |
| **Repositorio** | `bond init`, `bond sync`, `bond catalog`, `bond decisions`, `bond hub` | [Hubs y decisiones](/hubs-y-decisiones) |
| **Trabajo diario** | `bond app`, `bond tui` (`bond dev`), `bond team`, `bond status`, `bond sessions`, `bond budget`, `bond summary`, `bond handoff` | [Puesto y equipos](/puesto-y-equipos) |

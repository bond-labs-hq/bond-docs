---
layout: home

hero:
  name: bond
  text: Tu orquestador de agentes de código
  tagline: "Escribe un ticket, lánzalo al tablero y bond-orchestrator lo ejecuta en su propio contenedor Docker: un agente por repo, varios runs a la vez, entrega por rama. bond, hc y la app de escritorio Bond son las piezas."
  actions:
    - theme: brand
      text: Empieza aquí
      link: /getting-started
    - theme: alt
      text: Ver en GitHub
      link: https://github.com/bond-labs-hq/bond-orchestrator

features:
  - icon: '<span class="feature-badge">ticket → run</span>'
    title: Del ticket al run
    details: "El tablero reparte tus tickets en columnas (Ready, Running, Waiting, Finished, Error). Arrastras una tarjeta a Running y nace un run: un hub-contenedor Docker con su hc y su bond."
    link: /orquestador
    linkText: Cómo funciona el orquestador
  - icon: '<span class="feature-badge">runs aislados</span>'
    title: Un contenedor por run
    details: "Cada run vive en su contenedor, con sus credenciales entrando por stdin y sin volúmenes compartidos. Al terminar, la máquina hc y su red se borran con el contenedor."
    link: /orquestador
    linkText: Runs, imagen del runner y servicio
  - icon: '<span class="feature-badge">7 agentes</span>'
    title: Los agentes que uses
    details: "pi, Claude Code, Codex, Copilot CLI, opencode, Crush o Antigravity. Ninguno es obligatorio: con uno ya orquestas; dentro del run, los delegados toman el primer minion libre."
    link: /piezas
    linkText: Las piezas del ecosistema
  - icon: '<span class="feature-badge">npm</span>'
    title: Se instala con npm
    details: "Un comando instala todo — orquestador, bond y la app Bond —: npx -y @bond-labs-hq/bond-orchestrator@latest setup. Las actualizaciones internas leen npm; la app, sus releases de GitHub."
    link: /getting-started
    linkText: Instalación y primeros pasos
---

## ¿Qué es esto?

**bond-orchestrator** es un orquestador local: no hay servidor externo. Lee tus repos y tus
tickets (GitHub, Azure DevOps, Jira), lanza cada ticket en su propio contenedor y vigila el
run hasta que entrega una rama con el trabajo. La interfaz es **Bond**, la app de escritorio,
y el estado vive en tu máquina (`~/.bond-app`).

Las piezas que lo acompañan:

- **bond** — la CLI que configuran los agentes, genera su integración por repo y coordina
  equipos dentro de un run.
- **hc** (herdr-core) — el núcleo de terminales multiplexor donde vive cada agente; la
  versión va fijada en el orquestador y en la app.
- **Bond** — la app de escritorio: tablero, ajustes y vigilancia del orquestador.

::: tip ¿Vienes de la instalación anterior?
La instalación vieja (`@jmanuelcorral/*`, Homebrew o binarios) tiene una guía de
[migración](/migracion) que conserva tu configuración, tu token y tus runs.
:::
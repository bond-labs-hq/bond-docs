---
layout: home

hero:
  name: bond
  text: Entorno de desarrollo agéntico opinionado
  # El hero escribe «prefix + palabra», la borra y escribe la siguiente, en bucle
  typewriter:
    prefix: Entorno de desarrollo agéntico
    words: [opinionado, optimizado, profesional]
  tagline: "Conecta tus issues de GitHub o Jira con runs agénticos aislados e itera con buenas prácticas de desarrollo multiagente. Bond, un harness basado en pi, trabaja codo con codo con Claude Code, Codex, Copilot y Antigravity (agy)."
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
    details: "Crea un ticket a mano, desde GitHub, Jira o una PR abierta. Lánzalo desde su tarjeta en Bond y nace un run aislado con su propio hc y bond."
    link: /orquestador
    linkText: Cómo funciona el orquestador
  - icon: '<span class="feature-badge">1 contenedor / run</span>'
    title: Aislamiento y seguridad
    details: "Imagen runner dedicada, credenciales por stdin, sin volúmenes compartidos del host ni puertos publicados. Tu credencial de GitHub entra por stdin y la entrega (push y PR) la hace el orquestador."
    link: /orquestador#seguridad
    linkText: Modelo de seguridad
  - icon: '<span class="feature-badge">multi-repo · hub</span>'
    title: Repos sueltos o hubs completos
    details: "Coordina cambios entre frontend, backend y librerías con hub.toml: una rama vertical, un worktree y un agente por repositorio dentro del mismo run."
    link: /hubs-y-decisiones
    linkText: Hubs, catálogos y decisiones
  - icon: '<span class="feature-badge">7 agentes</span>'
    title: Tus agentes, una sola mesa
    details: "pi, Claude Code, Codex, Copilot CLI, opencode, Crush o Antigravity (agy). Dentro del run, el orquestador delega en paralelo con bond team."
    link: /puesto-y-equipos
    linkText: Puesto de trabajo y equipos
---

<script setup>
import { VERSIONS } from "./.vitepress/versions";
</script>

## Cómo funciona de punta a punta

<div class="bond-pipeline">
  <div class="bond-step">
    <div class="bond-step-num">1</div>
    <strong>Ticket</strong>
    <span>Escríbelo a mano o impórtalo desde una issue de GitHub, Jira o una PR abierta. Elige repo (o hub) y agente.</span>
  </div>
  <div class="bond-step">
    <div class="bond-step-num">2</div>
    <strong>Contenedor + hc</strong>
    <span>bond-orchestrator levanta <code>bond-app-runner:p5</code>, inyecta credenciales por <code>stdin</code> y registra la máquina en <code>hc</code>.</span>
  </div>
  <div class="bond-step">
    <div class="bond-step-num">3</div>
    <strong>Trabajo y delegación</strong>
    <span>El agente principal (<code>gru</code>) implementa o delega subtareas con <code>bond team</code> mientras tú sigues las terminales desde Bond.</span>
  </div>
  <div class="bond-step">
    <div class="bond-step-num">4</div>
    <strong>Verificación y PR</strong>
    <span>Pídele al agente <code>bond-app pr</code>: verifica, commitea, empuja la rama y abre la PR.</span>
  </div>
</div>

## Así se ve

![El tablero de Bond con un ticket en cada columna](/media/kanban.webp)

El [recorrido visual](/recorrido) lo enseña todo con runs reales: el alta de un ticket,
un run en marcha, el modo hub y los agentes.

## Cómo arrancar con Bond

Un run real de principio a fin: creas un ticket desde una issue del repo de demo
(`bond-labs-hq/bond-demo-web`), lo lanzas con `pi` y abres su consola para ver al agente
trabajar en su contenedor hasta dejar los tests en verde. El tramo en que pi trabaja va
acelerado (×3).

<Clip name="uso-run" caption="Del ticket a la consola: issue de GitHub, «Lanzar run» y pi trabajando (acelerado ×3)." />

## Las piezas del ecosistema

Decidimos construir bond pensando en buenas prácticas y en no tener que instalar muchas cosas en la máquina de quien desarrolla. bond te monta Docker, devcontainers y Linux (lo mejor para programar) y se encarga de que todo el desarrollo ocurra en un sandbox: así los agentes trabajan en un entorno protegido y aislado. Cuatro piezas pequeñas se reparten el trabajo:

<div class="bond-card-grid">
  <div class="bond-card">
    <div class="bond-card-kicker">servicio local · v{{ VERSIONS.orchestrator }}</div>
    <h3>bond-orchestrator</h3>
    <p>El motor en segundo plano, en <code>127.0.0.1:6969</code>. Gestiona la cola de tickets, los contenedores Docker, la verificación, el canal FIFO de entrega y las PR en GitHub o Azure.</p>
  </div>
  <div class="bond-card">
    <div class="bond-card-kicker">app de escritorio · v{{ VERSIONS.bondApp }}</div>
    <h3>bond-app</h3>
    <p>Tu interfaz gráfica: tablero Kanban de 5 columnas (<code>bond-board</code>), asistente inicial, ajustes y consola en vivo conectada a las terminales de cada run.</p>
  </div>
  <div class="bond-card">
    <div class="bond-card-kicker">terminales · v{{ VERSIONS.hc }}</div>
    <h3>hc</h3>
    <p>herdr-core: el núcleo de terminales que registra cada contenedor como máquina propia (<code>bond-&lt;run&gt;</code>) sin SSH ni puertos abiertos.</p>
  </div>
  <div class="bond-card">
    <div class="bond-card-kicker">CLI &amp; harness · v{{ VERSIONS.bondCli }}</div>
    <h3>bond</h3>
    <p>Configura agentes por repo (<code>.bond/bond.toml</code>), coordina equipos en worktrees (<code>bond team</code>), hubs, catálogos y memoria de decisiones.</p>
  </div>
</div>

## Explora la documentación

- **[Primeros pasos](/getting-started)** — Instala todo con un comando (`setup`), completa el asistente en 4 pasos y lanza tu primer run.
- **[El orquestador](/orquestador)** — El tablero, estados del run, catálogo de herramientas de la imagen runner, autenticación y seguridad.
- **[Puesto de trabajo y equipos](/puesto-y-equipos)** — Cómo trabajan `gru` y sus minions, `bond team`, modo bucle (`bond-app loop`) y traspasos (`bond handoff`).
- **[Hubs, catálogos y decisiones](/hubs-y-decisiones)** — Trabajo multi-repositorio con `hub.toml`, catálogos compartidos y memoria de decisiones.
- **[Referencia CLI](/referencia)** — Todos los comandos de `bond-orchestrator` y `bond`, rutas en disco y variables de entorno.
- **[FAQ y glosario](/faq-y-glosario)** — Dudas frecuentes de arquitectura, modelos, seguridad y definiciones clave.

::: tip ¿Vienes de la instalación anterior?
Si usabas `@jmanuelcorral/bond-app` o `@jmanuelcorral/bond`, Homebrew o binarios sueltos, sigue la [guía de migración](/migracion): `setup` conserva tu configuración, tu token de `~/.bond-app` y tus tickets.
:::

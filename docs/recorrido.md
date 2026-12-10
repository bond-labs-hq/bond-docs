---
title: Recorrido visual
---

# Recorrido visual

Así se usa bond-orchestrator desde Bond, de punta a punta: el tablero, el alta de un
ticket, un run en marcha, un hub con un agente por repo y los agentes que puedes
conectar. Todo lo de esta página está grabado con **bond-app 1.3.2** y
**bond-orchestrator 0.7.2** sobre tres repos de demo públicos —
[bond-demo-web](https://github.com/bond-labs-hq/bond-demo-web),
[bond-demo-api](https://github.com/bond-labs-hq/bond-demo-api) y el hub que los junta,
[bond-demo-hub](https://github.com/bond-labs-hq/bond-demo-hub)— con **pi** y un modelo
local. Los runs son reales: lo que ves en las consolas lo escribió el agente.

## El tablero

![El tablero de Bond con un ticket en cada columna](/media/kanban.webp)

El tablero reparte los tickets por el estado de su run:

| Columna | Qué hay |
| --- | --- |
| **Listos** | Tickets creados que aún no has lanzado (y los que están encolados o analizando su hub). |
| **En curso** | El agente trabaja (o se están pasando los comandos de verificación). |
| **En espera** | El agente te necesita: terminó y espera respuesta, o el run está bloqueado. El motivo sale en la tarjeta. |
| **Terminados** | Trabajo cerrado. El contenedor y la sesión siguen vivos para consultarlos. |
| **Con error** | Solo aparece cuando tiene tarjetas: fallos del contenedor, timeout, presupuesto o push. |

Cada tarjeta dice el estado, el número de la issue, el repo y la rama, el agente y en qué
anda, y cuánto lleva. Arriba están los contadores, el buscador de tickets y ramas,
**+ Nuevo ticket**, **Ajustes** y el panel **Agentes**; abajo, la barra de estado con la
API, la cuenta de GitHub, los runs activos y las versiones de Bond y hc.

## Alta de un ticket

<Clip name="alta-ticket" caption="De una issue de GitHub a un ticket en Listos: qué, dónde y quién." />

El diálogo **Nuevo ticket** tiene tres bloques:

1. **Qué**: la historia. Aquí, una issue de GitHub: escribe `owner/repo` para ver las
   de ese repo y elige una. Rellena el título y la historia (lo que lee el agente, que
   sigue siendo editable). También puede venir de Jira o escribirse a mano, y la pestaña
   **Desde una PR** parte de una PR o una rama que ya existen.
2. **Dónde**: el repo. Una issue de GitHub precarga el suyo; si no, la lista junta
   favoritos (★), recientes, Azure Repos y la búsqueda de GitHub. La rama base es
   opcional (por defecto, la del repo).
3. **Quién**: el agente —**pi**, **claude**, **codex**, **copilot** o **agy**— y el
   modelo.

El pie resume el ticket antes de crearlo: issue, repo, agente y la rama del run
(`feat/<ticket>`). El ticket queda en **Listos**: no arranca hasta que lo lances.

![Las opciones del alta desplegadas](/media/alta-opciones.webp)

En **Opciones** (plegadas) están:

- **Sin contenedor**: el run corre en tu equipo, con tu HOME y tus logins, sin Docker
  (sin aislamiento).
- **Bondificar el repo**: `bond init` y un commit propio si el repo no tiene `.bond/`.
- **Docker en el run**: para devcontainers y compose; el contenedor va privilegiado.
- **Navegador del host**: los agentes navegan con un Chrome de este equipo.
- **Comprimir contexto** (headroom), **Login de Azure** y **Modo loop** (solo en hubs).
- **Timeout** (0 = sin límite) y **memoria** del contenedor.

## Lanzar un run

<Clip name="lanzar-run" caption="«Lanzar…» en la tarjeta: el ticket pasa a En curso y gru aparece en el panel de agentes." />

**Lanzar…** en la tarjeta enseña lo que va a pasar —coste máximo del run, timeout,
agente y con qué credencial se clona (llega al contenedor por stdin)— y **Lanzar run**
lo arranca: nace el contenedor, se clona el repo en `feat/<ticket>` y el agente empieza
con la historia. El panel **Agentes** enseña al orquestador del run, **gru**, y su
estado.

## Seguir la sesión del agente

<Clip name="sesion-run" caption="Pulsa la tarjeta: la sesión del run se abre en Bond y ves trabajar al agente." />

Pulsar la tarjeta abre la **sesión del run** en la consola de Bond: una pestaña por
agente, con la terminal del agente tal cual. La cabecera lleva la rama, **Shell** (una
shell en el contenedor), **VS Code** y el menú del run; **←** vuelve al tablero.

Aquí pi lee el repo, escribe `src/cart.js` con sus tests, toca la web, pasa `npm test`
(8 de 8 en verde) y resume lo que hizo. Al terminar, el run pasa a **En espera** y el
panel avisa: **gru te necesita**. **Responder →** te lleva a su terminal para que le
escribas: otra tarea, un ajuste o «abre la PR».

![El menú de una tarjeta en curso](/media/tarjeta-menu.webp)

El menú **⋯** de la tarjeta tiene lo demás: abrir la sesión, una shell del contenedor,
abrirlo en VS Code, los artefactos del run, abrir un puerto web, **Terminado…** (lo pasa
a Terminados sin parar el contenedor), copiar el `docker exec`, actualizar el
contenedor, su memoria, cancelar el run y borrar el ticket.

## Modo hub: un agente por repo

Un **hub** es un repo que agrupa otros en su `hub.toml` (aquí, la API y la web de la
tienda). Un ticket sobre un hub trabaja en todos sus repos con la misma rama.

![El alta detecta el hub](/media/alta-hub.webp)

En el alta, el hub se elige como cualquier repo: si trae `hub.toml`, el diálogo enseña
**Tipo hub detectado** y el ticket va en modo hub. **Tratarlo como repo normal** lo deja
como un repo más.

![Opciones por defecto de un ticket de hub](/media/alta-hub-opciones.webp)

Un ticket de hub trae más opciones marcadas por defecto (Docker, navegador del host,
compresión de contexto y modo loop) y elige el **motor de equipo**: paneles nativos de
hc o la TUI clásica de herdr.

<Clip name="hub-lanzar" caption="Al lanzarlo, el run monta el hub, lo analiza (bond hub check) y arranca." />

Al lanzarlo, el run monta el hub y sus repos en el contenedor y lo **analiza**: comprueba
que cada repo se puede leer, que existen las bases y que no falta nada que la historia
necesite. Si hay huecos, el run se queda en **En espera** (bloqueado) con el diagnóstico
y **Aprobar arreglos…** para lo que tiene arreglo automático. Aquí la tarjeta dice
`bond hub check · análisis: listo` y el run arranca.

Un run de hub arranca **solo al líder, gru**, en el hub. gru puede hacer el trabajo él
mismo (abre la rama del run en cada repo que toca) o repartirlo con `bond team`, un
agente por repo en su propio worktree, **pero solo si tú se lo pides**: no abre agentes
por su cuenta.

<Clip name="hub-equipo" caption="gru propone dos caminos; al pedirle el equipo aparecen kevin y stuart, uno por repo. Vídeo acelerado." />

En la demo, gru revisa los dos repos, resume lo que implica la historia y pregunta si
lo hace él o abre el equipo. Le pedimos la **opción 2** (abrir el equipo) y aparecen
**kevin** (la API) y **stuart** (la web), los delegados, que toman el primer «minion»
libre. gru les pasa la historia y espera su trabajo con `hc wait`.

![Tres agentes en paneles](/media/hub-paneles.webp)

El panel **Agentes** tiene dos modos por run:

- **Pestañas** (por defecto): una pestaña por agente, primero gru.
- **Paneles**: una sola pestaña partida en hasta cuatro agentes (2×2, gru arriba a la
  izquierda).

Ocultar un agente (el ojo tachado) lo aparca sin matarlo: sigue vivo y vuelve con
«Sincronizar Terminal». Cerrar su pestaña, en cambio, termina su terminal.

![El equipo ha terminado](/media/hub-terminado.webp)

Cuando los delegados acaban (**done** en el panel), gru revisa lo que entregan y te
resume el resultado por repo; el run vuelve a **En espera** hasta tu siguiente mensaje.

## Los agentes

![Ajustes → Agentes](/media/ajustes-agentes.webp)

bond-orchestrator lanza cinco agentes de código. Cada uno se conecta una vez en
**Ajustes → Agentes** y su credencial llega a cada run por stdin (nunca en la imagen, en
`docker -e` ni en argumentos):

| Agente | Cómo se conecta |
| --- | --- |
| **pi** | **Configurar**: tus proveedores y modelos (también servidores propios compatibles con OpenAI, como el modelo local de esta demo). |
| **claude** (Claude Code) | **Conectar**: `claude setup-token`, un token de un año de tu suscripción, solo para inferencia. |
| **codex** | **Conectar**: tu cuenta de ChatGPT; el login vuelve a tu propio equipo. |
| **copilot** (Copilot CLI) | **Conectar**: código de dispositivo en github.com/login/device. |
| **agy** (Antigravity) | **Conectar**: Google OAuth. |

Un agente sin credencial sale marcado («sin credencial»); si un ticket lo pide, su run
se bloquea con el aviso. En el alta, el bloque **Quién** elige el agente de cada ticket.

## La imagen del runner

![Ajustes → Imagen](/media/ajustes-imagen.webp)

Los runs con contenedor corren en la imagen del runner, que lleva hc, bond y los
agentes. En **Ajustes → Imagen** eliges los grupos de herramientas (esenciales,
búsqueda, shell y SDK opcionales como Python, Go, Rust, Java, .NET o Docker), cada uno
con su tamaño y si ya está en la imagen, y **Reconstruir** aplica la selección.

## La PR

El trabajo de un run vive en su rama `feat/<ticket>`. Para llevarlo a una PR, pídeselo
al agente (por ejemplo, «Abre la PR» en su terminal):

- Con `bond-app pr`, el orquestador entrega por su cuenta: pasa los comandos de
  verificación del ticket, commitea, empuja **solo** la rama del ticket desde un repo
  limpio y abre la PR.
- Dentro del run no hay restricciones de push: el agente también puede empujar y abrir
  la PR él mismo con tu credencial de GitHub, como harías tú.

El ticket del carrito de esta demo acabó en una PR real:
[bond-demo-web#3](https://github.com/bond-labs-hq/bond-demo-web/pull/3). Después,
**Terminado…** en el menú de la tarjeta la pasa a **Terminados**.

## Repite la demo

Los tres repos de demo son públicos y llevan sus issues abiertas:

- [bond-demo-web](https://github.com/bond-labs-hq/bond-demo-web/issues): carrito con el
  total y modo oscuro.
- [bond-demo-api](https://github.com/bond-labs-hq/bond-demo-api/issues): filtro por
  categoría.
- [bond-demo-hub](https://github.com/bond-labs-hq/bond-demo-hub/issues): buscador de
  productos en la API y la web (modo hub).

Haz un fork, crea un ticket desde una de sus issues y lánzalo con el agente que tengas
conectado.

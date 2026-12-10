---
title: Primeros pasos
---

# Primeros pasos

Pasa de una máquina limpia a tener tu primer run ejecutándose en un contenedor aislado y entregando una PR.

## Requisitos

- **Node 22.15 o posterior** (con `npm` / `npx`).
- **Docker** usable sin `sudo`: en Linux añade tu usuario al grupo `docker`; en macOS (Apple Silicon) y Windows `x86_64`, basta tener Docker Desktop en marcha.
- **GitHub CLI (`gh`)** opcional (muy cómodo para reutilizar tu sesión en Ajustes → GitHub).

## Instalación

Un solo comando idempotente prepara todo — puedes relanzarlo cuando quieras reparar o actualizar la instalación:

```sh
npx -y @bond-labs-hq/bond-orchestrator@latest setup
```

`setup` realiza estos pasos por ti:

1. Comprueba Node y que Docker responde sin `sudo`.
2. Instala o actualiza **Bond** (la app de escritorio), **hc** (`herdr-core`) verificando los checksums SHA-256 de sus manifiestos, **bond** (`@bond-labs-hq/bond`) y el propio `bond-orchestrator`.
3. Prepara `~/.bond-app` con su base SQLite y genera el token local (`0600`).
4. Instala el orquestador como servicio de usuario (`systemd --user` en Linux, `launchd` en macOS o tarea programada en Windows).
5. Abre **Bond** en el layout `bond`.

::: tip ¿Tenías la versión anterior (`@jmanuelcorral/*`)?
No desinstales nada a mano: [la guía de migración](/migracion) explica cómo `setup` sustituye los paquetes antiguos y conserva tus tickets y configuración en `~/.bond-app`.
:::

## El asistente de primera configuración

Al abrir **Bond** por primera vez (o cuando falta algo imprescindible), aparece el asistente integrado —el mismo diálogo de Ajustes recorrido en cuatro pasos—:

1. **Agentes**: añade los agentes que uses —**pi**, **Claude Code**, **Codex**, **Copilot** o **Antigravity (`agy`)**— y completa el login de los que lo necesiten. Hace falta al menos un agente elegido y con credencial válida.
2. **GitHub**: pulsa **«Usar mi sesión de gh»** para reutilizar `gh auth token` (si `gh` no tiene sesión, «Iniciar sesión en gh» abre el login web), o pega un PAT con permisos `repo` (y `workflow` si tus runs tocan workflows).
3. **Azure DevOps y Jira** *(opcional, saltable)*: solo necesarios si tus repos viven en Azure Repos o quieres importar historias desde Jira Cloud.
4. **Imagen**: construye la imagen Docker `bond-app-runner:p5` eligiendo los grupos de herramientas que necesites. La primera compilación tarda unos minutos porque descarga agentes y utilidades.

::: info Reabrir el asistente
Si cierras el asistente con `Esc` o quieres repetirlo más tarde, lo tienes en **Ajustes → Avanzado**.
:::

## Tu primer run

![El tablero de Bond](/media/kanban.webp)

1. En **Bond**, el tablero (`bond-board`) muestra cinco columnas: **Listos**, **En curso**, **En espera**, **Terminados** y **Con error** (esta última solo aparece cuando tiene tarjetas).
2. Pulsa **«+ Ticket»** y rellena los tres bloques:
   - **Qué**: escribe la historia a mano, elige una issue de GitHub/Jira o parte de una PR/rama remota abierta.
   - **Dónde**: selecciona el repositorio y la rama base (si el repo tiene `hub.toml`, Bond lo detecta como hub).
   - **Quién**: elige el agente (y modelo si aplica) y, en *Opciones*, si quieres bondificar el repo automáticamente, activar Docker-in-Docker, timeout o tope de presupuesto en USD.
3. El ticket nuevo aparece en **Listos**. Pulsa **«Lanzar…»** en la tarjeta, revisa el resumen (coste máximo, timeout, agente y rama) y confirma con **«Lanzar run»**: el orquestador crea el contenedor, clona el repo, inyecta tus credenciales por `stdin` y arranca al agente.
4. Pulsa la tarjeta para abrir la consola en vivo de ese run. Puedes ver a `gru` trabajar, abrir los paneles de sus delegados (`t2`, `t3`…) o escribirle directamente.
5. Para entregar, pídeselo al agente: ejecuta `bond-app pr` dentro del run y el orquestador pasa los comandos de verificación, commitea, empuja la rama `feat/<ticket>` y abre la PR. Cuando des el trabajo por cerrado, **«Terminado…»** en el menú «⋯» de la tarjeta la pasa a **Terminados** (el contenedor sigue vivo para consultar las terminales).

::: warning Si el run se queda en espera
La propia tarjeta explica el motivo exacto (por ejemplo, una pregunta del agente, un fallo tras agotar reintentos de verificación o una credencial caducada). Con **«Desbloquear…»** puedes enviar un mensaje al agente y relanzarlo.
:::

<Clip name="alta-ticket" caption="El alta de un ticket desde una issue de GitHub." />

El [recorrido visual](/recorrido) sigue estos pasos con capturas y vídeos, también en un
hub con un agente por repo.

## Actualizar

```sh
bond-orchestrator update
```

Actualiza `@bond-labs-hq/bond-orchestrator` y `@bond-labs-hq/bond` vía npm, reinicia el servicio de usuario si cambió y te avisa si la receta de la imagen runner quedó desactualizada (en ese caso, pulsa **«Reconstruir»** en **Ajustes → Imagen**).

## Siguientes pasos

- [El orquestador](/orquestador) — Tablero, estados del run, catálogo de herramientas de la imagen y modelo de seguridad.
- [Las piezas](/piezas) — Cómo encajan `bond`, `hc` y `Bond`.
- [Puesto de trabajo y equipos](/puesto-y-equipos) — Trabajo diario en terminal, `bond team` y modo bucle (`bond-app loop`).
- [Hubs, catálogos y decisiones](/hubs-y-decisiones) — Trabajo multi-repo, catálogos compartidos y memoria de decisiones.

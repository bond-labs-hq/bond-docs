---
title: Hubs, catálogos y decisiones
---

# Hubs multi-repo, catálogos y memoria de decisiones

Más allá de un repositorio aislado, `bond` y `bond-orchestrator` incorporan tres piezas diseñadas para equipos reales: **hubs** (coordinación multi-repositorio), **catálogos** (skills, comandos y MCP compartidos) y **memoria de decisiones** (registro auditable en git).

## Hubs multi-repositorio (`hub.toml`)

Cuando una funcionalidad toca a la vez frontend, backend y librerías compartidas, no hace falta fusionarlos en un monorepo artificial. Un **hub** es un repositorio git de operaciones que agrupa esos repos manteniendo su historial y remotos intactos.

```text
mi-hub/
├── hub.toml              # Sesión declarada (nombre, base, repos, modo de enlace)
├── AGENTS.md             # Instrucciones con bloque generado <!-- bond:hub -->
├── .bond/
│   ├── bond.toml         # Agentes y skills del hub
│   └── hub.local.toml    # Rutas locales de symlinks (en .gitignore)
├── repos/
│   ├── frontend/         # Submódulo git o symlink a un clon local
│   └── backend/          # Submódulo git o symlink a un clon local
└── docs/
    ├── plans/            # Planes transversales por fases
    └── decisions/        # Memoria de decisiones del hub (opcional)
```

### Modos de enlace en `hub.toml`

- **`submodule`**: ideal para compartir el hub con todo el equipo vía remoto; `bond-orchestrator` puede clonar y analizar estos hubs directamente en runs aislados.
- **`symlink`**: ideal en tu máquina local para enlazar clones que ya tienes en disco sin tocar su estructura (en Windows crea *junctions* automáticamente si no hay permiso de symlink). Las rutas personales van en `.bond/hub.local.toml`.

### Flujo con `bond hub`

| Comando | Qué hace |
| --- | --- |
| `bond hub` | Muestra la tabla de la sesión: repos, modo de enlace, rama actual, cambios locales y commits `↑`/`↓` frente al remoto (sin tocar la red). |
| `bond hub init [dir]` | Inicializa un hub nuevo o prepara un repo existente e importa repositorios. |
| `bond hub add <url\|ruta>` | Añade un repo como submódulo o enlace local (`--description` añade su descripción en `hub.toml`). |
| `bond hub sync` | Deja el disco acorde a `hub.toml` y actualiza el registro global `~/.bond/hubs.toml`. |
| `bond hub pull` | Avanza la rama base del hub y de cada repo en *fast-forward* sin tocar tu directorio de trabajo si no está en uso. |
| `bond hub bump` | Actualiza los punteros de los submódulos a su base y lo commitea en el hub (sin push). |
| `bond hub exec -- <cmd>` | Ejecuta un comando en el hub y en cada repo en orden (continúa ante fallos y devuelve el peor código de salida). |
| `bond hub check [--fix]` | Audita el estado de la sesión (`ok`, `warn`, `fail`) y con `--fix` corrige lo automatizable. |

### Rama vertical y runs en hub

En un hub, `bond team feat/login` trabaja **en vertical**:

1. Crea la rama `feat/login` en el hub (sin worktree ni agente en el hub) y abre **un worktree y un agente por cada repo** de la sesión (o los listados en `--repos front,back`), todos en la misma rama `feat/login`.
2. Solo permite **una rama vertical abierta a la vez** para evitar conflictos cruzados.
3. En **bond-orchestrator**, al elegir un repo con `hub.toml` en «Nuevo ticket», el run monta el hub en `/workspace/hub`, ejecuta una fase previa de análisis (`analyzing`) y, si detecta repos ilegibles o ramas ausentes (`hub_incomplete`), pasa a **En espera** (`blocked`) con diagnóstico y botón **«Aprobar arreglos»**. Con el hub íntegro arranca gru, el agente del hub, que abre el equipo con `bond team` solo si se lo pides.

## Catálogos propios (`bond catalog`)

Si tu equipo comparte convenciones (skills de revisión, comandos propios o servidores MCP internos), puede mantenerlas en un repositorio de catálogo con versión fijada por commit.

```text
skills-equipo/
├── catalog.toml               # Nombre del catálogo y metadatos por skill (summary, default)
├── skills/<nombre>/SKILL.md   # Frontmatter YAML estricto: name (igual a carpeta) y description
├── commands/<nombre>.md       # Frontmatter description; admite $ARGUMENTS, $1…
└── mcps/<nombre>.json         # command/args/env o url/headers; secretos siempre como ${VAR}
```

### Comandos principales

```sh
# En el repositorio del catálogo
bond catalog create --name equipo
bond catalog check                  # válido para CI: falla si falta description o hay secretos literales

# En cualquier proyecto que lo consuma
bond catalog add https://github.com/acme/skills-equipo --ref v1
bond catalog list
bond catalog update equipo
bond catalog remove equipo
bond catalog clean                  # limpia ~/.bond/catalogs salvo los commits en uso
```

- **Commit fijado en `.bond/lock.json`**: `bond sync` (y `bond sync --check` en CI) siempre lee el commit exacto del lockfile; solo `add` o `update` lo mueven, mostrando previamente los servidores MCP nuevos o modificados para confirmación.
- **Resolución de colisiones**: si el catálogo del equipo define una skill con el mismo nombre que una de `bond`, gana la del equipo (puedes pedir la original con `"bond:<nombre>"`). Si dos catálogos propios chocan, `bond sync` pide desambiguar con `"catalogo:nombre"`.

## Memoria de decisiones (`bond decisions`)

Cada repo puede activar una memoria de decisiones versionada en git añadiendo `[decisions]` en `.bond/bond.toml` (por defecto `dir = "docs/decisions"`).

- **Un fichero por decisión (`YYYY-MM-DD-slug.md`)**: no existe un índice central compartido (`README.md` solo documenta el formato), por lo que dos ramas paralelas nunca generan conflictos al registrar decisiones.
- **Nunca se escriben a mano**: `bond decisions add` (o la herramienta `record_decision` en `pi`) calcula el id, deduce la autoría (`agent:<kind>/<nombre>` dentro de Herdr/`hc`, o `user` fuera), enlaza rama y `HEAD`, y escribe el Markdown con secciones *Context*, *Decision*, *Rejected alternatives* y *Consequences*.
- **Estados y aprobación**: las decisiones de agentes nacen como `proposed` salvo que el usuario ya las aprobara explícitamente (`--confirmed-by "..."`). Solo el usuario acepta (`accept`), rechaza (`reject`) o sustituye (`supersede`); en modo bucle el líder puede respaldarlas con `bond decisions endorse`.

```sh
bond decisions                              # lista decisiones (filtros --status, --agent, --json)
bond decisions add --title "..." --context "..." --decision "..." --alternatives "..."
bond decisions accept <id> --confirmed-by "aprobado en revisión"
bond decisions runs                         # encargos guardados en docs/decisions/runs/
bond decisions check                        # audita frontmatter, duplicados, trailers y auto-aceptaciones
```

Cuando un repositorio usa `[decisions]`, los commits que aplican una decisión llevan los trailers de git:

```text
Agent: pi/gru
Decision: 2026-12-07-mi-decision
```

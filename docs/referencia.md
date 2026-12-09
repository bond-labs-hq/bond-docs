---
title: Referencia CLI y configuración
---

# Referencia CLI y configuración

Referencia completa de los comandos de **`bond-orchestrator`** (`0.7.2`) y **`bond`** (`1.18.0`), dónde viven sus ficheros y qué variables de entorno reconocen.

## CLI `bond-orchestrator`

| Comando | Opciones principales | Qué hace |
| --- | --- | --- |
| `bond-orchestrator setup` | `--yes`, `--no-service`, `--dry-run`, `--port`, `--host`, `--data-dir`, `--home`, `--image` | Instalador idempotente: comprueba Node y Docker, instala Bond, `hc` y `bond`, prepara `~/.bond-app`, instala el servicio de usuario y abre Bond. |
| `bond-orchestrator update` | `--dry-run`, `--port`, `--host`, `--data-dir`, `--home`, `--image` | Actualiza `bond-orchestrator` y `bond` vía npm, reinicia el servicio y avisa si la receta de la imagen runner quedó desfasada. |
| `bond-orchestrator start` | `--port`, `--host`, `--data-dir`, `--as-service` | Arranca el orquestador en primer plano (solo interfaces loopback; por defecto `127.0.0.1:6969`). |
| `bond-orchestrator open` | `--home`, `--timeout <ms>` | Abre Bond en el layout `bond` si la ventana no está abierta. |
| `bond-orchestrator status` | `--port`, `--host`, `--data-dir`, `--home`, `--json` | Consulta el estado del orquestador y de la ventana de Bond (exit `0` si corre o con `--json`, `1` si está parado). |
| `bond-orchestrator doctor` | `--port`, `--host`, `--data-dir`, `--home`, `--image`, `--json` | Diagnostica Node, Docker, Bond, `hc`, `bond`, `gh` opcional, token, servicio e imagen con el arreglo exacto por plataforma. |
| `bond-orchestrator service <acción>` | `status\|install\|start\|stop\|restart\|uninstall`, `--image`, `--name`, `--json` | Gestiona el servicio de usuario (`systemd --user`, `launchd` o tarea de Windows). |
| `bond-orchestrator clean` | `-n`/`--dry-run`, `--images`, `--all-instances`, `--json` | Elimina contenedores, volúmenes, redes y capturas huérfanos de runs cerrados. |
| `bond-orchestrator uninstall` | `--purge`, `--yes`, `--dry-run`, `--data-dir`, `--home` | Quita el servicio y restos heredados de `herdr-app`. Conserva `~/.bond-app` salvo que pases `--purge`. |
| `bond-orchestrator diagnose` | `--out <zip>`, `--issue`, `--yes`, `--data-dir`, `--home` | Empaqueta logs, `doctor`, versiones y últimos runs sin secretos (con `--issue` abre incidencia en GitHub). |

## CLI `bond` (`1.18.0`)

### Máquina y modelos

| Comando | Qué hace |
| --- | --- |
| `bond setup` | Configura idioma (`--lang es\|en`), Herdr (`--herdr-config`), endpoints de modelos (Ollama, LM Studio, OpenAI/compatibles), agentes, sugerencias de `pi` (`--no-suggestions`) e instrucciones globales `~/.bond/AGENTS.md`. |
| `bond doctor` | Audita Node, Herdr, `pi`, `agy`, plugins, filtros git, `rg`/`fd`/`ast-grep`/`jq`, MCPs (`--quick` los salta), modelos, sugerencias, catálogos, hub y decisiones. |
| `bond models <subcmd>` | `init`, `list`, `probe`, `sync` (`--agent`, `--dry-run`, `--check`) y `path` sobre el registro global en `~/.bond/config.toml`. |
| `bond run <agente>` | Lanza un agente inyectando su entorno de modelos desde el registro (p. ej. `bond run copilot` con BYOK). |
| `bond key <endpoint>` | Imprime la clave almacenada en `~/.bond/keys/<endpoint>` (permisos `0600`) para uso de agentes. |
| `bond update` | Actualiza `bond` a la última release (`--skip vX.Y.Z` disponible). |
| `bond migrate` | Migra configuraciones heredadas de versiones 0.7 / pre-1.11. |

### Repositorio, hubs, catálogos y decisiones

| Comando | Qué hace |
| --- | --- |
| `bond init` | Prepara `.bond/bond.toml`, `AGENTS.md` y la config nativa de cada agente (`--agents`, `--default`, `--mcp`, `--skills`, `--commands`, `--yes`, `--list`, `--dry-run`). |
| `bond sync` | Regenera la config de los agentes desde `.bond/bond.toml` (`--dry-run`, `--check` para CI, `--force` crea `.bak`). |
| `bond hub [subcmd]` | Gestiona sesiones multi-repo en `hub.toml`: `init`, `add`, `sync`, `pull`, `bump`, `exec -- <cmd>`, `check [--fix]`. |
| `bond catalog <subcmd>` | Crea y consume catálogos compartidos: `create`, `check`, `add`, `list`, `update`, `remove`, `clean`. |
| `bond decisions [subcmd]` | Memoria de decisiones: lista por defecto, `add`, `accept`, `endorse`, `reject`, `supersede`, `show`, `runs`, `check`, `migrate`. |

### Puesto diario y equipos

| Comando | Qué hace |
| --- | --- |
| `bond` | Sin subcomando, ejecuta `bond app` si `default_command = "app"`, o `bond tui` si es `"tui"` / `"dev"`. |
| `bond app` | Abre **Bond** y ejecuta `bond-orchestrator` en primer plano (`--port`, `--host`, `--data-dir`, `--home`). |
| `bond tui` / `bond dev` | Abre el puesto en Herdr (`--agent`, `--worktree`, `--base`, `--shell`, `--direction`, `--ratio`, `--label`, `--no-agent`, `--no-attach`, `--no-focus`). |
| `bond team` | Orquesta ramas paralelas o verticales en hub: `<rama[:agente]>...`, `status`, `prompt`, `collect`, `clean`. |
| `bond status` | Lista los agentes vivos en Herdr (`--json`). |
| `bond sessions` | Lista sesiones recientes de `pi` con el comando para retomarlas (`--here`, `--live`, `-n`, `--json`). |
| `bond budget` | Consulta el margen de ventana de contexto/presupuesto de los últimos 7 días. |
| `bond summary` | Genera un resumen determinista de la última sesión de `pi`, `claude`, `codex` o `agy` (`-n N`). |
| `bond handoff` | Propone candidatos y comando exacto para traspasar la sesión sin ejecutarlo automáticamente (`--from`, `--tail N`). |
| `bond logo` | Muestra el logotipo en terminal. |

## Dónde vive cada fichero

### En el anfitrión (orquestador y Bond)

| Ruta | Contenido |
| --- | --- |
| `~/.bond-app/bond-app.sqlite` | Base de datos SQLite del tablero, tickets, runs y credenciales (permisos `0600`). |
| `~/.bond-app/token` | Token local de 256 bits (`0600`) para autenticar a Bond contra `127.0.0.1:6969`. |
| `~/.bond-app/orchestrator.log` | Logs del servicio en macOS (en Linux los gestiona `journald` vía `systemd --user`). |
| `~/.config/bond-app/` | Directorio de configuración y estado de **Bond** (la app de escritorio). |

### En el anfitrión (`bond` global y por proyecto)

| Ruta | Contenido |
| --- | --- |
| `~/.bond/config.toml` | Agentes, agente por defecto, `default_command`, idioma, iconos y proveedores/modelos. |
| `~/.bond/keys/<endpoint>` | Claves de endpoints de modelos (`0600`). |
| `~/.bond/AGENTS.md` | Tus instrucciones personales globales sincronizadas en cada agente. |
| `~/.bond/hubs.toml` | Registro global de hubs y repos enlazados. |
| `~/.bond/catalogs/` | Caché local de catálogos remotos fijados por commit. |
| `~/.bond/events/` | Eventos diarios de presupuesto (`YYYY-MM-DD.jsonl`, purgados a los 7 días). |
| `<repo>/.bond/bond.toml` | Declaración de agentes, MCP, skills, comandos, catálogos y `[decisions]` del repo. |
| `<repo>/.bond/lock.json` | Commit exacto fijado para cada catálogo externo por git. |
| `<repo>/.bond/manifest.json` | Inventario de ficheros generados por `bond sync`. |

## Variables de entorno relevantes

| Variable | Quién la lee | Para qué sirve |
| --- | --- | --- |
| `BOND_APP_PORT` / `BOND_APP_HOST` | `bond-orchestrator` | Cambia puerto (defecto `6969`) o interfaz loopback (`127.0.0.1`). |
| `BOND_APP_DATA_DIR` | `bond-orchestrator` | Cambia el directorio de datos (defecto `~/.bond-app`). |
| `BOND_APP_DB_PATH` | `bond-orchestrator` | Ruta explícita del fichero SQLite (o `:memory:` en pruebas). |
| `RUNNER_IMAGE` | `bond-orchestrator` | Nombre de imagen runner (defecto `bond-app-runner:p5`). |
| `BOND_APP_CPUS` / `BOND_APP_MEMORY` / `BOND_APP_PIDS_LIMIT` | `bond-orchestrator` | Límites de recursos por contenedor (`2`, `2g`, `200` por defecto). |
| `BOND_APP_AGENT_COMMAND` | `bond-orchestrator` | Array JSON para sustituir el comando del agente (p. ej. `'["bash"]'` en pruebas). |
| `BOND_APP_AUTO_RELAUNCH` | `bond-orchestrator` | Pon `0` para desactivar el relanzamiento automático tras contexto lleno en `pi`. |
| `BOND_APP_UPDATE_CHECK` | `bond-orchestrator` | Pon `0` para desactivar la comprobación diaria de versiones en npm. |
| `BOND_APP` | `bond` dentro del run | `1` indica que corre dentro de un run del orquestador (activa motor `hc`). |
| `BOND_HOME` | `bond` CLI | Cambia el directorio global (defecto `~/.bond`). |
| `BOND_TEAM_ENGINE` | `bond team` | Fuerza `hc` o `herdr`. |
| `BOND_TEAM_NO_TABLE` | `bond team` | `1` evita abrir la tabla en vivo al crear equipo. |
| `BOND_ICONS` | `bond` CLI | Fuerza el estilo de iconos (`nerd`, `unicode`, `emoji`). |
| `BOND_DECISION_AGENT` | `bond decisions` | Sobrescribe manualmente la autoría al registrar decisiones. |

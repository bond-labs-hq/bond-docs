# El orquestador

bond-orchestrator es el producto: un servicio local que convierte tickets en runs
de agente. Esta página lo describe en detalle; la instalación vive en
[Primeros pasos](/getting-started).

## La idea

Escribes un ticket —a mano, desde una issue de GitHub o de Jira, o partiendo de una PR
o una rama— y lo lanzas al tablero. El orquestador:

1. Crea un **contenedor Docker** aislado por run (imagen del runner, usuario `runner`,
   sin volúmenes del host y sin puertos publicados).
2. Clona el repo del ticket (o monta el **hub** completo: `hub.toml`, un worktree y un
   agente por repo) y arranca al agente con la historia del ticket.
3. Registra el contenedor como máquina de **hc** (herdr-core), así que ves y controlas
   la sesión del agente desde Bond sin SSH ni red entrante.
4. Cuando el trabajo está, **entrega**: verifica, commitea, empuja la rama `feat/<ticket>`
   y abre la PR. El token nunca llega al contenedor.

Es una máquina de un solo usuario: la API escucha solo en loopback y la credencial vive
en `~/.bond-app/token` (0600).

## El tablero

`bond-board` organiza las tarjetas en cinco columnas. Cada estado interno del run se
mapea así:

| Columna | Estados del run | Qué pasa |
| --- | --- | --- |
| **Ready** | ready, queued, analyzing | Ticket creado, encolado o analizando el hub. |
| **Running** | running, verifying | El agente trabaja o se verifican los comandos de verificación. |
| **Waiting** | waiting, blocked | Espera una respuesta tuya (o el run está bloqueado). |
| **Finished** | finished, pr_ready | Trabajo terminado: puedes mirar la consola, pedir la entrega o borrar la tarjeta. |
| **Error** | failed | Fallo irrecuperable: contenedor, timeout, presupuesto o push/PR. |

### Nuevo ticket: qué · dónde · quién

El diálogo «Nuevo ticket» tiene tres bloques:

- **Qué**: el origen de la historia — a mano, una issue de GitHub o una de Jira (con
  «Asignadas a mí» o búsqueda libre). La issue rellena título e historia, que siguen
  siendo editables.
- **Dónde**: el repo, aparte del origen. La lista junta favoritos, repos recientes,
  los de tu organización de Azure DevOps y la búsqueda de GitHub. Si el repo trae
  `hub.toml` en la raíz, el alta lo detecta como **hub** y el ticket lleva un agente
  por repo de la sesión.
- **Quién**: el agente y el modelo. En «Opciones»: bondificar (`bond init` automático
  si el repo no está bondificado), Docker en el run (por defecto, para devcontainers),
  timeout, tope USD y **memoria del contenedor** (GiB enteros, 2–64; vacío = la del
  orquestador). La memoria se cambia después desde el menú «⋯» de la tarjeta, y con
  un run vivo se aplica en caliente sin reiniciar.

También puedes crear un ticket desde una **PR abierta o una rama remota** (GitHub o
Azure Repos): el ticket trabaja sobre esa rama y entrega contra su destino.

### Runs en hub

Si el ticket es de un hub (o de una lista de 2+ repos), el run monta el hub en
`/workspace/hub`, **analiza** la sesión (repos ilegibles, ramas que no existen, agentes
que faltan…) y, si algo falta, queda **Blocked** con el diagnóstico y un botón
«Aprobar arreglos» para lo que tiene arreglo automático. Con el hub completo lanza
`bond team`: un worktree y un agente por repo.

### Entrega y borrado

- **Entregar…** (o `bond-app pr` dentro del run): verifica los comandos del ticket,
  commitea lo que dejó el agente, empuja **solo** la rama del ticket al repo del ticket
  y abre la PR con la API de GitHub. Si la verificación falla, el run vuelve a Running
  con el error para que el agente reintente.
- **Borrar…**: detiene y elimina el contenedor, la red, la máquina de hc y los
  worktrees. Si la rama remota todavía no está integrada en la base, avisa y pide
  confirmación.

## Agentes

En Ajustes → Agentes eliges entre **pi**, **Claude Code**, **Codex**, **Copilot** y
**Antigravity (agy)**. Cada uno con su login desde el propio diálogo:

- **pi**: configuración de modelos con «Cargar del provider».
- **claude**: `claude setup-token` — un token de un año de tu suscripción, solo para
  inferencia. Sin sesión, el run queda Blocked avisando.
- **codex**: tu cuenta de ChatGPT; el login devuelve solo en tu propio equipo
  (`127.0.0.1:1455`), sin publicar puertos.
- **copilot**: `copilot login --device-code` (código en github.com/login/device).
- **agy**: Google OAuth; si el token caduca en plena ejecución, el run pasa a Blocked
  con el aviso.

Las credenciales se guardan en el orquestador (base SQLite, 0600) y **llegan a cada run
por stdin**: nunca viajan en `docker -e`, en argumentos ni horneadas en la imagen.
Dentro del run, los agentes pueden delegar: `bond team` y las skills de delegación
arrancan minions como terminales adicionales de la máquina hc del run (hc gestiona las
terminales; el orquestador solo las ve vía `hc ls`).

### GitHub

En Ajustes → GitHub, «Usar mi sesión de gh» reutiliza `gh auth token` (si gh no está
logado, se abre `gh auth login --web`), o pega un PAT con `repo` (y `workflow` si los
runs tocan workflows). Lanzar un run nunca pide token: usa el que guardaste, que entra
al contenedor por stdin.

## La imagen del runner

Los runs se ejecutan en la imagen `bond-app-runner:p5`, que trae hc, herdr, bond, los
agentes conectados y un catálogo de herramientas:

- **Por defecto**: esenciales (ripgrep, fd, jq, make, build-essential…), búsqueda
  (ast-grep, shellcheck) y shell (zsh, fzf, bat, delta, starship).
- **Opcionales**: python (uv), go, rust, java, dotnet, js (pnpm, yarn, bun), db,
  cloud y docker (Docker-in-Docker para devcontainers).

En Ajustes → Imagen marcas grupos con su tamaño aproximado y «Reconstruir» aplica la
selección; mientras construye, una barra enseña el paso en curso. Si la receta cambió
(nueva versión del orquestador), la imagen aparece como desfasada hasta reconstruirla.

## Servicios y arranque

`setup` instala el orquestador como **servicio de usuario**: `systemd --user` en Linux
(`~/.config/systemd/user/bond-orchestrator.service`), `launchd` en macOS (logs en
`~/.bond-app/orchestrator.log`) o una tarea programada al iniciar sesión en Windows.
Bond es el frontend: al pulsar una tarjeta de run vivo, Bond abre el espacio de esa
máquina hc con el orquestador como primera pestaña.

## Referencia de comandos

| Comando | Qué hace |
| --- | --- |
| `bond-orchestrator setup` | Instalador idempotente: requisitos, Bond, hc, bond, orquestador, token, servicio y primera apertura de Bond. `--yes`, `--no-service`, `--dry-run`. |
| `bond-orchestrator update` | Actualiza orquestador y bond, reinicia el servicio y avisa si la imagen quedó desactualizada. |
| `bond-orchestrator start` | Arranca el orquestador en primer plano (127.0.0.1:6969 por defecto). |
| `bond-orchestrator open` | Abre Bond si no está abierta. |
| `bond-orchestrator status` | Estado del orquestador y de la ventana de Bond (`--json`). |
| `bond-orchestrator doctor` | Diagnostica requisitos sin modificar nada (`--json`). |
| `bond-orchestrator service <acción>` | `status`, `install`, `start`, `stop`, `restart`, `uninstall` del servicio de usuario. |
| `bond-orchestrator clean` | Borra contenedores, volúmenes, redes y capturas huérfanos. |
| `bond-orchestrator uninstall` | Quita el servicio y lo que las versiones anteriores dejaron; `--purge` borra además `~/.bond-app`. |
| `bond-orchestrator diagnose` | Empaqueta logs y estado sin secretos (`--issue` abre una incidencia). |

El directorio de datos por defecto es `~/.bond-app` (`BOND_APP_DATA_DIR` para cambiarlo).

## Seguridad

- La API solo escucha en **loopback**; la credencial por instalación vive en
  `~/.bond-app/token` (0600) y se pasa por el portapapeles o el stdin que cada
  herramienta necesita.
- Las credenciales de GitHub y de los agentes entran a los contenedores **por stdin**,
  nunca en el entorno, los argumentos ni la imagen.
- El push de la entrega lo hace el orquestador desde un repo limpio del host, con el
  token en la mano; el agente nunca lo ve.
- Supone un host de **un solo usuario**: si el orquestador pasara a un host
  multiusuario, el modelo de token y loopback habría de revisarse.
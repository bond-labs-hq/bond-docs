---
title: El orquestador
---

# El orquestador

`bond-orchestrator` es el servicio local que convierte tickets en runs aislados. Corre en tu máquina sin servidor externo: su API HTTP escucha solo en `127.0.0.1:6969` y la credencial de acceso vive en `~/.bond-app/token` (permisos `0600`).

## Del ticket a la PR

1. **Aislamiento por contenedor**: cada run crea un contenedor Docker nuevo desde `bond-app-runner:p5` bajo el usuario `runner`, sin volúmenes compartidos del host y sin puertos publicados.
2. **Clonado e inicialización**: clona el repo del ticket (o monta el hub completo en `/workspace/hub`). Si el ticket lleva activado *bondificar* y el repo no tiene `.bond/bond.toml`, ejecuta `bond init --yes` automáticamente.
3. **Sesión en `hc`**: el contenedor se registra como máquina de `hc` (`bond-<run>`) mediante `docker exec`, así que **Bond** muestra las terminales del run en tiempo real sin SSH.
4. **Entrega limpia**: con `bond-app pr`, el orquestador verifica los comandos configurados, commitea el trabajo, empuja **únicamente** la rama del ticket desde un repo limpio (sin hooks ni configuración del agente) y abre la PR con la API del proveedor desde el host.

::: tip Míralo en marcha
El [recorrido visual](/recorrido) enseña todo esto con capturas y vídeos de runs reales:
el alta, un run, un hub con un agente por repo y los agentes.
:::

## El tablero (`bond-board`)

Un ticket con requisitos pendientes espera a que se acepten las entregas correspondientes. Al aceptar una entrega, los tickets que ya cumplen sus requisitos pasan a **Listos**. Tú decides cuándo lanzarlos. Abre el **Mapa** para ver las dependencias entre repositorios. El buscador del tablero cubre todas las páginas.

![El tablero de tickets en Bond 1.5](/media/bond-15-board.png)

| Columna | Estados (`RunState`) | Significado en el flujo |
| --- | --- | --- |
| **Listos** | `ready`, `queued`, `analyzing` | Ticket creado, en cola de arranque o analizando la sesión de un hub. |
| **En curso** | `running`, `verifying` | El agente (o equipo) está trabajando, o se están ejecutando los comandos de verificación. |
| **En espera** | `waiting`, `blocked` | El agente espera respuesta (`waiting`) o requiere intervención (`blocked`: hub incompleto, credencial caducada, fallos de verificación). |
| **Terminados** | `finished`, `pr_ready` | Trabajo dado por terminado (con **«Terminado…»** en el menú «⋯») o PR abierta. Puedes revisar la consola o borrar la tarjeta. |
| **Con error** | `failed` | Fallo irrecuperable: contenedor caído, timeout, presupuesto agotado o error en push/PR. La columna solo aparece cuando tiene tarjetas. |

### Alta de ticket: Qué · Dónde · Quién

- **Qué (origen de la historia)**: redactada a mano, importada de una **issue de GitHub** o de **Jira Cloud** (con filtro *«Asignadas a mí»* o búsqueda libre; la descripción en Atlassian Document Format se convierte automáticamente a texto plano).
- **Dónde (repositorio o hub)**: lista unificada de favoritos (`★`), repos recientes (`↺`), proyectos de Azure DevOps configurados y búsqueda en GitHub. Si la raíz contiene `hub.toml`, el alta detecta automáticamente el modo **hub** (puedes forzar «Tratarlo como repo normal» si lo prefieres).
- **Quién (agente y opciones)**: agente principal y modelo; bajo *Opciones*: bondificar (`bond init` automático), **Docker en el run** (activado por defecto para devcontainers), timeout en minutos, tope de presupuesto en USD, **memoria del contenedor** (GiB enteros, 2–64; vacío = la del orquestador) y motor del equipo. La memoria se cambia después desde el menú «⋯» de la tarjeta y, con un run vivo, se aplica en caliente sin reiniciar.

::: tip Tickets desde PR abierta o rama remota
También puedes pegar la URL de una PR abierta o una rama remota (GitHub o Azure Repos). El orquestador resuelve la rama origen (`head`) y destino (`base`), trabaja directamente sobre esa rama y entrega haciendo push fast-forward y enlazando la PR existente (no admite PRs de forks ni PRs ya cerradas).
:::

<Clip name="alta-ticket" caption="De una issue de GitHub a un ticket en Listos." />

### Runs en hub

Cuando el ticket apunta a un hub (o a una lista de 2 o más repositorios), el run monta el hub en `/workspace/hub` y ejecuta primero una fase de análisis (`analyzing`):

- Comprueba que los repos son legibles, las ramas base existen y los agentes declarados están listos.
- Si algo falta, el run pasa a **En espera** (`blocked`, `hub_incomplete`) con el diagnóstico detallado y un botón **«Aprobar arreglos»** para aplicar las correcciones automáticas.
- Con el hub íntegro, arranca una sola sesión: **gru**, el agente del hub, con la historia y la lista de repos. Abrir un agente por repo gasta tokens, así que gru lanza `bond team` (una rama vertical compartida, un worktree y un agente por repositorio) solo si se lo pides. Con el motor de equipo `herdr` en *Opciones* el equipo se abre directamente.

<Clip name="hub-equipo" caption="gru abre el equipo cuando se lo pides: kevin y stuart, uno por repo, en paneles. Vídeo acelerado." />

El [recorrido visual](/recorrido#modo-hub-un-agente-por-repo) sigue un hub de punta a
punta: detección en el alta, análisis, equipo y modos pestañas y paneles.

### Entrega y borrado de tarjetas

- **Entrega** (`bond-app pr` desde la terminal del run; pídeselo al agente):
  1. Ejecuta los comandos de verificación (`verify_commands`) como `runner`. Si alguno falla por debajo del límite consecutivo (3 por defecto), el run vuelve a **En curso** con la salida del fallo para que el agente se corrija; al alcanzar el límite pasa a **En espera** (`verification_failed`).
  2. Commitea los cambios pendientes en `feat/<ticket>`.
  3. Empuja la rama desde un repo limpio (sin hooks ni configuración del agente, sin force) y abre la PR en GitHub o Azure Repos desde el host.
- **Terminado…** (menú «⋯»): pasa la tarjeta a **Terminados**; el contenedor y la sesión siguen vivos para consultar terminales o abrir shells.
- **Borrar…**: detiene y destruye contenedor, red, máquina `hc` y worktrees. En **Terminados**, comprueba si la rama remota ya fue mergeada en la base y avisa antes de borrarla si todavía tiene trabajo sin integrar.

## Comandos dentro del run (`bond-app`)

Dentro del contenedor no existe interfaz gráfica; en su lugar los agentes disponen del comando `bond-app`, conectado al orquestador por un canal seguro (`docker exec` + FIFO `/var/run/bond-app/pr.fifo` con token por run de 256 bits):

| Comando dentro del run | Para qué sirve |
| --- | --- |
| `bond-app pr` | Solicita al orquestador verificar, commitear, hacer push y abrir la PR del run actual. |
| `bond-app ask "<pregunta>"` | Envía una pregunta de un agente delegado al orquestador del run (`gru`). |
| `bond-app answer <n> "<texto>"` | Respuesta de `gru` a la pregunta `#n` de un miembro del equipo. |
| `bond-app loop submit <sha> "<pruebas>"` | Desarrollo envía un commit a revisión. |
| `bond-app loop review approve <sha> "<pruebas>"` | Revisión aprueba el commit exacto. Usa `changes` para pedir correcciones. |
| `bond-app loop next --progress yes\|no "<resumen>"` | **Solo en modo libre.** Cierra una ronda de revisión en modo bucle. |
| `bond-app loop needs-human "<motivo>"` | Pausa el bucle y pasa el run a **En espera** pidiendo intervención humana (p. ej. login/SSO o decisión). |
| `bond-app loop finish --result pass\|fail --report <ruta>` | **Solo en modo libre.** Finaliza el bucle con resultado de aceptación o fallo. |

## Agentes, credenciales y navegador

En **Ajustes → Agentes** conectas únicamente los que uses:

![Ajustes → Agentes: pi, claude, codex, copilot y agy](/media/ajustes-agentes.webp)

- **pi**: selección visual de proveedores y modelos con **«Cargar del provider»** (el orquestador actúa de proxy sin guardar tu clave en el navegador) y configuración opcional de modelo para sugerencias (`supi`).
- **Claude Code (`claude`)**: usa `claude setup-token` (token de suscripción de 1 año solo para inferencia, sin rotación destructiva entre runs paralelos).
- **Codex (`codex`)**: cuenta de ChatGPT (Plus/Pro/personal); la redirección OAuth vuelve únicamente a `127.0.0.1:1455` en tu equipo sin publicar puertos del contenedor.
- **Copilot (`copilot`)**: login mediante device code (`github.com/login/device`).
- **Antigravity (`agy`)**: Google OAuth (flujo OOB); si el token caduca durante un run, el supervisor lo detecta y pausa el run en **En espera** (`blocked`) avisándote para renovarlo. Al acabar un run con éxito, sincroniza rotaciones de refresh token.

### Integraciones: GitHub, Azure Repos y Jira

- **GitHub**: «Usar mi sesión de gh» lee `gh auth token` o abre `gh auth login --web`.
- **Azure DevOps**: organización + PAT para clonar, empujar ramas y abrir PRs en Azure Repos. Con «Disponible para los agentes del run» activado, los agentes reciben `AZURE_DEVOPS_ORG_URL`, `AZURE_DEVOPS_PAT` y `AZURE_DEVOPS_EXT_PAT`.
- **Jira Cloud**: URL del sitio, email y API token validados contra `/rest/api/3/myself` (exponiendo `JIRA_URL`, `JIRA_USERNAME` y `JIRA_API_TOKEN` solo si activas la opción para agentes).

### Navegador compartido del host

Cuando un ticket habilita el navegador, el orquestador mantiene un relay hacia el navegador del anfitrión sin abrir puertos: cada agente abre su propia pestaña, las capturas aparecen en `~/capturas` y las descargas en `~/descargas` (ambas de solo lectura). Si una web exige login/MFA/CAPTCHA, el agente deja la pestaña abierta y pide a la persona que inicie sesión en su ventana.

## La imagen del runner (`bond-app-runner:p5`)

La imagen contiene `hc`, `herdr`, `bond`, los agentes seleccionados y grupos de herramientas configurables desde **Ajustes → Imagen** (más paquetes Debian extra en `--apt-extra`, hasta 30):

![Ajustes → Imagen](/media/ajustes-imagen.webp)

| Grupo | Qué incluye | Por defecto | Tamaño aprox. |
| --- | --- | --- | --- |
| `esenciales` | `ripgrep`, `fd`, `jq`, `yq`, `tree`, `less`, `sqlite3`, `make`, `build-essential`, `python3` + `venv` | Sí | ~480 MB |
| `busqueda` | `ast-grep`, `shellcheck` | Sí | ~60 MB |
| `shell` | `zsh` + Oh My Zsh, `fzf`, `bat`, `delta`, `starship` (para el botón Shell; los agentes siguen usando `bash`) | Sí | ~80 MB |
| `python` | `uv` | No | ~45 MB |
| `go` | Toolchain de Go fijado | No | ~250 MB |
| `rust` | `rustup` + toolchain estable (perfil mínimo) | No | ~600 MB |
| `java` | Temurin 21 + Maven | No | ~400 MB |
| `dotnet` | .NET SDK | No | ~750 MB |
| `js` | `pnpm`, `yarn`, `bun` | No | ~100 MB |
| `db` | `postgresql-client`, `redis-tools` | No | ~30 MB |
| `cloud` | `azure-cli`, `kubectl`, `terraform` | No | ~1200 MB |
| `docker` | `docker-ce`, `buildx`, `compose` y CLI de devcontainers (`BOND_DIND=1`) | No | ~450 MB |
| `contexto` | `rtk` OSS (filtra salida de shell por hook) y `headroom` (MCP de compresión + proxy local para pi) | No | ~1020 MB |

La imagen etiqueta una huella de receta (`dev.bond-app.recipe`) y mantiene `/opt/runner-agents`. Si actualizas `bond-orchestrator` y cambia la receta o añades un agente/grupo, Bond marca la imagen como **desfasada** hasta que pulses **«Reconstruir»**.

## Servicios de usuario

`setup` instala el servicio de usuario según tu sistema operativo:

- **Linux**: unidad `systemd --user` en `~/.config/systemd/user/bond-orchestrator.service`.
- **macOS**: agente `launchd` (`io.github.bond-labs-hq.orchestrator`), logs en `~/.bond-app/orchestrator.log`.
- **Windows**: tarea programada al iniciar sesión.

Puedes gestionarlo en cualquier momento con `bond-orchestrator service status|start|stop|restart|install|uninstall`.

## Seguridad

- **Solo loopback**: el servidor HTTP rechaza arrancar en interfaces no loopback (`127.0.0.1`, `localhost` o `::1`).
- **Token local `0600`**: generado con 256 bits aleatorios en `~/.bond-app/token`.
- **Cero secretos en imagen o entorno Docker**: las credenciales se inyectan exclusivamente por `stdin` tras crear el contenedor (`~/.config/bond-app/agent-env.d/*.env` con permisos `0600`), nunca por `docker -e` ni argumentos de línea de comandos.
- **Git dentro del run**: git tiene tu credencial de GitHub (o Azure) en `~/.config/bond-app/git-credentials.d/<host>` (`0600`) detrás de un credential helper, y los agentes empujan como lo harías tú. La credencial llega por `stdin`, nunca por la imagen ni el entorno. La entrega de `bond-app pr` mantiene sus comprobaciones: solo la rama del ticket, fast-forward y sin cambios en `.github/workflows`.
- **Modelo monousuario**: pensado para el equipo personal de quien desarrolla; en un host compartido multiusuario habría que aislar el loopback y el almacenamiento de tokens.
- **Docker en el run**: los contenedores que piden devcontainer (`docker` activado) usan `--privileged` con su propio volumen anónimo `/var/lib/docker` (nunca se monta el socket Docker del host).

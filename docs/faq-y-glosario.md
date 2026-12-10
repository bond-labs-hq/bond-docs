---
title: FAQ y glosario
---

# Preguntas frecuentes y glosario

## Preguntas frecuentes

### ¿Cuál es la diferencia entre `bond-orchestrator`, `Bond`, `bond` y `hc`?

- **`bond-orchestrator`** es el motor en segundo plano (paquete npm `@bond-labs-hq/bond-orchestrator`): gestiona la cola de tickets, crea contenedores Docker, verifica y empuja ramas.
- **`Bond`** (`bond-app`) es la aplicación de escritorio: muestra el tablero Kanban, los ajustes y las terminales de los runs.
- **`bond`** es la CLI que preparan los repositorios (`.bond/bond.toml`), traduce configuraciones a los 7 agentes y coordina equipos (`bond team`), hubs y decisiones tanto en local como dentro de cada run.
- **`hc`** (`herdr-core`) es el multiplexor de terminales que conecta cada contenedor con **Bond** sin SSH ni puertos abiertos.

### ¿Por qué cada run usa su propio contenedor Docker?

Para poder ejecutar varios tickets en paralelo con seguridad y reproducibilidad. Ningún run pisa el *working tree* de otro, las herramientas (Python, Go, Rust, devcontainers…) quedan encapsuladas en `bond-app-runner:p5`, y cuando borras el run desaparecen el contenedor, su red y su volumen sin dejar basura en tu máquina.

### ¿Entran mis tokens de GitHub o de agentes en la imagen Docker?

No. Las credenciales se guardan localmente en `~/.bond-app` (`0600`) y entran tras arrancar el contenedor **únicamente por `stdin`** (nunca en `Dockerfile`, argumentos ni `docker -e`). Eso sí: dentro del run git tiene tu credencial de GitHub en un credential helper (fichero `0600`), así que los agentes pueden hacer `git push` como lo harías tú. La entrega con `bond-app pr` la hace el orquestador desde un repo limpio y abre la PR desde el host.

### ¿Qué diferencia hay entre el comando `bond-app` viejo y el actual?

Antes, `@jmanuelcorral/bond-app` era el orquestador en el host. Ahora en el host el comando es `bond-orchestrator` y **Bond** (`bond-app`) es la app de escritorio. **Dentro de cada contenedor de run** sigue existiendo un binario interno llamado `bond-app` para que los agentes hablen con el orquestador (`bond-app pr`, `bond-app ask`, `bond-app loop`).

### ¿Puedo usar devcontainers o `docker compose` dentro de un run?

Sí. Marca **«Docker en el run»** al crear el ticket (viene marcado por defecto) y asegúrate de tener activado el grupo `docker` en **Ajustes → Imagen**. Ese run arranca con su propio `dockerd` aislado y volumen anónimo propio (`/var/lib/docker`), sin montar jamás el socket Docker de tu máquina.

### ¿Puedo trabajar con modelos locales (Ollama, LM Studio o una pasarela propia)?

Sí. Con `bond models` (o en **Ajustes → Agentes → pi** usando *«Cargar del provider»*) declaras tu pasarela compatible con OpenAI una sola vez y `bond` genera la configuración para `pi`, `opencode`, `Crush` y `bond run copilot`. Si lanzas varios agentes en paralelo contra un servidor local pequeño, ten en cuenta si tu pasarela serializa peticiones para evitar errores `429`.

### ¿Qué pasa si se agota el presupuesto o el contexto de un agente?

Puedes fijar timeout y tope en USD por ticket en «Opciones». En sesiones de trabajo con `bond`, `bond budget` muestra el margen restante, `bond summary` genera un resumen determinista de la sesión y `bond handoff` prepara el traspaso ordenado a otro agente disponible.

---

## Glosario

**Bond (`bond-app`)**
: App de escritorio (fork de `herdr-app`) con el layout `bond`, los siete mods `bond-*` y los temas `bond-light` / `bond-dark`.

**Bondificar (`bondify`)**
: Ejecutar `bond init` automáticamente sobre un repositorio que aún no tiene `.bond/bond.toml`, para que el agente del run cuente con skills, MCPs y reglas desde el inicio.

**Catálogo (`bond catalog`)**
: Repositorio compartido con `catalog.toml` que agrupa skills, comandos y servidores MCP del equipo, fijado por commit en `.bond/lock.json`.

**`gru` y minions**
: Convención de nombres en `bond`: `gru` es el agente principal que orquesta el repo o run (`t1`); los agentes delegados por `bond team` (`t2`, `t3`…) toman los nombres libres (`kevin`, `stuart`…).

**`hc` (`herdr-core`)**
: Multiplexor de terminales con gestión de máquinas y estados de agente. Cada run se registra como una máquina `bond-<run>` vía `docker exec`.

**Hub (`hub.toml`)**
: Repositorio git coordinador que enlaza varios repositorios (como submódulos o symlinks) para trabajar cambios cruzados en una única rama vertical.

**Imagen del runner (`bond-app-runner:p5`)**
: Imagen Docker local que contiene `hc`, `herdr`, `bond`, los agentes seleccionados y los grupos de herramientas marcados en Ajustes → Imagen.

**Memoria de decisiones (`[decisions]`)**
: Registro versionado en `docs/decisions/*.md` gestionado por `bond decisions`, con estados (`proposed`, `accepted`, `rejected`, `superseded`) y trailers git `Agent:` / `Decision:`.

**Modo bucle (`bond-app loop`)**
: Ciclo supervisado de rondas de revisión dentro de un run donde `bond-orchestrator` controla el límite de iteraciones y pausa si hace falta intervención humana (`needs-human`).

**Run**
: Ejecución concreta de un ticket dentro de su propio contenedor Docker aislado y su máquina `hc`. Un ticket puede tener uno o varios runs sucesivos.

**Ticket**
: Unidad de trabajo en el tablero `bond-board` (creada a mano, desde GitHub, Jira o una PR/rama abierta) con historia, repositorio/hub, agente y comandos de verificación.

**Worktree**
: Copia de trabajo adicional de un mismo repositorio git en otra rama (`git worktree`), usada por `bond team` para que varios agentes editen ramas en paralelo sin interferirse.

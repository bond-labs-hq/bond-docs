# Las piezas

bond-orchestrator es el producto, pero solo: las demás piezas lo hacen usable. Esta
página las describe — y funciona de referencia de la CLI de bond, comprobada contra
**bond 1.18.0**.

## bond — la CLI

Se instala solo con npm (no hay Homebrew, binarios ni instaladores con `curl`):

```sh
npm install -g @bond-labs-hq/bond
```

`bond-orchestrator setup` también la instala (y sustituye el paquete antiguo
`@jmanuelcorral/bond`, que traía el mismo comando).

### Máquina

| Comando | Qué hace |
| --- | --- |
| `bond setup` | Deja la máquina lista: endpoints de modelos (detecta Ollama y LM Studio), agentes instalados y por defecto, e instrucciones globales (`~/.bond/AGENTS.md`) en cada agente. `--yes`, `--lang es\|en`. |
| `bond doctor` | Comprueba la instalación y lo que depende de fuera (agentes, integraciones, MCP, catálogos, hub, decisiones…). `--quick` se salta lo lento. Sale con 1 si algo falla. |
| `bond models` | Registro global de modelos en `~/.bond/config.toml`: `init`, `list`, `probe`, `sync` y `path`. bond genera la configuración de cada agente (pi, opencode, Crush usan la API de chat; Copilot se lanza con `bond run copilot`; Codex usa su cuenta oficial). |
| `bond run` | Lanza un agente con su entorno de modelos (hoy: copilot). |
| `bond update` | Se pone al día con la última release. |

### Repo

| Comando | Qué hace |
| --- | --- |
| `bond init` | Prepara el repo para los agentes: `.bond/bond.toml`, `AGENTS.md` y la config de cada agente; propone la memoria de decisiones (`[decisions]`). Los runs lo ejecutan solos si el repo no está bondificado. |
| `bond sync` | Regenera la config de cada agente desde `.bond/bond.toml`. `--dry-run`, `--check` (para CI), `--force`. |
| `bond hub` | La sesión de un repo hub (`hub.toml`): `init`, `add`, `sync`, `pull`, `bump`, `exec`, `check`. Un agente por repo, un worktree cada uno. |
| `bond catalog` | Catálogos propios de skills, comandos y MCP para compartir entre repos: `create`, `check`, `add`, `list`. |
| `bond decisions` | Memoria de decisiones del repo: `add`, `accept`, `show`, `runs`, `check`. |

### Trabajo diario

| Comando | Qué hace |
| --- | --- |
| `bond app` | Abre Bond (la app de escritorio) y ejecuta el orquestador en primer plano. Es el atajo para quien vive en la terminal. |
| `bond tui` (`bond dev`) | Puesto de trabajo en terminal Herdr: `--agent`, `--worktree`… |
| `bond team` | Un agente por rama, cada uno en su worktree: `status`, `prompt`, `collect`, `clean`. Dentro de un run, es como se monta el equipo en un hub. |
| `bond status` | Agentes vivos en Herdr. |
| `bond sessions` | Sesiones de pi y cómo retomarlas. |
| `bond budget` | Estado de presupuesto de tus agentes. |
| `bond summary` | Resumen de sesión determinista y pegable. |
| `bond handoff` | Propuesta de traspaso al quedarte sin presupuesto. |

## hc — herdr-core

hc es el multiplexor de terminales para agentes. Cada run del orquestador lleva su
propia copia: el contenedor registra su sesión hc como máquina (`bond-<run>`) por
`docker exec`, sin SSH ni puertos publicados, y Bond ve y controla desde ahí las
terminales del run — el agente y sus delegados (`bond team` y las skills de
delegación los arrancan como terminales hc adicionales).

- En el host y en la imagen del runner la versión va **fijada y verificada por
  checksum** (hoy hc **0.1.22** en la imagen `bond-app-runner:p5`), porque de hc
  dependen el registro de máquinas, las terminales y el canal de entrega.
- Manifiestos de descarga: `https://releases.herdr.dev/core/latest.json`.
- Para una versión concreta de hc al reconstruir la imagen, «Reconstruir» acepta
  `hc` y su `sha256` (van juntos, del manifest de la release).

## Bond — la app de escritorio

Bond (`bond-app`, hoy **1.1.0**) es la interfaz del orquestador: un fork de
herdr-app. Vive en [bond-labs-hq/bond-app](https://github.com/bond-labs-hq/bond-app)
y es lo que se abre con `bond app` o con `bond-orchestrator open`.

- Trae de serie el **layout `bond`** (su único layout), los siete **mods `bond-*`**
  (el tablero `bond-board`, los ajustes `bond-settings`, los paneles de agente,
  pestañas y cabecera) y los temas `bond-light`/`bond-dark`. El orquestador ya no
  instala nada de eso: los mods hablan con la API local (`127.0.0.1:6969`) con el
  token de `~/.bond-app/token`.
- Pulsar la tarjeta de un run vivo abre el espacio de su máquina hc, con el
  orquestador como primera pestaña y las terminales del agente (el modo PESTAÑAS o
  PANELES lo elige cada run).
- Ocultar una pestaña de run la aparca en vez de matar al agente; si el orquestador
  de un run muere, el run pasa a Waiting y se relanza en una terminal nueva.
- Se instala desde sus releases (manifiesto `latest.json` con checksums por
  plataforma) y **se actualiza solo**; `bond-orchestrator update` gestiona el
  orquestador y bond.
- Requisito del orquestador: Bond **1.0.0** o posterior (lo comprueban `doctor` y
  `setup` y lo muestra la barra de estado).
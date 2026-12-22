---
title: Puesto de trabajo, equipos y bucle
---

# Puesto de trabajo, equipos y bucle

Tanto dentro de un run de `bond-orchestrator` como directamente en tu terminal local, `bond` sigue la misma lógica: un agente principal que orquesta (**`gru`**) y, cuando el trabajo admite paralelismo, varios delegados (**minions**) trabajando en ramas y *worktrees* aislados.

## Abrir el puesto con `bond`

Desde la raíz de un repositorio en tu máquina (o dentro de un contenedor):

```sh
bond                        # abre bond app (si default_command = "app") o tu puesto TUI
bond tui                    # abre el puesto de trabajo TUI en Herdr (alias: bond dev)
bond tui --agent claude     # elige otro agente del repo para esta sesión
bond tui --worktree feat/x  # abre un worktree para feat/x con su propia etiqueta
bond tui --shell            # añade una shell al lado del agente (60 % agente / 40 % shell)
```

Qué hace `bond tui` (antes `bond dev`) al arrancar:

1. Si el repo no tiene `.bond/bond.toml`, te pregunta si quieres ejecutar `bond init`.
2. Si `bond.toml` cambió desde la última sincronización, corre `bond sync` respetando los ficheros que editaste a mano.
3. Resuelve el agente: `--agent` → `default_agent` de `.bond/bond.toml` → agente por defecto de `bond setup`.
4. Si el workspace `bond:<repo>` ya existe en Herdr, lo enfoca en lugar de duplicarlo. Si lo crea nuevo, nombra al agente principal **`gru`** (o `gru-2`, `gru-3` si ya hay otros).

### Opciones útiles de `bond tui` / `bond dev`

| Opción | Efecto |
| --- | --- |
| `-a`, `--agent <agente>` | Usa otro agente en lugar del definido por defecto. |
| `-w`, `--worktree <rama>` | Crea o abre un worktree para esa rama (`-b`, `--base <ref>` fija de dónde nace). |
| `--shell` | Abre una shell junto al agente (`-d right\|down`, `-r 0.1-0.9`). |
| `-l`, `--label <texto>` | Etiqueta personalizada para el workspace en Herdr. |
| `--no-agent` | Abre solo la shell sin lanzar ningún agente. |
| `--no-attach` / `--no-focus` | Arranca en segundo plano sin enganchar ni cambiar el foco. |
| `-- <args…>` | Pasa argumentos directos al agente (p. ej. `-- --model ...`). |

## Equipos paralelos (`bond team`)

Cuando una tarea tiene partes independientes (o cruza varios repos en un hub), `bond team` levanta un *worktree* y un agente por rama:

```sh
bond team . feat/auth feat/api:claude
bond team prompt feat/auth "implementa el middleware JWT con tests"
bond team prompt feat/api  "añade el endpoint GET /v1/health"
bond team status --watch
bond team collect feat/auth
bond team clean --delete-branch
```

### Cómo funciona dentro de un run (`BOND_APP=1`) vs en local

- **Dentro de un run de `bond-orchestrator`**: la imagen del runner exporta `BOND_APP=1`. Con esa variable (o `--engine hc`), `bond team` arranca cada delegado como una nueva terminal de la máquina `hc` del run (`t2`, `t3`… nombrados según el primer minion libre: `kevin`, `stuart`, `bob`…). El panel **Agentes** de **Bond** los detecta automáticamente vía `hc ls`.
- **En tu máquina local**: con el motor por defecto (`herdr`), `bond team` organiza los paneles en Herdr (hasta 4 en tu pestaña actual y el resto en nuevas pestañas, o con `--tabs` / `--same-tab` / `--workspaces`) y abre una tabla en vivo (`--no-table` la omite).

### Subcomandos de `bond team`

| Subcomando | Qué hace |
| --- | --- |
| `bond team [repo] <rama[:agente]>...` | Crea un worktree y arranca un agente por rama. En un hub, admite una sola rama vertical (`bond team feat/x`). |
| `bond team status [repo]` | Muestra el estado de cada rama (`--watch` abre tabla en vivo; `--json` para scripts; `<rama>` muestra una fila sin truncar). |
| `bond team prompt <rama> "<tarea>"` | Envía el encargo al agente de esa rama (`--wait`, `--timeout <ms>`). Si el repo usa `[decisions]`, guarda el encargo en `docs/decisions/runs/` (`--no-record` lo omite). |
| `bond team collect <rama>` | Recoge la última respuesta del agente desde su sesión o panel recortado y la guarda en el run correspondiente. |
| `bond team clean [repo] [rama...]` | Elimina los worktrees; con `--delete-branch` borra también ramas ya integradas en su base (`--dry-run`, `--force`). |

::: tip Iconos de la tabla en vivo
`bond team status` adapta los iconos según `[ui] icons` en `~/.bond/config.toml` (`nerd`, `unicode` o `emoji`, configurable en `bond setup` o mediante `BOND_ICONS`).
:::

## Modo bucle dentro del run (`bond-app loop`)

En **Ajustes → Loop**, elige quién coordina (Gru), desarrolla y revisa. Cada rol hereda el agente del ticket por defecto. Elige un agente para indicar un modelo o deja el campo vacío para usar el predeterminado del agente. Las preferencias se guardan en esta instalación.

![Equipo local y límite de revisiones](/media/bond-15-team.png)

1. Activa **Modo loop** en un ticket de hub o sin contenedor. Al crearlo eliges a Gru, que coordina ese ticket independientemente del Supervisor global.
2. Abre **Agentes → Iniciar loop**. Mantén **Supervisado** y elige la historia para ejecutar una fase, o un plan Markdown de `docs/plans/` o `project-docs/plans/`. Usa encabezados como `### P1 · Importación` y especifica los requisitos de la siguiente fase con `- Dependencias: P1.` Puedes cambiar desarrollo y revisión solo para esta ejecución.
3. Bond abre un worktree de desarrollo y uno nuevo de revisión por ronda. Si hay correcciones, se exige un nuevo commit y otra revisión. Por defecto, tras tres revisiones negativas Bond se detiene para que intervengas.
4. Bond comprueba la integración aprobada antes de avanzar la rama del ticket. Añade un comando como `npm test` para ejecutar las pruebas del proyecto. Si no hay comandos configurados, la única comprobación automática del diff es la de Git. Una carpeta local necesita un commit de Git y una rama de ticket independiente y libre.
5. Revisa las evidencias en **Agentes** o en el mapa y acepta el resultado técnico cuando estés conforme. La publicación viene desactivada. En carpetas existentes la entrega es manual. Aceptar la entrega del ticket es otro paso, que desbloquea los tickets dependientes.

**Libre** conserva el bucle por iteraciones. Aquí Gru puede usar `bond-app loop next` y `bond-app loop finish`. Ambos modos admiten preguntas con `bond-app ask` y respuestas con `bond-app answer`. El registro queda en `docs/loops/`.

## Sesiones, presupuesto y traspasos

Cuando una sesión larga agota la ventana de contexto o el límite de un proveedor, `bond` ofrece cuatro herramientas pensadas para no perder el hilo:

- **`bond sessions [filtro]`**: lista las sesiones recientes de `pi` (`--here`, `--live`, `--json`) con el comando exacto `cd <dir> && pi --session <id>` para retomarlas.
- **`bond budget`**: lee los eventos locales de los últimos 7 días (`~/.bond/events/`) y muestra qué margen queda por agente: `ok`, `low` (> 80 % de ventana), `exhausted` o `unknown`.
- **`bond summary [agente] [-n N]`**: genera de forma determinista (sin red y sin LLM) un resumen en Markdown con los últimos *N* intercambios y el estado actual de git del repo, listo para pegar.
- **`bond handoff [--from <agente>]`**: cuando el agente actual se queda sin presupuesto, ordena los agentes alternativos según su margen (`ok → low → unknown → exhausted`), guarda el resumen en `~/.bond/handoff/` e imprime el comando exacto para continuar en el candidato que tú elijas (`bond` nunca ejecuta el traspaso por su cuenta).

::: info Relanzamiento automático en runs
Dentro de `bond-orchestrator`, si un agente `pi` llena su contexto o falla la compactación y `BOND_APP_AUTO_RELAUNCH` no está desactivado (`0`), el supervisor puede relanzarlo automáticamente con un handoff para que el ticket siga avanzando.
:::

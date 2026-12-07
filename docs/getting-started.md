# Primeros pasos

Instala bond-orchestrator en tu máquina y lanza tu primer run.

## Requisitos

- **Node 22.15 o posterior** y **Docker** usable sin `sudo`.
- Linux `x86_64`/`arm64`, macOS (Apple Silicon) o Windows `x86_64` con Docker Desktop.

## Instalación

Con un solo comando (idempotente: puedes relanzarlo las veces que haga falta):

```sh
npx -y @bond-labs-hq/bond-orchestrator@latest setup
```

`setup` comprueba los requisitos, instala **Bond** (la app de escritorio), **hc**
(herdr-core), **bond** y el propio orquestador, prepara `~/.bond-app` con su token,
instala el orquestador como servicio de usuario (`systemd --user` en Linux, `launchd`
en macOS, tarea programada en Windows) y abre Bond.

> ¿Tienes ya la versión antigua (`@jmanuelcorral/*`)? No hay que desinstalar nada a
> mano: [la guía de migración](/migracion) explica cómo pasa `setup` por tu instalación.

## El asistente de primera configuración

Al abrir el tablero, si la configuración no está completa aparece el asistente: el
mismo diálogo de Ajustes recorrido en cuatro pasos.

1. **Agentes**: añade los agentes que uses — pi, Claude Code, Codex, Copilot o
   Antigravity (agy) — y conecta los que pidan login. Hacen falta al menos un agente
   elegido y otro con credencial.
2. **GitHub**: «Usar mi sesión de gh» guarda el token de `gh auth token` (si gh no
   tiene sesión, «Iniciar sesión en gh» la abre); o pega un PAT de GitHub.
3. **Azure DevOps y Jira** (opcional, saltable): solo hacen falta si tus tickets van
   a vivir ahí.
4. **Imagen**: construye la imagen del runner. Sin ella no arranca ningún run; la
   primera vez tarda (descarga e instala los agentes y las herramientas).

## Tu primer run

1. Abre Bond: el tablero tiene cinco columnas (**Ready**, **Running**, **Waiting**,
   **Finished**, **Error**).
2. Crea un ticket con «+ Ticket» (o arrastra una issue): elige el origen (a mano,
   una issue de GitHub o de Jira), el repo y la rama base, y el agente.
3. Arrástralo a **Running**: nace el contenedor del run, clona tu repo y lanza al
   agente con la historia del ticket.
4. Pulsa la tarjeta para ver la sesión del agente en la consola de Bond. Si quieres
   meter mano, escríbele desde ahí.
5. Cuando termine, el run pasa a **Finished**. Pídele la entrega («Entregar…» en la
   tarjeta, o `bond-app pr` en la terminal del run): el orquestador verifica, hace
   commit, empuja la rama `feat/<ticket>` y abre la PR.

¿Se quedó parado en **Waiting** o **Blocked**? La tarjeta dice por qué y «Desbloquear…»
le manda un mensaje al agente y lo relanza.

## Actualizar

```sh
bond-orchestrator update
```

Actualiza el orquestador y bond, sustituye el servicio de usuario si cambió y avisa si
la receta de la imagen runner quedó desactualizada (entonces, «Reconstruir» desde
Ajustes → Imagen).

## ¿Qué sigue?

- [El orquestador](/orquestador) — el producto en detalle: tablero, runs, agentes, imagen y CLI.
- [Las piezas](/piezas) — bond, hc y la app Bond, y cómo encajan.
- [Troubleshooting](/troubleshooting).
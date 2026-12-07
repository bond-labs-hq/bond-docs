# Troubleshooting

## Primero, un diagnóstico

```sh
bond-orchestrator doctor   # requisitos del orquestador, con el arreglo por plataforma
bond doctor                # la instalación de bond y lo que depende de fuera
```

Ambos salen con 1 si algo falla y dicen el arreglo exacto para tu plataforma. Para
reportar un problema: `bond-orchestrator diagnose --issue` (empaqueta logs, versiones
y los últimos runs sin secretos, y abre una incidencia).

## El run no arranca o se queda en Blocked

La tarjeta dice el motivo. Los más comunes:

- **Sin credencial de gh**: lanzar un run se rechaza si no hay token de GitHub.
  Ajustes → GitHub → «Usar mi sesión de gh» (o pega un PAT).
- **Agente sin sesión**: claude, codex, copilot y agy necesitan su login en Ajustes →
  Agentes («Conectar»). Sin él, el run queda Blocked con el aviso exacto.
- **Docker en el run sin imagen**: si el ticket pide Docker (por defecto) y la imagen
  no lleva el grupo `docker`, el run se bloquea. «Reconstruir» desde Ajustes → Imagen.
- **Hub incompleto** (`hub_incomplete`): el análisis del hub encontró repos ilegibles,
  ramas que no existen o agentes que faltan. La tarjeta enseña el diagnóstico;
  «Aprobar arreglos…» aplica los que tienen arreglo y «Desbloquear…» reintenta.

## El run se queda en Waiting

- **Verificación fallida**: los comandos de verificación del ticket fallaron el límite
  de reintentos; mira la salida en la tarjeta y corrige o desbloquea.
- **El agente salió**: el orquestador lo relanza en una terminal nueva y te lo avisa;
  si el agente pedía algo, respóndele desde la consola del run.

## Docker

- `setup` exige Docker **usable sin `sudo`**: si falla, añade tu usuario al grupo
  `docker` (Linux) o arranca Docker Desktop (macOS/Windows).
- Los runs no publican puertos ni montan el socket del host; el que pidiera
  «Docker en el run» arranca con su propio dockerd aislado.

## Instalación

- **`bond` viene de Homebrew o de un binario suelto**: `setup` y `update` no lo
  tocan; quítalo (el aviso dice cómo) y deja que npm gestione
  `@bond-labs-hq/bond`.
- **Quedan los paquetes antiguos**: `setup` desinstala `@jmanuelcorral/bond-app` y
  `@jmanuelcorral/bond`; si el comando `bond-app` del anfitrión sigue respondiendo,
  revisa tu `PATH`.
- **El puerto 6969 está ocupado**: el orquestador escucha en `127.0.0.1:6969` por
  defecto; `bond-orchestrator start --port <puerto>` lo cambia (el tablero no sigue
  a un puerto distinto del valor por defecto).
- **La imagen aparece desfasada**: la receta cambió con la última actualización;
  «Reconstruir» desde Ajustes → Imagen.

## ¿Dónde pregunto?

Las incidencias de cada pieza viven en su repo de la organización:
[bond-orchestrator](https://github.com/bond-labs-hq/bond-orchestrator/issues),
[bond](https://github.com/bond-labs-hq/bond/issues) y
[bond-app](https://github.com/bond-labs-hq/bond-app/issues).
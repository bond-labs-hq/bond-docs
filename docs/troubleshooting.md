---
title: Troubleshooting
---

# Troubleshooting

Cuando algo no arranca o un run se detiene, empieza por un diagnóstico automático antes de tocar ficheros a mano.

## Primero, un diagnóstico

```sh
bond-orchestrator doctor   # requisitos del orquestador y arreglo exacto por plataforma
bond doctor                # instalación global de bond, agentes, MCP, catálogos, hub y decisiones
```

Ambos salen con código `1` si falla alguna comprobación obligatoria e indican el arreglo exacto para Linux, macOS o Windows (`bond doctor --quick` omite comprobaciones lentas de red/MCP).

Para empaquetar un informe completo sin secretos (logs del orquestador y de Bond, salida de `doctor`, versiones y últimos runs):

```sh
bond-orchestrator diagnose --issue
```

## El run no arranca o se queda en Blocked

La tarjeta en **Bond** indica el motivo exacto:

- **Sin credencial de GitHub**: lanzar un run se rechaza si no hay token guardado. Ve a **Ajustes → GitHub → «Usar mi sesión de gh»** (o pega un PAT).
- **Agente sin sesión o token caducado**: `claude`, `codex`, `copilot` y `agy` requieren login en **Ajustes → Agentes → «Conectar»**. Si el token de `agy` o `claude` caduca durante un run, el supervisor lo detecta y pasa la tarjeta a **En espera** (`blocked`) para que lo renueves.
- **Docker en el run sin el grupo en la imagen**: los tickets llevan «Docker en el run» marcado por defecto. Si tu imagen se construyó sin el grupo `docker`, ve a **Ajustes → Imagen**, marca `docker` y pulsa **«Reconstruir»**.
- **Hub incompleto (`hub_incomplete`)**: el análisis del hub detectó repos ilegibles, ramas base inexistentes o agentes sin configurar. La tarjeta muestra el diagnóstico y ofrece **«Aprobar arreglos…»** para lo automatizable.

## El run se queda en espera

- **Verificación fallida (`verification_failed`)**: los `verify_commands` del ticket fallaron 3 veces seguidas. Consulta la salida del comando en la tarjeta y usa **«Desbloquear…»** o corrige los comandos.
- **El agente salió**: si el proceso del agente principal terminó con error o cerró la sesión, el orquestador lo pasa a **En espera**, lo relanza en una terminal nueva y te avisa para que respondas desde la consola.
- **Intervención humana en bucle (`needs-human`)**: el agente pausó el bucle pidiendo login/SSO en el navegador compartido o confirmación de negocio; respóndele o inicia sesión y desbloquea la tarjeta.

## Docker y recursos

- **`setup` falla en Docker**: Docker debe ser usable sin `sudo` (en Linux, `sudo usermod -aG docker $USER` y reinicia sesión; en macOS/Windows, arranca Docker Desktop).
- **Contenedores huérfanos tras un cierre brusco**: `bond-orchestrator clean` (usa `--dry-run` primero si quieres inspeccionar) limpia contenedores, redes y volúmenes colgados.
- **Contenedores demasiado limitados o pesados**: puedes ajustar límites con `BOND_APP_CPUS`, `BOND_APP_MEMORY` y `BOND_APP_PIDS_LIMIT`.

## Instalación, puertos y puesto local

- **`bond` viene de Homebrew o de un binario suelto**: `setup` y `update` no lo borran automáticamente; desinstálalo como indica el aviso y deja que npm gestione `@bond-labs-hq/bond`.
- **El comando viejo `bond-app` sigue respondiendo en el host**: `setup` desinstala `@jmanuelcorral/bond-app` y `@jmanuelcorral/bond`; si sigue apareciendo, comprueba `which -a bond-app` en tu `PATH`.
- **El puerto `6969` está ocupado**: `bond-orchestrator start --port <puerto>` cambia el puerto de escucha (ten en cuenta que los mods integrados de Bond consultan `127.0.0.1:6969` por defecto).
- **La imagen aparece desfasada**: cambió `runner/` tras una actualización o falta algún grupo/agente en `/opt/runner-agents`. Pulsa **«Reconstruir»** en **Ajustes → Imagen**.
- **Un agente queda `unknown` en Herdr local**: comprueba `bond status`, `herdr status` y `herdr agent explain <panel>`; normalmente falta `bond setup` para reinstalar su integración.

## ¿Dónde abrir una incidencia?

Cada pieza gestiona sus issues en GitHub:

- [bond-orchestrator/issues](https://github.com/bond-labs-hq/bond-orchestrator/issues)
- [bond/issues](https://github.com/bond-labs-hq/bond/issues)
- [bond-app/issues](https://github.com/bond-labs-hq/bond-app/issues)

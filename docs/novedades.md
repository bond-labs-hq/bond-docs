---
title: Novedades
---

# Novedades

## 2026-12-07: nueva etapa en `bond-labs-hq`

El ecosistema evoluciona de una CLI local centrada en Herdr clásico a una arquitectura modular con runs aislados en Docker y app de escritorio propia:

- **`@bond-labs-hq/bond-orchestrator` (`0.5.0`)** sustituye a `@jmanuelcorral/bond-app` como servicio local en `127.0.0.1:6969`, con canal seguro de entrega (`docker exec` + FIFO) e inyección de credenciales por `stdin`.
- **Bond (`bond-app` `1.1.0`)** es ahora la aplicación de escritorio oficial, con el tablero de 5 columnas (`bond-board`), asistente de 4 pasos y gestión visual de terminales `hc` (PESTAÑAS o PANELES).
- **Imagen runner modular (`bond-app-runner:p5`)**: catálogo configurable de herramientas (`esenciales`, `busqueda`, `shell`, SDKs, `docker` para devcontainers y `contexto` con `rtk` + `headroom`).
- **Integraciones completas**: soporte de **Azure Repos**, **Jira Cloud**, tickets desde **PRs abiertas o ramas remotas**, y análisis automático de **hubs** (`hub_incomplete` + «Aprobar arreglos»).
- **Esta web (`bond-docs`)**: identidad visual renovada, documentación ampliada para puestos, equipos, hubs, catálogos, decisiones, referencia CLI completa, FAQ y glosario en castellano e inglés.

Si vienes de la versión anterior, consulta la [guía de migración](/migracion).

## Versiones de referencia (comprobadas el 2026-12-07)

| Pieza | Versión | Repositorio |
| --- | --- | --- |
| `bond-orchestrator` | `0.5.0` | [bond-labs-hq/bond-orchestrator](https://github.com/bond-labs-hq/bond-orchestrator) |
| `bond` (CLI) | `1.18.0` | [bond-labs-hq/bond](https://github.com/bond-labs-hq/bond) |
| **Bond** (`bond-app`) | `1.1.0` | [bond-labs-hq/bond-app](https://github.com/bond-labs-hq/bond-app) |
| `hc` (`herdr-core`) | `0.1.22` (fijado en runner) | [herdr.dev](https://herdr.dev) |

Para mantenerte al día: `bond-orchestrator update` actualiza el orquestador y `bond`, mientras que **Bond** se actualiza desde sus releases con verificación SHA-256.

---
title: Novedades
---

# Novedades

## 22 de diciembre de 2026 · Bond 1.5

Abre el **Mapa** desde una tarjeta del tablero para ver qué necesita el ticket y qué trabajo bloquea. Puedes alternar entre tickets y repositorios, abrir un agente o revisar las dependencias de un fichero de Kanvas antes de guardarlas.

![Un ticket bloquea dos cambios en paralelo y la documentación que depende de ambos](/media/bond-15-map.png)

El [loop supervisado](/puesto-y-equipos#modo-bucle-dentro-del-run-bond-app-loop) es la opción inicial. Elige tu equipo local, ejecuta una historia o un plan y revisa las pruebas de cada fase. En Linux y macOS también puedes ejecutar loops en una carpeta existente o en un clon gestionado sin Docker.

Esta versión mejora la navegación con teclado y los formularios largos, recupera el ticket al salir del Supervisor, abre los delegados junto a Gru y mejora el redibujado de la terminal en macOS.

## 2026-12-09: tickets sin contenedor (Dockerless)

Los tickets ya no exigen Docker. Dos modalidades, ambas en el equipo local con tus logins:

- **Ticket en una carpeta que ya existe**: desde el menú **«⋯»** del título en Bond 1.3.0,
  elige una carpeta del host; el run abre el agente instalado allí, sin contenedor.
- **«Sin contenedor (en este equipo)»**: opción del formulario de **Nuevo ticket** en Bond 1.3.1;
  el run clona el repo en `~/.bond-app/runs/<run>`, lanza la rama del ticket y entrega como
  siempre (`bond-app pr`: verificar, commit, push y PR). Las credenciales de git del run van
  solo en la config local del clon.

El chip **«Dockerless»** identifica estos tickets en la tarjeta y en la barra de sesión (Bond 1.3.2).
Requiere bond-orchestrator **0.7.0+** (conviven los dos tipos; son excluyentes en un mismo ticket)
y, por ahora, tickets de un solo repo. En hubs llegan después.

Además, `bond-orchestrator start` ahora arranca junto al servicio de usuario: lee su puerto y su
carpeta de datos y arranca como orquestador aparte si se los pides distintos (0.7.2).

## 2026-12-09: memoria de contenedor por ticket

Cada ticket puede llevar su propio tamaño de memoria para el contenedor del run:

- En el formulario de **Nuevo ticket**, el campo **«Memoria GiB»** (vacío = la memoria
  del orquestador, `BOND_APP_MEMORY`). Rango de 2 a 64 GiB enteros.
- En la tarjeta, el menú **«⋯» → «Memoria del contenedor…»**: presets de 2 a 64 GiB
  o «por defecto». Con un run vivo el cambio se aplica **en caliente** al contenedor
  (`docker update`, sin reiniciar); sin run, se aplica al lanzarlo.

Llega con Bond 1.2.0 y bond-orchestrator 0.6.0; el fix de subida en caliente
(chocaba con `--memory-swap` de docker) va en 0.6.2.

## 2026-12-07: nueva etapa en `bond-labs-hq`

El ecosistema evoluciona de una CLI local centrada en Herdr clásico a una arquitectura modular con runs aislados en Docker y app de escritorio propia:

- **`@bond-labs-hq/bond-orchestrator` (`0.5.0`)** sustituye a `@jmanuelcorral/bond-app` como servicio local en `127.0.0.1:6969`, con canal seguro de entrega (`docker exec` + FIFO) e inyección de credenciales por `stdin`.
- **Bond (`bond-app` `1.1.0`)** es ahora la aplicación de escritorio oficial, con el tablero de 5 columnas (`bond-board`), asistente de 4 pasos y gestión visual de terminales `hc` (PESTAÑAS o PANELES).
- **Imagen runner modular (`bond-app-runner:p5`)**: catálogo configurable de herramientas (`esenciales`, `busqueda`, `shell`, SDKs, `docker` para devcontainers y `contexto` con `rtk` + `headroom`).
- **Integraciones completas**: soporte de **Azure Repos**, **Jira Cloud**, tickets desde **PRs abiertas o ramas remotas**, y análisis automático de **hubs** (`hub_incomplete` + «Aprobar arreglos»).
- **Esta web (`bond-docs`)**: identidad visual renovada, documentación ampliada para puestos, equipos, hubs, catálogos, decisiones, referencia CLI completa, FAQ y glosario en castellano e inglés.

Si vienes de la versión anterior, consulta la [guía de migración](/migracion).

## Versiones de referencia de Bond 1.5

| Pieza | Versión | Repositorio |
| --- | --- | --- |
| `bond-orchestrator` | `0.9.0` | [bond-labs-hq/bond-orchestrator](https://github.com/bond-labs-hq/bond-orchestrator) |
| `bond` (CLI) | `1.19.1` | [bond-labs-hq/bond](https://github.com/bond-labs-hq/bond) |
| **Bond** (`bond-app`) | `1.5.0` | [bond-labs-hq/bond-app](https://github.com/bond-labs-hq/bond-app) |
| `hc` (`herdr-core`) | `0.1.22` (fijado en la imagen runner) | [herdr.dev](https://herdr.dev) |

Para mantenerte al día: `bond-orchestrator update` actualiza el orquestador y `bond`, mientras que **Bond** se actualiza desde sus releases con verificación SHA-256.

---
id: "2026-12-09-las-capturas-de-la-web-son-sesiones-reales-de-bond-demo-dockerless-no-mockups"
title: "las capturas de la web son sesiones reales de bond (demo Dockerless), no mockups"
status: "proposed"
date: "2026-12-09"
decided_by: "agent:pi/gru"
accepted_by: ""
accepted_via: ""
supersedes: ""
superseded_by: ""
links:
  - "branch: main"
  - "head: ba29051"
---


## Context

La portada quería 'capturas de bond en uso'. No hay capturas existentes en ningún repo del ecosistema y el contenedor no puede levantar la app Bond ni runs Docker. Decisión de generar una sesión real: orquestador 0.7.2 arrancado en el contenedor, ticket Dockerless por API (host_path), pi trabajando en una máquina hc del host y su commit.

## Decision

Las capturas (docs/public/capturas/) son salidas literales de esa sesión real (hc read + bond-orchestrator status), renderizadas en tarjetas de terminal con la paleta del sitio. La página lo declara ('En uso, sin montaje'). No se inventan mockups de UI.

## Consequences

Si el sitio cambia de paleta o de producto, regenerar las capturas con una sesión real nueva; nunca retocar el contenido de las salidas.

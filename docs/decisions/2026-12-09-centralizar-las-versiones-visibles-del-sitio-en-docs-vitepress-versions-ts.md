---
id: "2026-12-09-centralizar-las-versiones-visibles-del-sitio-en-docs-vitepress-versions-ts"
title: "centralizar las versiones visibles del sitio en docs/.vitepress/versions.ts"
status: "proposed"
date: "2026-12-09"
decided_by: "agent:pi/gru"
accepted_by: ""
accepted_via: ""
supersedes: ""
superseded_by: ""
links:
  - "branch: main"
  - "head: bc4e5e3"
---


## Context

Las versiones del hero, la píldora, la arquitectura y las tarjetas vivían hardcodeadas en cuatro ficheros (Layout.vue, HeroArchitecture.vue, index.md ES/EN) y se quedaron desfasadas al subir a orchestrator 0.6.2 y Bond 1.2.1 (crítica impeccable 2026-12-09).

## Decision

Layout.vue y HeroArchitecture.vue leen las versiones de docs/.vitepress/versions.ts (única fuente para orchestrator, bondCli, bondApp, hc). Los md de contenido siguen llevando versión explícita y deben actualizarse a mano al publicar.

## Consequences

Al publicar una versión nueva: actualizar versions.ts y los md (novedades, referencia) y comprobar que el build pasa.

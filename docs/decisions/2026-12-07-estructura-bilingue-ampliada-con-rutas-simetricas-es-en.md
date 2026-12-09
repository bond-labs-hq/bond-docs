---
id: "2026-12-07-estructura-bilingue-ampliada-con-rutas-simetricas-es-en"
title: "Estructura bilingüe ampliada con rutas simétricas ES/EN"
status: "accepted"
date: "2026-12-07"
decided_by: "user"
accepted_by: "El usuario: «si, confirmalo como bueno y haz push de main» (tras ver el rediseño en http://127.0.0.1:37317/bond-docs/)"
accepted_via: "user"
supersedes: ""
superseded_by: ""
links:
  - "branch: feat/docs-diseno"
  - "head: 4c45e75"
---


## Context

La versión inicial de bond-docs tenía 7 páginas, enlaces del menú inglés apuntando a la raíz en español y omitía guías de puesto, equipos, hubs, decisiones, referencia CLI completa, FAQ y glosario.

## Decision

Añadir puesto-y-equipos, hubs-y-decisiones, referencia y faq-y-glosario en ES y EN con nombres de archivo idénticos, corregir navEn/sidebarEn hacia /en/, activar cleanUrls y excluir decisions/** del build.

## Rejected alternatives

Ampliar solo orquestador.md y piezas.md, descartado porque mezclaba referencia exhaustiva con guías de flujo diario.

## Consequences

El selector de idioma conserva la página actual y VitePress valida todos los enlaces internos en build.

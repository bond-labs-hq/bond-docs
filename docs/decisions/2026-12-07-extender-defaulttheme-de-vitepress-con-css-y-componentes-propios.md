---
id: "2026-12-07-extender-defaulttheme-de-vitepress-con-css-y-componentes-propios"
title: "Extender DefaultTheme de VitePress con CSS y componentes propios"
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

bond-docs usaba DefaultTheme sin hoja de estilos ni componentes propios, quedando por debajo del nivel visual del sitio anterior.

## Decision

Extender DefaultTheme con Layout.vue, style.css (paleta obsidian, esmeralda #10e5c2, cian #22d3ee e índigo #818cf8 en claro/oscuro) y dos componentes Vue ligeros: QuickInstall.vue y HeroShowcase.vue.

## Rejected alternatives

Adoptar un tema de terceros de VitePress, descartado por añadir dependencias externas y dificultar la integración de la vista previa interactiva de Bond y hc.

## Consequences

Cero dependencias nuevas en package.json y control total del diseño en hero, cards, tablas, contenedores y bloques de código.

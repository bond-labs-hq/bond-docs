---
id: "2026-12-09-capturas-y-videos-de-la-web-en-tema-claro-y-oscuro"
title: "Capturas y vídeos de la web en tema claro y oscuro"
status: "accepted"
date: "2026-12-09"
decided_by: "user"
accepted_by: "molaria que la web si estoy en modo oscuro mostrara capturas con tema oscuro y con tema claro las capturas de tema claro / Capturas y vídeos (Recomendado)"
accepted_via: "user"
supersedes: ""
superseded_by: ""
links:
  - "branch: docs/recorrido-visual-2"
  - "head: 511b7f7"
---


## Context

La web cambia entre modo claro y oscuro; las capturas de Bond solo existían en claro.

## Decision

Cada captura o vídeo de docs/public/media tiene pareja -dark. Una regla de markdown-it en config.mts pinta las dos imágenes (bond-light/bond-dark) y Clip.vue los dos vídeos; custom.css oculta la que no toca.

## Rejected alternatives

Una sola versión neutra; cambiar la imagen con JavaScript en cliente.

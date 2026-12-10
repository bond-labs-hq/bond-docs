---
id: "2026-12-09-el-video-promocional-de-bond-ocupa-el-hero-de-la-portada"
title: "El vídeo promocional de bond ocupa el hero de la portada"
status: "accepted"
date: "2026-12-09"
decided_by: "user"
accepted_by: "el video me encanta, que tal ponerlo en el hero?"
accepted_via: "user"
supersedes: ""
superseded_by: ""
links:
  - "branch: docs/recorrido-visual-2"
  - "head: 511b7f7"
---


## Context

La portada de main llevaba en el hero un esquema de arquitectura (HeroArchitecture). Hay un vídeo promocional de 42 s (ES y EN) grabado con runs reales: ticket en un hub, gru propone plan, equipo en paralelo.

## Decision

El slot home-hero-image de Layout.vue pinta HeroVideo: promo-es o promo-en según el idioma, autoplay en silencio y en bucle, con botón para activar el sonido. HeroArchitecture queda sin usar.

## Rejected alternatives

Mantener el esquema y poner el vídeo más abajo (era la sección Así se ve); el tablero estático como imagen del hero.

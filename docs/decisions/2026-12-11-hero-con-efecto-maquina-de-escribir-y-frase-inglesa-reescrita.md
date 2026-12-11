---
id: "2026-12-11-hero-con-efecto-maquina-de-escribir-y-frase-inglesa-reescrita"
title: "Hero con efecto máquina de escribir y frase inglesa reescrita"
status: "accepted"
date: "2026-12-11"
decided_by: "user"
accepted_by: "Reescribir frase (Recommended)"
accepted_via: "user"
supersedes: ""
superseded_by: ""
links:
  - "branch: feat/hero-typewriter"
  - "head: 5d91324"
---


## Context

La portada quería que el texto del hero se escribiera como tecleado, cambiando el adjetivo final en bucle. En inglés la frase era «An opinionated agentic dev environment», con el adjetivo en medio y un artículo que no casa con todas las palabras.

## Decision

El hero se anima con hero.typewriter (prefix + words) en el frontmatter de cada portada; HeroTypewriter.vue escribe la frase entera y luego borra y escribe solo la palabra final, en bucle (opinionado/optimizado/profesional). Sin JS o con reduced-motion se ve la frase con la primera palabra. En inglés la frase pasa a «Agentic dev environment, opinionated/optimized/professional».

## Rejected alternatives

Dejar el inglés fijo (portadas incoherentes). Animar la palabra de en medio ajustando A/An (más complejo y el texto salta en mitad de la frase).

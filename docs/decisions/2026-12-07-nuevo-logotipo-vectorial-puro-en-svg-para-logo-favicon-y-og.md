---
id: "2026-12-07-nuevo-logotipo-vectorial-puro-en-svg-para-logo-favicon-y-og"
title: "Nuevo logotipo vectorial puro en SVG para logo, favicon y og"
status: "proposed"
date: "2026-12-07"
decided_by: "user"
accepted_by: ""
accepted_via: ""
supersedes: ""
superseded_by: ""
links:
  - "branch: feat/docs-diseno"
  - "head: 4c45e75"
---


## Context

Los ficheros logo-light.svg, logo-dark.svg y favicon.svg heredados contenían imágenes PNG incrustadas en base64 (~180 KB) y en el contenedor no hay conversor SVG a PNG.

## Decision

Diseñar isotipo geométrico en B y wordmark vectorial puro en SVG (logo-dark.svg, logo-light.svg, favicon.svg y og.svg) adaptados a la nueva paleta, dejando los PNG sin regenerar al no existir rasterizador disponible.

## Rejected alternatives

Conservar el logotipo heredado o añadir librerías de rasterización al proyecto.

## Consequences

Activos SVG ligeros y nítidos a cualquier resolución; queda pendiente regenerar los .png si se requieren para crawlers que no lean og.svg.

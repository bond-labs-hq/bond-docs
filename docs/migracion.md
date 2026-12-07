# Migración desde la instalación anterior

De `@jmanuelcorral/*` (npm, Homebrew o binarios) a la organización `bond-labs-hq`. Esta
página crece en la fase P2 del plan; su estructura queda fijada aquí.

## Contenido previsto

1. **Qué cambia**: paquetes npm nuevos, comando `bond-orchestrator`, instalación solo npm.
2. **Pasos**: quitar la instalación vieja, `npx -y @bond-labs-hq/bond-orchestrator@latest
   setup`, y qué se conserva (`~/.bond`, `~/.bond-app`, token y runs).
3. **La imagen del runner**: por qué hay que reconstruirla.

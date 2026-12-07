# Migración: de la versión antigua a bond-orchestrator

Si tenías instalada la versión anterior —orquestador como `@jmanuelcorral/bond-app`
(comando `bond-app`) y CLI como `@jmanuelcorral/bond`— esta guía explica cómo pasa la
instalación nueva. El producto cambió de nombre y de forma: ahora el orquestador es
**`@bond-labs-hq/bond-orchestrator`** y su interfaz es **Bond**, la app de escritorio.

## Qué hacer

Uno. El instalador se encarga del resto:

```sh
npx -y @bond-labs-hq/bond-orchestrator@latest setup
```

## Qué hace `setup` con tu instalación antigua

1. **Conserva tus datos**: `~/.bond-app` (tablero, runs, base de datos), su token y
   las variables `BOND_APP_*` siguen en su sitio; tus tickets y su historial te esperan.
2. **Quita los paquetes npm antiguos**: desinstala `@jmanuelcorral/bond-app` (su
   comando `bond-app` tapaba al de Bond) y `@jmanuelcorral/bond` (ambos traen el
   comando `bond` nuevo). Si tu `bond` venía de Homebrew o de un binario suelto, `setup`
   para y dice cómo quitarlo: la CLI se instala solo con npm.
3. **Sustituye el servicio**: el servicio `bond-app` pasa a llamarse
   `bond-orchestrator`.
4. **Limpia los restos de herdr-app**: borra solo lo que las versiones anteriores
   instalaron con su marca (mods `bond-*`, layout y temas propios y el lanzador
   «bond» opcional). Nada editado o ajeno se toca; Bond ya trae su layout, sus mods
   y sus temas.
5. **Instala o actualiza Bond y hc** si faltan o están por debajo del mínimo
   (Bond ≥ 1.0.0 y hc ≥ 0.1.17), verificando los checksums de sus manifiestos.

## Después de migrar

- **Reconstruye la imagen del runner** (Ajustes → Imagen → «Reconstruir»): la receta
  cambió con la versión nueva y hasta reconstruirla la imagen aparece como
  desactualizada.
- Vuelve a conectar los agentes que pidan login (Ajustes → Agentes): las credenciales
  se guardan donde estaban, pero conviene comprobar que cada fila dice «conectado».
- El comando `bond-app` **dentro de cada run** se queda: es el que usa el agente para
  pedir la entrega y el bucle (`bond-app pr`, `bond-app loop`). Lo que desapareció es
  el comando `bond-app` del anfitrión: ese ahora es Bond, la app de escritorio.

## Si algo falla

`bond-orchestrator doctor` diagnostica la instalación sin modificar nada y dice el
arreglo exacto para tu plataforma. Para reportar un problema:
`bond-orchestrator diagnose --issue`.
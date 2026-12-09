# Novedades

## 2026-12-09: memoria de contenedor por ticket

Cada ticket puede llevar su propio tamaño de memoria para el contenedor del run:

- En el formulario de **Nuevo ticket**, el campo **«Memoria GiB»** (vacío = la memoria
  del orquestador, `BOND_APP_MEMORY`). Rango de 2 a 64 GiB enteros.
- En la tarjeta, el menú **«⋯» → «Memoria del contenedor…»**: presets de 2 a 64 GiB
  o «por defecto». Con un run vivo el cambio se aplica **en caliente** al contenedor
  (`docker update`, sin reiniciar); sin run, se aplica al lanzarlo.

Llega con Bond 1.2.0 y bond-orchestrator 0.6.0; el fix de subida en caliente
(chocaba con `--memory-swap` de docker) va en 0.6.2.

## 2026-12-07: la documentación se muda a bond-labs-hq

El producto cambió de forma —el orquestador es ahora
`@bond-labs-hq/bond-orchestrator` y su interfaz es **Bond**, la app de escritorio— y
con él esta documentación: el sitio nuevo (este) sustituye al de la versión antigua,
que quedará como archivo.

Si venías de la versión anterior, da el primer paso en los
[Primeros pasos](/getting-started) y resuelve lo viejo con la
[guía de migración](/migracion).

## Versiones actuales (comprobadas el 2026-12-09)

| Pieza | Versión | Repo |
| --- | --- | --- |
| bond-orchestrator | 0.6.2 | [bond-labs-hq/bond-orchestrator](https://github.com/bond-labs-hq/bond-orchestrator) |
| bond (CLI) | 1.18.0 | [bond-labs-hq/bond](https://github.com/bond-labs-hq/bond) |
| Bond (app) | 1.2.1 | [bond-labs-hq/bond-app](https://github.com/bond-labs-hq/bond-app) |
| hc (herdr-core) | 0.1.22 (fijado en la imagen runner) | [herdr](https://herdr.dev) |

El changelog de cada pieza vive en sus releases de GitHub; `bond-orchestrator update`
y `bond update` las siguen por ti.
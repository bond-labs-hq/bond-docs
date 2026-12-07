# bond-docs

La web y la documentación de **bond-orchestrator** (y de las piezas que lo acompañan: la CLI
[bond](https://github.com/bond-labs-hq/bond), [hc](https://herdr.dev) y la app de escritorio
[Bond](https://github.com/bond-labs-hq/bond-app)), publicadas con GitHub Pages de la
organización.

El sitio es VitePress sobre `docs/`: castellano en la raíz e inglés en `docs/en/`.

## Desarrollar

```sh
npm ci
npm run dev      # http://localhost:5173/bond-docs/
npm run build    # comprueba los enlaces internos y genera dist/
```

La CI (`.github/workflows/pages.yml`) construye el sitio en cada PR y lo publica en Pages
al llegar a `main`.

Licencia MIT, heredada del repo de bond.
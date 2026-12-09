# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

Developers who orchestrate coding agents: they install `bond-orchestrator` as a local
service, create tickets from the Bond desktop app (GitHub issues, Jira, PRs, remote
branches), and watch isolated Docker runs deliver through PRs. Secondary audience:
team leads evaluating whether the tooling fits their workflow. First language:
Spanish; English mirror for international readers. *(Personas inferred from the repo,
the bond ecosystem docs and the session brief; not separately interviewed.)*

## Product Purpose

Public documentation site for the bond ecosystem (bond-labs-hq). It is centred on
**bond-orchestrator** (local orchestrator server, run engine, `bond` loop) with the
bond CLI, the Bond desktop app and `hc` (herdr-core) as the supporting pieces. Success
means a newcomer goes from zero to a delivered run by following the docs, and an
existing user can look up exact commands, states and troubleshooting without digging
through source code.

## Positioning

Tickets become isolated Docker runs — one agent per repo, hub sessions, verification
commands, delivery by PR — all on the developer's own machine at `127.0.0.1:6969`,
with a locked-down delivery channel (`docker exec` + FIFO, credentials over stdin).
No hosted service; local-first orchestration.

## Operating Context

- Readers install via npm only (`npm i -g @bond-labs-hq/bond-orchestrator@latest`).
- Concepts recur across pages: runs, hubs (`hub.toml`), tickets, verification
  commands, decision memory (`bond decisions`), team runs (`bond team`), hc terminals.
- Versions quoted in the docs are verified against real releases
  (orchestrator 0.6.2, bond CLI 1.18.0, Bond app 1.2.1, hc 0.1.22).

## Capabilities and Constraints

- VitePress 1.6.4 with `docs/` as the site root; Spanish at the root, English under
  `docs/en/`; symmetric bilingual routes are a settled decision — every ES page needs
  its EN twin in the same change.
- The theme is DefaultTheme extended with custom CSS and own components
  (`Layout.vue`, `HeroShowcase.vue`, `QuickInstall.vue`); third-party VitePress
  themes were explicitly rejected.
- Deploy target: GitHub Pages under base `/bond-docs/` (build fails on broken
  internal links; `npm run build` is the gate).
- No `jmanuelcorral` URLs anywhere except the migration guide; the old site
  (josecorral.dev/bond) only appears as a redirect/migration reference.
- Content language: CLI messages and docs in Spanish; the EN mirror translates.

## Brand Commitments

- Name: **bond** (lowercase wordmark); official logo is the bond-app mark
  (chevron «B» in a rounded square, cyan/blue) — `docs/public/logo-light.svg`,
  `logo-dark.svg`, `favicon.svg`, `og.svg`.
- Dark-first identity: obsidian background with emerald/cyan/indigo accents
  (settled decision 2026-12-07).
- MIT licensed repo; keep the license file.

## Evidence on Hand

- Verified version table in `docs/novedades.md` (checked 2026-12-09).
- Real screenshots/videos: none shipped yet; demos of Bond must be recorded, not
  faked — invented mock UI data was removed on purpose (commit 364ff01).
- The previous site's content (historical `josecorral.dev/bond`, recoverable from the
  bond repo history at commit `ead396d`) is the content floor to beat, not to copy.

## Product Principles

1. Local-first and npm-only: every path a reader follows must work from a clean
   machine with npm and Docker, nothing else.
2. Truth over polish: versions, commands and states in the docs are verified against
   the real code/releases; no invented claims or fake screenshots.
3. Bilingual symmetry: ES and EN ship together, always.
4. Orchestrator at the centre: the site teaches bond-orchestrator first; the app,
   CLI and hc are the pieces around it.
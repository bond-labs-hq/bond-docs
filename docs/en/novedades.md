---
title: What's new
---

# What's new

## 2026-12-09: container memory per ticket

Each ticket can carry its own memory size for the run's container:

- In the **New ticket** form, the **«Memory GiB»** field (empty = the orchestrator's
  memory, `BOND_APP_MEMORY`). Whole GiB, from 2 to 64.
- On the card, the **«⋯» menu → «Container memory…»**: presets from 2 to 64 GiB or
  «default». With a live run the change applies **on the fly** to the container
  (`docker update`, no restart); without one, it applies when the run launches.

It ships with Bond 1.2.0 and bond-orchestrator 0.6.0; the hot-raise fix (it collided
with docker's `--memory-swap`) went in 0.6.2.

## 2026-12-07: the docs move to bond-labs-hq

The product changed shape — the orchestrator is now
`@bond-labs-hq/bond-orchestrator` and its interface is **Bond**, the desktop app— and
with it this documentation: the new site (this one) replaces the old version's site,
which stays as an archive.

Coming from the previous version? Take the first step in
[Getting started](/en/getting-started) and settle the old installation with the
[migration guide](/en/migracion).

## Current versions (checked on 2026-12-09)

| Piece | Version | Repo |
| --- | --- | --- |
| bond-orchestrator | 0.6.2 | [bond-labs-hq/bond-orchestrator](https://github.com/bond-labs-hq/bond-orchestrator) |
| bond (CLI) | 1.18.0 | [bond-labs-hq/bond](https://github.com/bond-labs-hq/bond) |
| Bond (app) | 1.2.1 | [bond-labs-hq/bond-app](https://github.com/bond-labs-hq/bond-app) |
| hc (herdr-core) | 0.1.22 (pinned in the runner image) | [herdr](https://herdr.dev) |

Each piece's changelog lives in its GitHub releases; `bond-orchestrator update` and
`bond update` track them for you.
---
title: What's new
---

# What's new

## 22 December 2026 · Bond 1.5

Start with the board and open a ticket's **Map** to see what it needs and which tickets depend on it. Switch between tickets and repositories, jump to an agent, or preview dependencies from a Kanvas file before saving them.

![A ticket blocks two parallel changes and the documentation that follows them](/media/bond-15-map.png)

[Supervised loops](/en/puesto-y-equipos#loop-mode-inside-a-run-bond-app-loop) are the default. Choose your local team, run a story or plan and review the evidence for each phase. On Linux and macOS, you can also run loops in an existing folder or a managed clone without Docker.

This release also improves keyboard navigation and long forms, restores your previous ticket when you leave Supervisor, opens delegates alongside Gru and improves terminal redraws on macOS.

## 2026-12-09: containerless tickets (Dockerless)

Tickets no longer require Docker. Two modes, both running locally with your own logins:

- **Ticket in a folder you already have**: from the **«⋯»** menu in the title bar in Bond 1.3.0,
  pick a folder on the host; the run opens the agent installed there, without a container.
- **«No container (on this computer)»**: an option in the **New ticket** form in Bond 1.3.1;
  the run clones the repo into `~/.bond-app/runs/<run>`, checks out the ticket branch and
  delivers as always (`bond-app pr`: verify, commit, push and PR). The run's git credentials
  only live in the clone's local config.

The **«Dockerless»** chip labels these tickets on the card and in the session bar (Bond 1.3.2).
Requires bond-orchestrator **0.7.0+** (both kinds coexist; they are exclusive within a single
ticket) and, for now, single-repo tickets. Hubs come later.

Also, `bond-orchestrator start` now starts alongside the user service: it reads the service's
port and data folder and starts as a separate orchestrator when you ask for different ones (0.7.2).

## 2026-12-09: container memory per ticket

Each ticket can carry its own memory size for the run's container:

- In the **New ticket** form, the **«Memory GiB»** field (empty = the orchestrator's
  memory, `BOND_APP_MEMORY`). Whole GiB, from 2 to 64.
- On the card, the **«⋯» menu → «Container memory…»**: presets from 2 to 64 GiB or
  «default». With a live run the change applies **on the fly** to the container
  (`docker update`, no restart); without one, it applies when the run launches.

It ships with Bond 1.2.0 and bond-orchestrator 0.6.0; the hot-raise fix (it collided
with docker's `--memory-swap`) went in 0.6.2.

## 2026-12-07: new home under `bond-labs-hq`

The ecosystem evolved from a local classic-Herdr CLI into a modular architecture built around isolated Docker runs and a dedicated desktop app:

- **`@bond-labs-hq/bond-orchestrator` (`0.5.0`)** replaces `@jmanuelcorral/bond-app` as the local service on `127.0.0.1:6969`, featuring a locked-down delivery channel (`docker exec` + FIFO) and `stdin` credential injection.
- **Bond (`bond-app` `1.1.0`)** is now the official desktop app, shipping the 5-column `bond-board`, 4-step setup wizard and live `hc` terminal management (TABS or PANES mode).
- **Modular runner image (`bond-app-runner:p5`)**: selectable tool groups (`esenciales`, `busqueda`, `shell`, language SDKs, `docker` for devcontainers and `contexto` with `rtk` + `headroom`).
- **Expanded integrations**: **Azure Repos**, **Jira Cloud**, tickets from **open PRs or remote branches**, and automated **hub** analysis (`hub_incomplete` + "Approve fixes").
- **This docs site (`bond-docs`)**: refreshed visual identity and expanded bilingual ES/EN guides covering workstations, teams, hubs, catalogs, decision memory, full CLI reference, FAQ and glossary.

Upgrading from the previous version? See the [migration guide](/en/migracion).

## Reference versions for Bond 1.5

| Piece | Version | Repository |
| --- | --- | --- |
| `bond-orchestrator` | `0.9.0` | [bond-labs-hq/bond-orchestrator](https://github.com/bond-labs-hq/bond-orchestrator) |
| `bond` (CLI) | `1.19.1` | [bond-labs-hq/bond](https://github.com/bond-labs-hq/bond) |
| **Bond** (`bond-app`) | `1.5.0` | [bond-labs-hq/bond-app](https://github.com/bond-labs-hq/bond-app) |
| `hc` (`herdr-core`) | `0.1.22` (pinned in the runner image) | [herdr.dev](https://herdr.dev) |

To stay current: `bond-orchestrator update` upgrades the orchestrator and `bond`, while **Bond** self-updates from its SHA-256 verified GitHub releases.

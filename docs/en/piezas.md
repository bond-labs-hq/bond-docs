---
title: The pieces
---

# The pieces

bond-orchestrator is the product, but only that: the other pieces make it usable.
This page describes them — and doubles as the bond CLI reference, checked against
**bond 1.18.0**.

## bond — the CLI

npm-only (no Homebrew, no binaries, no `curl` installers):

```sh
npm install -g @bond-labs-hq/bond
```

`bond-orchestrator setup` installs it too (and replaces the old
`@jmanuelcorral/bond` package, which shipped the same command).

### Machine

| Command | What it does |
| --- | --- |
| `bond setup` | Gets the machine ready: model endpoints (detects Ollama and LM Studio), installed agents and default, and global instructions (`~/.bond/AGENTS.md`) for each agent. `--yes`, `--lang es\|en`. |
| `bond doctor` | Checks the installation and everything outside it (agents, integrations, MCP, catalogs, hub, decisions…). `--quick` skips the slow parts. Exits 1 on failure. |
| `bond models` | Global model registry in `~/.bond/config.toml`: `init`, `list`, `probe`, `sync` and `path`. bond generates each agent's configuration (pi, opencode and Crush use the chat API; Copilot launches with `bond run copilot`; Codex uses its official account). |
| `bond run` | Launches an agent with its model environment (today: copilot). |
| `bond update` | Updates to the latest release. |

### Repo

| Command | What it does |
| --- | --- |
| `bond init` | Prepares the repo for agents: `.bond/bond.toml`, `AGENTS.md` and each agent's config; proposes the decision memory (`[decisions]`). Runs execute it automatically when the repo isn't bondified. |
| `bond sync` | Regenerates each agent's config from `.bond/bond.toml`. `--dry-run`, `--check` (for CI), `--force`. |
| `bond hub` | A hub repo's session (`hub.toml`): `init`, `add`, `sync`, `pull`, `bump`, `exec`, `check`. One agent per repo, one worktree each. |
| `bond catalog` | Your own catalogs of skills, commands and MCP servers shared across repos: `create`, `check`, `add`, `list`. |
| `bond decisions` | The repo's decision memory: `add`, `accept`, `show`, `runs`, `check`. |

### Daily work

| Command | What it does |
| --- | --- |
| `bond app` | Opens Bond (the desktop app) and runs the orchestrator in the foreground. The shortcut for terminal dwellers. |
| `bond tui` (`bond dev`) | Herdr terminal workstation: `--agent`, `--worktree`… |
| `bond team` | One agent per branch, each in its worktree: `status`, `prompt`, `collect`, `clean`. Inside a run, it's how a hub team is mounted. |
| `bond status` | Live agents in Herdr. |
| `bond sessions` | pi sessions and how to resume them. |
| `bond budget` | Your agents' budget status. |
| `bond summary` | Deterministic, paste-able session summary. |
| `bond handoff` | Handoff proposal when you run out of budget. |

## hc — herdr-core

hc is the terminal multiplexer for agents. Every orchestrator run carries its own
copy: the container registers its hc session as a machine (`bond-<run>`) over
`docker exec`, without SSH or published ports, and Bond watches and drives the run's
terminals from there — the agent and its delegates (`bond team` and the delegation
skills launch them as extra hc terminals).

- On the host and in the runner image the version is **pinned and checksum-verified**
  (today hc **0.1.22** in the `bond-app-runner:p5` image), because machine
  registration, terminals and the delivery channel depend on it.
- Download manifests: `https://releases.herdr.dev/core/latest.json`.
- To rebuild the image with a specific hc version, "Rebuild" accepts `hc` and its
  `sha256` (they go together, from the release manifest).

## Bond — the desktop app

Bond (`bond-app`, today **1.1.0**) is the orchestrator's interface: a fork of
herdr-app. It lives in [bond-labs-hq/bond-app](https://github.com/bond-labs-hq/bond-app)
and is what `bond app` or `bond-orchestrator open` opens.

- It ships the **`bond` layout** (its only one), the seven **`bond-*` mods** (the
  `bond-board` board, the `bond-settings` dialog, the agent panel, tabs and header)
  and the `bond-light`/`bond-dark` themes. The orchestrator no longer installs any
  of that: the mods talk to the local API (`127.0.0.1:6969`) with the token from
  `~/.bond-app/token`.
- Clicking a card of a live run opens that hc machine's space in Bond, with the
  orchestrator as the first tab and the agent's terminals (each run chooses TABS or
  PANES mode).
- Hiding a run tab parks it instead of killing the agent; if a run's orchestrator
  dies, the run goes to Waiting and relaunches in a new terminal.
- It installs from its releases (a `latest.json` manifest with per-platform
  checksums) and **updates itself**; `bond-orchestrator update` manages the
  orchestrator and bond.
- Orchestrator requirement: Bond **1.0.0** or later (`doctor` and `setup` check it,
  and the status bar shows it).
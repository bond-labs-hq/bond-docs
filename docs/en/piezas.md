---
title: The pieces
---

# The pieces

`bond-orchestrator` drives the lifecycle of your tickets, supported by three focused tools: **Bond** (desktop app), **hc** (`herdr-core`) and **bond** (the CLI). Here is how they connect.

```text
┌────────────────────────────────────────────────────────────────────┐
│ Host machine                                                       │
│                                                                    │
│  Bond (desktop app) ─── HTTP + token ───▶ bond-orchestrator        │
│         │                                   │  ▲                   │
│         │ attaches hc machine               │  │ docker exec +     │
│         ▼                                   ▼  │ FIFO pr.fifo      │
│  ┌──────────────────────────────────────────────────────────────┐  │
│  │ Isolated Docker container (bond-app-runner:p5)               │  │
│  │   hc (machine bond-<run>) ──▶ bond tui / bond team           │  │
│  │     ├── t1: gru (lead agent)                                 │  │
│  │     └── t2..tn: minions (delegates in worktrees)             │  │
│  └──────────────────────────────────────────────────────────────┘  │
└────────────────────────────────────────────────────────────────────┘
```

## Bond — the desktop app

**Bond** (`bond-app`, currently **1.1.0**, repo [`bond-labs-hq/bond-app`](https://github.com/bond-labs-hq/bond-app)) is the orchestrator's UI — a fork of `herdr-app` launched via `bond app` or `bond-orchestrator open`.

- **Built-in layout and mods**: ships the `bond` layout (its sole layout), `bond-light` and `bond-dark` themes, and the seven `bond-*` mods (`bond-board`, `bond-settings`, `bond-agents`, `bond-pane`, `bond-tabs`, `bond-titlebar` and `bond-status`).
- **Local API**: mods talk to `http://127.0.0.1:6969/api/v1` using `~/.bond-app/token`.
- **Per-run space**: clicking a live run card opens its `hc` machine space in Bond, with the lead agent as the first tab and a per-run toggle between **TABS** (one tab per agent) and **PANES** (2×2 grid).
- **Park without killing**: closing a run tab (`×`) or clicking **"Hide"** parks the terminal (`terminal.park`) so the agent keeps running; **"Sync Terminal"** brings it back. If a run's lead agent dies unexpectedly, the run moves to **Waiting** and relaunches in a new terminal.
- **Self-updating**: downloads from GitHub releases (`latest.json` with per-platform SHA-256 checksums). Minimum required version: Bond ≥ **1.0.0**.

## hc — `herdr-core`

**hc** (`0.1.22` in `bond-app-runner:p5`, from [`herdr.dev`](https://herdr.dev)) is the agent-first terminal multiplexer.

- **Ephemeral machines without inbound ports**: on run startup, the orchestrator registers the container as `bond-<run>` over `docker exec`, with no SSH or exposed ports. When the run finishes or is deleted, the machine is torn down with the container.
- **Live agent tracking**: the orchestrator queries `hc ls` to populate the **Agents** panel (`bond-agents`). Only coding agents (`bond`, `pi`, `claude`, `codex`, `copilot`, `opencode`, `crush`, `agy`, `gemini`…) count toward the active agent tally; auxiliary shells or dev servers don't clutter it.
- **Checksum-pinned**: version and `sha256` are pinned on both host and runner image (`https://releases.herdr.dev/core/latest.json`).

## bond — the CLI

**bond** (`1.18.0`, repo [`bond-labs-hq/bond`](https://github.com/bond-labs-hq/bond)) configures repositories, translates configs across coding agents and coordinates parallel teams both inside runs and locally. Installed exclusively via npm:

```sh
npm install -g @bond-labs-hq/bond
```

(`bond-orchestrator setup` installs it for you.)

### What `bond` handles at each layer

1. **Single-source per-repo config (`.bond/bond.toml`)**: declare agents (`pi`, `claude`, `copilot`, `codex`, `opencode`, `crush`, `agy`), MCP servers, skills and commands once. `bond sync` generates each tool's native files without touching hand-edited files (unless `--force` is passed, saving `.bak`).
2. **Automatic bondification in runs**: when a ticket targets a repo without `.bond/bond.toml` (and *bondify* is enabled), the run executes `bond init --yes` before starting the agent so skills and rules are available immediately.
3. **Parallel teams (`bond team`)**: both inside runs (`--engine hc` via `BOND_APP=1`) and on your local host with classic Herdr, spawns isolated worktrees with one agent per branch — or a coordinated vertical branch in a **hub**.
4. **Bond Extensions for `pi`**: initializing a repo with `pi` links `~/.bond/pi` in `.pi/settings.json`, enabling the status footer (`status-line.ts`), header (`bond-header.ts`), `repo_map`, `record_decision` and budget tracking (`budget.ts`).
5. **Team catalogs & decision memory**: share git-pinned skills, commands and MCPs (`bond catalog`) and record auditable Markdown decisions (`bond decisions`).

### Quick command groups

| Scope | Main commands | Details |
| --- | --- | --- |
| **Machine** | `bond setup`, `bond doctor`, `bond models`, `bond run`, `bond update` | [CLI reference](/en/referencia) |
| **Repository** | `bond init`, `bond sync`, `bond catalog`, `bond decisions`, `bond hub` | [Hubs & decisions](/en/hubs-y-decisiones) |
| **Daily work** | `bond app`, `bond tui` (`bond dev`), `bond team`, `bond status`, `bond sessions`, `bond budget`, `bond summary`, `bond handoff` | [Workstation & teams](/en/puesto-y-equipos) |

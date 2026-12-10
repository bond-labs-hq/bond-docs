---
title: Getting started
---

# Getting started

Go from a clean machine to running isolated agent containers and shipping pull requests.

## Requirements

- **Node 22.15 or later** (with `npm` / `npx`).
- **Docker** usable without `sudo`: on Linux add your user to the `docker` group; on macOS (Apple Silicon) and Windows `x86_64`, Docker Desktop must be running.
- **GitHub CLI (`gh`)** optional (handy for reusing your session in Settings → GitHub).

## Installation

A single idempotent command sets everything up — re-run it whenever you want to repair or update:

```sh
npx -y @bond-labs-hq/bond-orchestrator@latest setup
```

`setup` handles these steps for you:

1. Verifies Node and passwordless Docker access.
2. Installs or updates **Bond** (desktop app), **hc** (`herdr-core`) with SHA-256 manifest verification, **bond** (`@bond-labs-hq/bond`) and `bond-orchestrator`.
3. Initializes `~/.bond-app` with its SQLite database and `0600` local API token.
4. Installs the orchestrator as a user service (`systemd --user` on Linux, `launchd` on macOS, scheduled task on Windows).
5. Opens **Bond** on the `bond` layout.

::: tip Upgrading from `@jmanuelcorral/*`?
Don't uninstall manually: the [migration guide](/en/migracion) explains how `setup` replaces legacy packages while preserving your `~/.bond-app` tickets and config.
:::

## The first-run wizard

When **Bond** opens for the first time (or while required settings are incomplete), it guides you through four steps:

1. **Agents**: add the agents you use — **pi**, **Claude Code**, **Codex**, **Copilot** or **Antigravity (`agy`)** — and connect the ones that require login. At least one selected agent and one credential are required.
2. **GitHub**: click **"Use my gh session"** to import `gh auth token` (or "Sign in with gh" to authenticate), or paste a PAT with `repo` (and `workflow` if runs touch workflows).
3. **Azure DevOps and Jira** *(optional, skippable)*: only needed if your repositories live on Azure Repos or you want to import Jira Cloud issues.
4. **Image**: build the `bond-app-runner:p5` Docker image with your chosen tool groups. The first build takes a few minutes while downloading agents and SDKs.

::: info Reopening the wizard
If you dismiss it with `Esc`, you can relaunch it anytime from **Settings → Advanced**.
:::

## Your first run

![The Bond board](/media/kanban.webp)

1. In **Bond**, the board (`bond-board`) organizes cards across five columns: **Ready**, **Running**, **Waiting**, **Finished** and **Failed** (the last one only shows up when it has cards).
2. Click **"+ Ticket"** and complete the three sections:
   - **What**: write the story manually, pick a GitHub/Jira issue or start from an open PR/remote branch.
   - **Where**: pick the repository and base branch (if the repo has `hub.toml`, Bond detects hub mode automatically).
   - **Who**: pick the agent (and model if applicable) and under *Options*: auto-bondify, Docker-in-Docker, timeout and USD budget cap.
3. The new ticket lands in **Ready**. Click **"Launch…"** on the card, check the summary (cost cap, timeout, agent and branch) and confirm with **"Launch run"**: the orchestrator creates the container, clones the repo, injects credentials over `stdin` and launches the agent.
4. Click the card to open the live console for that run. Watch `gru` work, switch across delegate panels (`t2`, `t3`…), or message the agent directly.
5. To deliver, ask the agent: it runs `bond-app pr` inside the run and the orchestrator verifies, commits, pushes `feat/<ticket>` and opens the PR. When you consider the work done, **"Finished…"** in the card's "⋯" menu moves it to **Finished** (the container stays alive so you can still read its terminals).

::: warning Stuck in Waiting or Blocked?
The card displays the exact reason (for instance an agent prompt, exhausted verification retries or an expired OAuth session). Use **"Unlock…"** to reply and resume.
:::

<Clip name="alta-ticket" caption="Creating a ticket from a GitHub issue." />

The [visual tour](/en/recorrido) follows these steps with screenshots and videos, also on
a hub with one agent per repo.

## Updating

```sh
bond-orchestrator update
```

Updates `@bond-labs-hq/bond-orchestrator` and `@bond-labs-hq/bond` from npm, restarts the user service if changed, and alerts you if the runner image recipe is outdated (click **"Rebuild"** under **Settings → Image**).

## What's next?

- [The orchestrator](/en/orquestador) — Board states, runner image tool catalog, authentication and security.
- [The pieces](/en/piezas) — How `bond`, `hc` and `Bond` fit together.
- [Workstation and teams](/en/puesto-y-equipos) — Daily terminal work, `bond team` and loop mode (`bond-app loop`).
- [Hubs, catalogs and decisions](/en/hubs-y-decisiones) — Multi-repo hubs, shared catalogs and decision memory.

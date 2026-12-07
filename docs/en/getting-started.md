---
title: Getting started
---

# Getting started

Install bond-orchestrator on your machine and launch your first run.

## Requirements

- **Node 22.15 or later** and **Docker** usable without `sudo`.
- Linux `x86_64`/`arm64`, macOS (Apple Silicon) or Windows `x86_64` with Docker Desktop.

## Installation

One command (idempotent: run it as many times as you need):

```sh
npx -y @bond-labs-hq/bond-orchestrator@latest setup
```

`setup` checks the requirements, installs **Bond** (the desktop app), **hc**
(herdr-core), **bond** and the orchestrator itself, prepares `~/.bond-app` with its
token, installs the orchestrator as a user service (`systemd --user` on Linux,
`launchd` on macOS, a scheduled task on Windows) and opens Bond.

> Already on the old version (`@jmanuelcorral/*`)? No manual uninstall needed: the
> [migration guide](/en/migracion) explains how `setup` takes over your installation.

## The first-run wizard

When the board opens, if the configuration is incomplete the wizard appears: the same
settings dialog walked through in four steps.

1. **Agents**: add the agents you use — pi, Claude Code, Codex, Copilot or
   Antigravity (agy) — and connect the ones that need login. You need at least one
   selected agent and one with credentials.
2. **GitHub**: "Use my gh session" stores your `gh auth token` (if gh has no session,
   "Sign in with gh" opens it); or paste a GitHub PAT.
3. **Azure DevOps and Jira** (optional, skippable): only needed if your tickets live
   there.
4. **Image**: build the runner image. No run starts without it; the first build takes
   a while (it downloads and installs the agents and the tools).

## Your first run

1. Open Bond: the board has five columns (**Ready**, **Running**, **Waiting**,
   **Finished**, **Error**).
2. Create a ticket with "+ Ticket" (or drag an issue): pick the source (manual, a
   GitHub or Jira issue), the repo and base branch, and the agent.
3. Drag it to **Running**: the run container is born, clones your repo and launches
   the agent with the ticket story.
4. Click the card to watch the agent's session in the Bond console. Want to jump in?
   Type into it.
5. When it finishes, the run moves to **Finished**. Request delivery ("Deliver…" on
   the card, or `bond-app pr` in the run terminal): the orchestrator verifies,
   commits, pushes the `feat/<ticket>` branch and opens the PR.

Stuck on **Waiting** or **Blocked**? The card says why, and "Unlock…" sends a message
to the agent and relaunches it.

## Updating

```sh
bond-orchestrator update
```

Updates the orchestrator and bond, rewrites the user service if it changed, and warns
if the runner image recipe is stale (then "Rebuild" from Settings → Image).

## What's next?

- [The orchestrator](/en/orquestador) — the product in detail: board, runs, agents, image and CLI.
- [The pieces](/en/piezas) — bond, hc and the Bond app, and how they fit together.
- [Troubleshooting](/en/troubleshooting).
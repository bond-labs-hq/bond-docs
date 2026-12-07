---
layout: home

hero:
  name: bond
  text: Your coding-agent orchestrator
  tagline: "Write a ticket, drop it on the board, and bond-orchestrator runs it in its own Docker container: one agent per repo, several runs at a time, delivery by branch. bond, hc and the Bond desktop app are the pieces."
  actions:
    - theme: brand
      text: Start here
      link: /getting-started
    - theme: alt
      text: View on GitHub
      link: https://github.com/bond-labs-hq/bond-orchestrator

features:
  - icon: '<span class="feature-badge">ticket → run</span>'
    title: From ticket to run
    details: "The board moves your tickets through columns (Ready, Running, Waiting, Finished, Error). Drag a card to Running and a run is born: a hub container with its own hc and bond."
    link: /orquestador
    linkText: How the orchestrator works
  - icon: '<span class="feature-badge">isolated runs</span>'
    title: One container per run
    details: "Every run lives in its container, credentials arriving over stdin and no shared volumes. When it finishes, the hc machine and its network are removed with the container."
    link: /orquestador
    linkText: Runs, runner image and service
  - icon: '<span class="feature-badge">7 agents</span>'
    title: The agents you use
    details: "pi, Claude Code, Codex, Copilot CLI, opencode, Crush or Antigravity. None is required: one is enough to orchestrate; inside a run, delegates take the first free hc minion."
    link: /piezas
    linkText: The ecosystem pieces
  - icon: '<span class="feature-badge">npm</span>'
    title: Installed with npm
    details: "One command installs everything — orchestrator, bond and the Bond app: npx -y @bond-labs-hq/bond-orchestrator@latest setup. Internal updates read npm; the app, its GitHub releases."
    link: /getting-started
    linkText: Installation and first steps
---

## What is this?

**bond-orchestrator** is a local orchestrator: there is no external server. It reads your
repos and your tickets (GitHub, Azure DevOps, Jira), launches each ticket in its own
container and watches the run until it delivers a branch with the work. The interface is
**Bond**, the desktop app, and the state lives on your machine (`~/.bond-app`).

The pieces that come with it:

- **bond** — the CLI that configures the agents, generates their per-repo integration and
  coordinates teams inside a run.
- **hc** (herdr-core) — the multiplexed-terminal core where every agent lives; its version
  is pinned in the orchestrator and in the app.
- **Bond** — the desktop app: board, settings and orchestrator supervision.

::: tip Coming from the old install?
The old installation (`@jmanuelcorral/*`, Homebrew or binaries) has a
[migration guide](/migracion) that keeps your configuration, token and runs.
:::
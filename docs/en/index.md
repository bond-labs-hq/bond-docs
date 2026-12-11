---
layout: home

hero:
  name: bond
  text: Agentic dev environment, opinionated
  # The hero types "prefix + word", erases the word and types the next one, in a loop
  typewriter:
    prefix: Agentic dev environment,
    words: [opinionated, optimized, professional]
  tagline: "Link your GitHub or Jira issues to isolated agentic runs and iterate with multi-agent development best practices. Bond, a pi-based harness, works side by side with Claude Code, Codex, Copilot and Antigravity (agy)."
  actions:
    - theme: brand
      text: Start here
      link: /en/getting-started
    - theme: alt
      text: View on GitHub
      link: https://github.com/bond-labs-hq/bond-orchestrator

features:
  - icon: '<span class="feature-badge">ticket → run</span>'
    title: From ticket to run
    details: "Create a ticket manually, from GitHub, Jira or an open PR. Launch it from its card in Bond and an isolated run spins up with its own hc and bond."
    link: /en/orquestador
    linkText: How the orchestrator works
  - icon: '<span class="feature-badge">1 container / run</span>'
    title: Isolation and security
    details: "Dedicated runner image, credentials sent over stdin, zero shared host volumes and no published ports. Your GitHub credential arrives over stdin, and the orchestrator handles delivery (push and PR)."
    link: /en/orquestador#security
    linkText: Security model
  - icon: '<span class="feature-badge">multi-repo · hub</span>'
    title: Single repos or full hubs
    details: "Coordinate changes across frontend, backend and shared libraries with hub.toml: one vertical branch, one worktree and one agent per repository inside the run."
    link: /en/hubs-y-decisiones
    linkText: Hubs, catalogs and decisions
  - icon: '<span class="feature-badge">7 agents</span>'
    title: Your agents, one desk
    details: "pi, Claude Code, Codex, Copilot CLI, opencode, Crush or Antigravity (agy). Inside a run, the lead agent delegates parallel work with bond team."
    link: /en/puesto-y-equipos
    linkText: Workstation and teams
---

<script setup>
import { VERSIONS } from "../.vitepress/versions";
</script>

## How it works end to end

<div class="bond-pipeline">
  <div class="bond-step">
    <div class="bond-step-num">1</div>
    <strong>Ticket</strong>
    <span>Write it by hand or import a GitHub issue, Jira issue or open PR. Pick your repo (or hub) and agent.</span>
  </div>
  <div class="bond-step">
    <div class="bond-step-num">2</div>
    <strong>Container + hc</strong>
    <span>bond-orchestrator boots <code>bond-app-runner:p5</code>, injects credentials over <code>stdin</code> and registers the machine in <code>hc</code>.</span>
  </div>
  <div class="bond-step">
    <div class="bond-step-num">3</div>
    <strong>Work &amp; delegation</strong>
    <span>The lead agent (<code>gru</code>) implements or spawns teammates with <code>bond team</code> while you watch live terminals in Bond.</span>
  </div>
  <div class="bond-step">
    <div class="bond-step-num">4</div>
    <strong>Verify &amp; PR</strong>
    <span>Ask the agent for <code>bond-app pr</code>: it verifies, commits, pushes the branch and opens the PR.</span>
  </div>
</div>

## What it looks like

![The Bond board with a ticket in each column](/media/kanban.webp)

The [visual tour](/en/recorrido) shows it all with real runs: creating a ticket, a run
in progress, hub mode and the agents.

## How to get started with Bond

A real run end to end: you create a ticket from an issue in the demo repo
(`bond-labs-hq/bond-demo-web`), launch it with `pi` and open its console to watch the agent
work inside its container until the tests pass. The stretch where pi works is sped up (×3).
(The app is in Spanish here; the flow is the same in English.)

<Clip name="uso-run" caption="From ticket to console: GitHub issue, “Launch run” and pi at work (sped up ×3)." />

## Ecosystem pieces

We decided to build bond around good practices and around not having to install lots of things on the developer's machine. bond sets up Docker, devcontainers and Linux (the best place to code) and makes sure all development happens inside a sandbox, so agents run in a protected, isolated environment. Four small pieces share the work:

<div class="bond-card-grid">
  <div class="bond-card">
    <div class="bond-card-kicker">local service · v{{ VERSIONS.orchestrator }}</div>
    <h3>bond-orchestrator</h3>
    <p>The background engine, on <code>127.0.0.1:6969</code>. Manages ticket queues, Docker containers, verification loops, the FIFO delivery channel and PRs on GitHub or Azure.</p>
  </div>
  <div class="bond-card">
    <div class="bond-card-kicker">desktop app · v{{ VERSIONS.bondApp }}</div>
    <h3>bond-app</h3>
    <p>Your visual workspace: 5-column Kanban board (<code>bond-board</code>), setup wizard, settings and live terminal console for every run.</p>
  </div>
  <div class="bond-card">
    <div class="bond-card-kicker">terminals · v{{ VERSIONS.hc }}</div>
    <h3>hc</h3>
    <p>herdr-core: the terminal multiplexer registering each container as an ephemeral machine (<code>bond-&lt;run&gt;</code>) without SSH or open ports.</p>
  </div>
  <div class="bond-card">
    <div class="bond-card-kicker">CLI &amp; harness · v{{ VERSIONS.bondCli }}</div>
    <h3>bond</h3>
    <p>Configures agents per repo (<code>.bond/bond.toml</code>), coordinates worktree teams (<code>bond team</code>), hubs, catalogs and decision memory.</p>
  </div>
</div>

## Explore the docs

- **[Getting started](/en/getting-started)** — Install everything with one command (`setup`), complete the 4-step wizard and launch your first run.
- **[The orchestrator](/en/orquestador)** — Board columns, run states, runner image tool catalog, authentication and security.
- **[Workstation and teams](/en/puesto-y-equipos)** — Daily workflow with `gru` and minions, `bond team`, loop mode (`bond-app loop`) and handoffs.
- **[Hubs, catalogs and decisions](/en/hubs-y-decisiones)** — Multi-repo sessions with `hub.toml`, team catalogs and git decision memory.
- **[CLI reference](/en/referencia)** — Full reference for `bond-orchestrator` and `bond`, file paths and environment variables.
- **[FAQ &amp; glossary](/en/faq-y-glosario)** — Common architecture questions, local models, security details and key definitions.

::: tip Coming from the previous version?
If you installed `@jmanuelcorral/bond-app`, `@jmanuelcorral/bond`, Homebrew or standalone binaries, check the [migration guide](/en/migracion): `setup` keeps your `~/.bond-app` config, token and tickets intact.
:::

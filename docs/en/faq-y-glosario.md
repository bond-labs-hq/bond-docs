---
title: FAQ & glossary
---

# Frequently asked questions & glossary

## FAQ

### What is the difference between `bond-orchestrator`, `Bond`, `bond` and `hc`?

- **`bond-orchestrator`** is the background engine (npm package `@bond-labs-hq/bond-orchestrator`): manages ticket queues, Docker containers, verification and host-side pushes.
- **`Bond`** (`bond-app`) is the desktop application: displays the Kanban board, settings wizard and live run terminals.
- **`bond`** is the CLI that prepares repositories (`.bond/bond.toml`), translates configs across the 7 agents and coordinates teams (`bond team`), hubs and decision records both locally and inside runs.
- **`hc`** (`herdr-core`) is the terminal multiplexer linking each container to **Bond** without SSH or open ports.

### Why does every run get its own Docker container?

For safe, reproducible parallelism. Runs never collide on the same working tree, developer SDKs and toolchains stay cleanly packaged in `bond-app-runner:p5`, and deleting a run removes its container, network and volume without leaving host clutter.

### Do my GitHub or agent tokens ever enter the Docker image?

No. Credentials stay on your host in `~/.bond-app` (`0600`) and enter running containers **strictly over `stdin`** after startup (never in `Dockerfile`, CLI args or `docker -e`). Note that inside the run git holds your GitHub credential behind a credential helper (a `0600` file), so agents can `git push` just like you would. `bond-app pr` delivery is done by the orchestrator from a clean clone, and the PR is opened from the host.

### What is the difference between the old `bond-app` command and today's?

Previously `@jmanuelcorral/bond-app` was the host orchestrator CLI. Now the host CLI is `bond-orchestrator` and **Bond** (`bond-app`) is the desktop app. **Inside each run container**, an internal `bond-app` binary remains so agents can talk back to the orchestrator (`bond-app pr`, `bond-app ask`, `bond-app loop`).

### Can I run devcontainers or `docker compose` inside a run?

Yes. Keep **"Docker in run"** checked when creating the ticket (enabled by default) and make sure the `docker` tool group is ticked under **Settings → Image**. Those runs start an isolated `dockerd` with an anonymous `/var/lib/docker` volume — the host Docker socket is never mounted.

### Can I use local models (Ollama, LM Studio or a custom gateway)?

Yes. Declare your OpenAI-compatible gateway once via `bond models` (or **Settings → Agents → pi → "Load from provider"**) and `bond` provisions `pi`, `opencode`, `Crush` and `bond run copilot`. If running multiple agents in parallel against a small local server, check whether your gateway serializes requests to avoid `429` errors.

### What happens if an agent runs out of budget or context?

You can set a per-ticket timeout and USD cap under *Options*. For local or session continuity, `bond budget` tracks remaining headroom, `bond summary` builds a deterministic session recap and `bond handoff` ranks candidate agents to continue.

---

## Glossary

**Bond (`bond-app`)**
: Desktop app (fork of `herdr-app`) shipping the `bond` layout, seven `bond-*` mods and `bond-light` / `bond-dark` themes.

**Bondify**
: Automatically running `bond init` on a repository that lacks `.bond/bond.toml` before starting a run's agent.

**Catalog (`bond catalog`)**
: Shared repository with `catalog.toml` distributing team skills, commands and MCP servers pinned by commit in `.bond/lock.json`.

**Decision memory (`[decisions]`)**
: Git-tracked decision records in `docs/decisions/*.md` managed by `bond decisions`, with `proposed`/`accepted`/`rejected`/`superseded` states and `Agent:`/`Decision:` commit trailers.

**`gru` and minions**
: Naming convention in `bond`: `gru` is the lead orchestrator agent (`t1`); delegated teammates (`t2`, `t3`…) take free minion names (`kevin`, `stuart`…).

**`hc` (`herdr-core`)**
: Agent-aware terminal multiplexer. Each run registers as an ephemeral machine `bond-<run>` over `docker exec`.

**Hub (`hub.toml`)**
: Coordinator git repository grouping multiple repositories (as submodules or symlinks) to work on cross-repo vertical branches.

**Loop mode (`bond-app loop`)**
: Supervised review iteration cycle inside a run where `bond-orchestrator` tracks rounds and pauses on `needs-human`.

**Run**
: A single execution of a ticket in its own isolated Docker container and `hc` machine.

**Runner image (`bond-app-runner:p5`)**
: Local Docker image containing `hc`, `herdr`, `bond`, selected agents and the tool groups chosen in Settings → Image.

**Ticket**
: Board item in `bond-board` (manual, GitHub, Jira or open PR/branch) holding story, repo/hub, agent and verification commands.

**Worktree**
: Additional git working directory (`git worktree`) checked out on a separate branch so parallel agents never overwrite each other's files.

---
title: The orchestrator
---

# The orchestrator

bond-orchestrator is the product: a local service that turns tickets into agent
runs. This page describes it in detail; installation lives in
[Getting started](/en/getting-started).

## The idea

You write a ticket — by hand, from a GitHub or Jira issue, or starting from a PR or a
remote branch— and drop it on the board. The orchestrator:

1. Creates an isolated **Docker container** per run (runner image, `runner` user, no
   host volumes and no published ports).
2. Clones the ticket's repo (or mounts the whole **hub**: `hub.toml`, one worktree
   and one agent per repo) and launches the agent with the ticket story.
3. Registers the container as an **hc** (herdr-core) machine, so you watch and drive
   the agent's session from Bond without SSH or inbound network.
4. When the work is done, it **delivers**: verifies, commits, pushes the
   `feat/<ticket>` branch and opens the PR. The token never reaches the container.

It assumes a single-user machine: the API listens on loopback only and the credential
lives in `~/.bond-app/token` (0600).

## The board

`bond-board` organizes cards in five columns. Each internal run state maps like this:

| Column | Run states | What's happening |
| --- | --- | --- |
| **Ready** | ready, queued, analyzing | Ticket created, queued, or its hub is being analyzed. |
| **Running** | running, verifying | The agent works or the verification commands run. |
| **Waiting** | waiting, blocked | It waits for an answer from you (or the run is blocked). |
| **Finished** | finished, pr_ready | Work done: inspect the console, request delivery, or delete the card. |
| **Error** | failed | Unrecoverable failure: container, timeout, budget or push/PR. |

### New ticket: what · where · who

The "New ticket" dialog has three blocks:

- **What**: the story source — manual, a GitHub issue or a Jira issue (with "Assigned
  to me" or free search). The issue fills the title and story, still editable.
- **Where**: the repo, separate from the source. The list mixes favorites, recent
  repos, your Azure DevOps organization's repos and GitHub search. If the repo has a
  `hub.toml` at its root, intake detects it as a **hub** and the ticket carries one
  agent per repo of the session.
- **Who**: the agent and the model. Under "Options": bondify (`bond init`
  automatically when the repo isn't bondified), Docker in the run (on by default, for
  devcontainers), timeout, USD cap and the **container's memory** (whole GiB, 2–64;
  empty = the orchestrator's). Memory changes later from the card's «⋯» menu, and with
  a live run it applies on the fly without a restart.

You can also create a ticket from an **open PR or a remote branch** (GitHub or Azure
Repos): the ticket works on that branch and delivers against its destination.

### Hub runs

If the ticket belongs to a hub (or a list of 2+ repos), the run mounts the hub in
`/workspace/hub`, **analyzes** the session (unreadable repos, missing branches,
missing agents…) and, if something is missing, goes **Blocked** with the diagnosis and
an "Approve fixes" button for whatever has an automatic fix. With the hub complete it
launches `bond team`: one worktree and one agent per repo.

### Delivery and deletion

- **Deliver…** (or `bond-app pr` inside the run): verifies the ticket's commands,
  commits what the agent left, pushes **only** the ticket branch to the ticket's repo
  and opens the PR through the GitHub API. If verification fails, the run goes back to
  Running with the error so the agent retries.
- **Delete…**: stops and removes the container, the network, the hc machine and the
  worktrees. If the remote branch isn't integrated into the base yet, it warns and
  asks for confirmation.

## Agents

In Settings → Agents you choose between **pi**, **Claude Code**, **Codex**,
**Copilot** and **Antigravity (agy)**. Each with its own login from the dialog:

- **pi**: model configuration with "Load from provider".
- **claude**: `claude setup-token` — a one-year token from your subscription,
  inference only. Without a session the run stays Blocked, saying so.
- **codex**: your ChatGPT account; login comes back to your own machine only
  (`127.0.0.1:1455`), without publishing ports.
- **copilot**: `copilot login --device-code` (code at github.com/login/device).
- **agy**: Google OAuth; if the token expires mid-run, the run goes to Blocked with
  the warning.

Credentials are stored in the orchestrator (SQLite database, 0600) and **reach each
run over stdin**: they never travel through `docker -e`, arguments or the image.
Inside the run, agents can delegate: `bond team` and the delegation skills launch
minions as extra hc terminals of the run's machine (hc manages terminals; the
orchestrator only sees them via `hc ls`).

### GitHub

In Settings → GitHub, "Use my gh session" reuses `gh auth token` (if gh isn't logged
in, it opens `gh auth login --web`), or paste a PAT with `repo` (and `workflow` if
runs touch workflows). Launching a run never asks for a token: it uses the one you
stored, which enters the container over stdin.

## The runner image

Runs execute in the `bond-app-runner:p5` image, which carries hc, herdr, bond, the
connected agents and a tool catalog:

- **By default**: essentials (ripgrep, fd, jq, make, build-essential…), search
  (ast-grep, shellcheck) and shell (zsh, fzf, bat, delta, starship).
- **Optional**: python (uv), go, rust, java, dotnet, js (pnpm, yarn, bun), db, cloud
  and docker (Docker-in-Docker for devcontainers).

In Settings → Image you tick groups with their approximate size and "Rebuild" applies
the selection; while it builds, a bar shows the current step. If the recipe changed
(new orchestrator version), the image shows as stale until you rebuild.

## Services and startup

`setup` installs the orchestrator as a **user service**: `systemd --user` on Linux
(`~/.config/systemd/user/bond-orchestrator.service`), `launchd` on macOS (logs in
`~/.bond-app/orchestrator.log`) or a scheduled task at login on Windows. Bond is the
frontend: clicking a card of a live run opens that hc machine's space in Bond, with
the orchestrator as the first tab.

## Command reference

| Command | What it does |
| --- | --- |
| `bond-orchestrator setup` | Idempotent installer: requirements, Bond, hc, bond, orchestrator, token, service and first open of Bond. `--yes`, `--no-service`, `--dry-run`. |
| `bond-orchestrator update` | Updates orchestrator and bond, restarts the service and warns if the image is stale. |
| `bond-orchestrator start` | Runs the orchestrator in the foreground (127.0.0.1:6969 by default). |
| `bond-orchestrator open` | Opens Bond if it isn't open. |
| `bond-orchestrator status` | Orchestrator and Bond window status (`--json`). |
| `bond-orchestrator doctor` | Diagnoses requirements without changing anything (`--json`). |
| `bond-orchestrator service <action>` | `status`, `install`, `start`, `stop`, `restart`, `uninstall` of the user service. |
| `bond-orchestrator clean` | Removes orphan containers, volumes, networks and captures. |
| `bond-orchestrator uninstall` | Removes the service and what older versions left; `--purge` also removes `~/.bond-app`. |
| `bond-orchestrator diagnose` | Packages logs and state without secrets (`--issue` opens an issue). |

The default data directory is `~/.bond-app` (set `BOND_APP_DATA_DIR` to change it).

## Security

- The API listens on **loopback** only; the per-install credential lives in
  `~/.bond-app/token` (0600).
- GitHub and agent credentials enter containers **over stdin**, never in the
  environment, arguments or the image.
- The delivery push is done by the orchestrator from a clean host repo, holding the
  token; the agent never sees it.
- It assumes a **single-user** host: if the orchestrator ever moved to a multi-user
  host, the token and loopback model would have to be revisited.
---
title: The orchestrator
---

# The orchestrator

`bond-orchestrator` is the local service that turns tickets into isolated agent runs. Everything runs on your machine without an external server: the HTTP API binds strictly to `127.0.0.1:6969`, authenticated by `~/.bond-app/token` (`0600`).

## From ticket to PR

1. **Container isolation**: each run launches a fresh Docker container from `bond-app-runner:p5` as user `runner`, with no host volume mounts and no published ports.
2. **Clone & setup**: clones the ticket repository (or mounts the entire hub under `/workspace/hub`). When *bondify* is enabled and `.bond/bond.toml` is missing, it runs `bond init --yes` automatically.
3. **`hc` registration**: registers the container as an `hc` machine (`bond-<run>`) over `docker exec`, streaming live terminals into **Bond** without SSH.
4. **Clean delivery**: on `bond-app pr`, the orchestrator runs verification commands, commits the work, pushes **only** the ticket branch from a clean clone (no agent hooks or config) and opens the PR via the provider API from the host.

::: tip Containerless (Dockerless)
Since bond-orchestrator 0.7 a ticket can run **without Docker**, in a folder on your host
(or in its own clone under `~/.bond-app/runs/<run>`), with your usual agent and logins. The
card carries the «Dockerless» chip. Details in [what's new](/en/novedades).
:::

::: tip See it running
The [visual tour](/en/recorrido) shows all of this with screenshots and videos of real
runs: creating a ticket, a run, a hub with one agent per repo, and the agents.
:::

## The board (`bond-board`)

A ticket with outstanding prerequisites waits for the relevant deliveries to be accepted. Accepting a delivery makes eligible tickets ready. You choose when to launch them. Select **Map** to see dependencies across repositories. The board search covers every page.

![The ticket board in Bond 1.5](/media/bond-15-board.png)

| Column | Run states (`RunState`) | What's happening |
| --- | --- | --- |
| **Ready** | `ready`, `queued`, `analyzing` | Ticket created, queued for startup or analyzing a hub session. |
| **Running** | `running`, `verifying` | Agent (or team) actively working, or verification commands running. |
| **Waiting** | `waiting`, `blocked` | Agent needs your reply (`waiting`), or run is blocked (`blocked`: incomplete hub, expired token, verification failure limit). |
| **Finished** | `finished`, `pr_ready` | Marked as finished (**"Finished…"** in the "⋯" menu) or PR opened. Inspect terminals or delete the card. |
| **Failed** | `failed` | Unrecoverable failure: container crash, timeout, budget exhausted or push/PR error. The column only shows up when it has cards. |

### New ticket: What · Where · Who

- **What (story source)**: manual input, a **GitHub issue** or **Jira Cloud** ("Assigned to me" or free search; Atlassian Document Format is converted to plain text automatically).
- **Where (repository or hub)**: favorites (`★`), recent repos (`↺`), configured Azure DevOps projects and GitHub search. If the root contains `hub.toml`, intake auto-detects **hub** mode (you can switch it back to "Treat as normal repo").
- **Who (agent & options)**: primary agent and model; under *Options*: bondify (`bond init`), **Docker in run** (enabled by default for devcontainers), timeout in minutes, USD budget cap, the **container's memory** (whole GiB, 2–64; empty = the orchestrator's) and team engine. Memory changes later from the card's «⋯» menu and, with a live run, applies on the fly without a restart.

::: tip Tickets from an open PR or remote branch
Paste an open PR URL or remote branch (GitHub or Azure Repos). The orchestrator resolves `head` and `base`, works directly on that branch and delivers via fast-forward push linked to the existing PR (fork PRs and closed/merged PRs are rejected).
:::

<Clip name="alta-ticket" caption="From a GitHub issue to a ticket in Ready." />

### Hub runs

For a hub (or a list of 2+ repositories), the run mounts the hub at `/workspace/hub` and performs an initial `analyzing` pass:

- Checks repo accessibility, base branches and configured agents.
- If anything is missing, moves to **Waiting** (`blocked`, `hub_incomplete`) with a structured diagnosis and an **"Approve fixes"** button for automated remedies.
- Once healthy, starts a single session: **gru**, the hub agent, with the story and the list of repos. Opening one agent per repo costs tokens, so gru runs `bond team` (one shared vertical branch, one worktree and one agent per repository) only when you ask. With the `herdr` team engine under *Options* the team opens right away.

<Clip name="hub-equipo" caption="gru opens the team when you ask: kevin and stuart, one per repo, in panels. Video sped up." />

The [visual tour](/en/recorrido#hub-mode-one-agent-per-repo) follows a hub end to end:
detection at intake, analysis, the team and the tabs and panels modes.

### Delivery and card deletion

- **Delivery** (`bond-app pr` inside the run; ask the agent for it):
  1. Runs `verify_commands` as `runner`. Below the consecutive failure limit (default 3), failures return the run to **Running** with command output so the agent can fix them; hitting the limit moves the run to **Waiting** (`verification_failed`).
  2. Commits pending changes on `feat/<ticket>`.
  3. Pushes the branch from the host and opens the PR on GitHub or Azure Repos.
- **Finished…** ("⋯" menu): moves the card to **Finished**; the container and session stay alive to read terminals or open shells.
- **Delete…**: stops and removes container, network, `hc` machine and worktrees. In **Finished**, checks whether the remote branch was merged into base and warns before deleting unmerged remote work.

## Commands inside a run (`bond-app`)

Inside the container there is no desktop GUI; instead agents use `bond-app`, talking to the orchestrator over a locked-down channel (`docker exec` + FIFO `/var/run/bond-app/pr.fifo` with a per-run 256-bit token):

| In-run command | Purpose |
| --- | --- |
| `bond-app pr` | Triggers verification, commit, host-side push and PR creation for the current run. |
| `bond-app ask "<question>"` | Sends a teammate's question up to the lead agent (`gru`). |
| `bond-app answer <n> "<text>"` | Reply from `gru` to teammate question `#n`. |
| `bond-app loop submit <sha> "<evidence>"` | Development submits a commit for review. |
| `bond-app loop review approve <sha> "<evidence>"` | The reviewer approves the exact commit. Use `changes` to request corrections. |
| `bond-app loop next --progress yes\|no "<summary>"` | **Free mode only.** Closes one review iteration in loop mode. |
| `bond-app loop needs-human "<reason>"` | Pauses the loop and moves the run to **Waiting** requesting human help (e.g., SSO login or product decision). |
| `bond-app loop finish --result pass\|fail --report <path>` | **Free mode only.** Ends the loop with pass or fail status. |

## Agents, credentials and shared browser

Under **Settings → Agents**, connect only the agents you use:

![Settings → Agents: pi, claude, codex, copilot and agy](/media/ajustes-agentes.webp)

- **pi**: visual provider/model picker via **"Load from provider"** (orchestrator proxies `/models` without storing keys in the browser) plus optional prompt-suggestion model (`supi`).
- **Claude Code (`claude`)**: uses `claude setup-token` (one-year inference-only token, avoiding single-use refresh token collisions across parallel runs).
- **Codex (`codex`)**: ChatGPT account; OAuth callback returns strictly to `127.0.0.1:1455` on your own machine without publishing container ports.
- **Copilot (`copilot`)**: device-code flow (`github.com/login/device`).
- **Antigravity (`agy`)**: Google OAuth (OOB flow); if the token expires mid-run, the supervisor catches it and pauses the run in **Waiting** (`blocked`) so you can renew it. On successful completion, refresh token rotations are synced back.

### Integrations: GitHub, Azure Repos and Jira

- **GitHub**: "Use my gh session" reads `gh auth token` or opens `gh auth login --web`.
- **Azure DevOps**: organization + PAT for cloning, pushing and opening PRs on Azure Repos. With "Available to run agents" enabled, agents receive `AZURE_DEVOPS_ORG_URL`, `AZURE_DEVOPS_PAT` and `AZURE_DEVOPS_EXT_PAT`.
- **Jira Cloud**: site URL, email and API token verified via `/rest/api/3/myself` (exposing `JIRA_URL`, `JIRA_USERNAME` and `JIRA_API_TOKEN` only when enabled for agents).

### Shared host browser relay

When enabled on a ticket, the orchestrator exposes a browser relay to the host browser with zero firewall holes: each agent opens its own tab, screenshots appear in `~/capturas` and downloads in `~/descargas` (both read-only). If a site asks for login/MFA/CAPTCHA, the agent leaves the tab open and asks you to sign in directly on your screen.

## The runner image (`bond-app-runner:p5`)

Contains `hc`, `herdr`, `bond`, selected agents and modular tool groups configured in **Settings → Image** (plus up to 30 extra Debian packages via `--apt-extra`):

![Settings → Image](/media/ajustes-imagen.webp)

| Group | Included tools | Default | Approx. size |
| --- | --- | --- | --- |
| `esenciales` | `ripgrep`, `fd`, `jq`, `yq`, `tree`, `less`, `sqlite3`, `make`, `build-essential`, `python3` + `venv` | Yes | ~480 MB |
| `busqueda` | `ast-grep`, `shellcheck` | Yes | ~60 MB |
| `shell` | `zsh` + Oh My Zsh, `fzf`, `bat`, `delta`, `starship` (for the Shell button; agents still run `bash`) | Yes | ~80 MB |
| `python` | `uv` | No | ~45 MB |
| `go` | Pinned Go toolchain | No | ~250 MB |
| `rust` | `rustup` + stable toolchain (minimal profile) | No | ~600 MB |
| `java` | Temurin 21 + Maven | No | ~400 MB |
| `dotnet` | .NET SDK | No | ~750 MB |
| `js` | `pnpm`, `yarn`, `bun` | No | ~100 MB |
| `db` | `postgresql-client`, `redis-tools` | No | ~30 MB |
| `cloud` | `azure-cli`, `kubectl`, `terraform` | No | ~1200 MB |
| `docker` | `docker-ce`, `buildx`, `compose` and devcontainers CLI (`BOND_DIND=1`) | No | ~450 MB |
| `contexto` | `rtk` OSS (shell output filter hook) and `headroom` (context compression MCP + local proxy for pi) | No | ~1020 MB |

The image carries a recipe fingerprint label (`dev.bond-app.recipe`) and `/opt/runner-agents`. Whenever an update changes the recipe or you change selections, Bond flags the image as **stale** until you click **"Rebuild"**.

## User services

`setup` configures the orchestrator as a user service:

- **Linux**: `systemd --user` unit at `~/.config/systemd/user/bond-orchestrator.service`.
- **macOS**: `launchd` agent (`io.github.bond-labs-hq.orchestrator`), logs at `~/.bond-app/orchestrator.log`.
- **Windows**: login scheduled task.

Control it anytime with `bond-orchestrator service status|start|stop|restart|install|uninstall`.

## Security

- **Loopback only**: the HTTP server refuses to bind to non-loopback interfaces (`127.0.0.1`, `localhost` or `::1`).
- **`0600` local token**: 256-bit random token at `~/.bond-app/token`.
- **Zero secrets in image or Docker env**: credentials enter strictly via `stdin` after container start (`~/.config/bond-app/agent-env.d/*.env` with mode `0600`), never via `docker -e` or CLI flags.
- **Git inside the run**: git holds your GitHub (or Azure) credential in `~/.config/bond-app/git-credentials.d/<host>` (`0600`) behind a credential helper, and agents push just like you would. The credential arrives over `stdin`, never through the image or environment. `bond-app pr` delivery keeps its checks: only the ticket branch, fast-forward, no `.github/workflows` changes.
- **Single-user host model**: designed for an individual developer's machine; multi-user hosts would require isolating loopback and token storage.
- **Docker in run**: tickets requesting devcontainer support run `--privileged` with an isolated anonymous `/var/lib/docker` volume (the host Docker socket is never mounted).

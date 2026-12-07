---
title: CLI & configuration reference
---

# CLI & configuration reference

Complete command reference for **`bond-orchestrator`** (`0.5.0`) and **`bond`** (`1.18.0`), file locations and environment variables.

## `bond-orchestrator` CLI

| Command | Main options | What it does |
| --- | --- | --- |
| `bond-orchestrator setup` | `--yes`, `--no-service`, `--dry-run`, `--port`, `--host`, `--data-dir`, `--home`, `--image` | Idempotent installer: checks Node and Docker, installs Bond, `hc` and `bond`, initializes `~/.bond-app`, installs user service and opens Bond. |
| `bond-orchestrator update` | `--dry-run`, `--port`, `--host`, `--data-dir`, `--home`, `--image` | Updates `bond-orchestrator` and `bond` via npm, restarts user service and warns if the runner image recipe changed. |
| `bond-orchestrator start` | `--port`, `--host`, `--data-dir`, `--as-service` | Runs the orchestrator in the foreground (loopback interfaces only; default `127.0.0.1:6969`). |
| `bond-orchestrator open` | `--home`, `--timeout <ms>` | Opens Bond on the `bond` layout if not already open. |
| `bond-orchestrator status` | `--port`, `--host`, `--data-dir`, `--home`, `--json` | Reports orchestrator and Bond window status (exits `0` if running or with `--json`, `1` if stopped). |
| `bond-orchestrator doctor` | `--port`, `--host`, `--data-dir`, `--home`, `--image`, `--json` | Diagnoses Node, Docker, Bond, `hc`, `bond`, optional `gh`, token, service and runner image with per-platform fixes. |
| `bond-orchestrator service <action>` | `status\|install\|start\|stop\|restart\|uninstall`, `--image`, `--name`, `--json` | Manages the user service (`systemd --user`, `launchd` or Windows scheduled task). |
| `bond-orchestrator clean` | `-n`/`--dry-run`, `--images`, `--all-instances`, `--json` | Removes orphaned containers, volumes, networks and captures from closed runs. |
| `bond-orchestrator uninstall` | `--purge`, `--yes`, `--dry-run`, `--data-dir`, `--home` | Removes user service and old `herdr-app` leftovers. Keeps `~/.bond-app` unless `--purge` is passed. |
| `bond-orchestrator diagnose` | `--out <zip>`, `--issue`, `--yes`, `--data-dir`, `--home` | Zips logs, `doctor`, versions and recent runs with secrets redacted (`--issue` opens a GitHub issue). |

## `bond` CLI (`1.18.0`)

### Machine & models

| Command | What it does |
| --- | --- |
| `bond setup` | Configures language (`--lang es\|en`), Herdr (`--herdr-config`), model endpoints (Ollama, LM Studio, OpenAI-compatible), agents, pi suggestions (`--no-suggestions`) and global instructions `~/.bond/AGENTS.md`. |
| `bond doctor` | Audits Node, Herdr, `pi`, `agy`, plugins, git filters, `rg`/`fd`/`ast-grep`/`jq`, MCPs (`--quick` skips slow checks), models, suggestions, catalogs, hub and decisions. |
| `bond models <subcmd>` | `init`, `list`, `probe`, `sync` (`--agent`, `--dry-run`, `--check`) and `path` for the global registry in `~/.bond/config.toml`. |
| `bond run <agent>` | Launches an agent with its model environment variables injected (e.g. `bond run copilot` for BYOK). |
| `bond key <endpoint>` | Prints the key stored in `~/.bond/keys/<endpoint>` (`0600`) for agent use. |
| `bond update` | Updates `bond` to the latest release (`--skip vX.Y.Z` supported). |
| `bond migrate` | Migrates legacy 0.7 / pre-1.11 global configs. |

### Repository, hubs, catalogs & decisions

| Command | What it does |
| --- | --- |
| `bond init` | Sets up `.bond/bond.toml`, `AGENTS.md` and per-agent native config (`--agents`, `--default`, `--mcp`, `--skills`, `--commands`, `--yes`, `--list`, `--dry-run`). |
| `bond sync` | Regenerates agent configs from `.bond/bond.toml` (`--dry-run`, `--check` for CI, `--force` saves `.bak`). |
| `bond hub [subcmd]` | Manages multi-repo `hub.toml` sessions: `init`, `add`, `sync`, `pull`, `bump`, `exec -- <cmd>`, `check [--fix]`. |
| `bond catalog <subcmd>` | Creates and consumes shared catalogs: `create`, `check`, `add`, `list`, `update`, `remove`, `clean`. |
| `bond decisions [subcmd]` | Decision memory: lists by default, `add`, `accept`, `endorse`, `reject`, `supersede`, `show`, `runs`, `check`, `migrate`. |

### Daily workstation & teams

| Command | What it does |
| --- | --- |
| `bond` | Without a subcommand, runs `bond app` if `default_command = "app"`, or `bond tui` if `"tui"` / `"dev"`. |
| `bond app` | Opens **Bond** and runs `bond-orchestrator` in the foreground (`--port`, `--host`, `--data-dir`, `--home`). |
| `bond tui` / `bond dev` | Opens the Herdr workstation (`--agent`, `--worktree`, `--base`, `--shell`, `--direction`, `--ratio`, `--label`, `--no-agent`, `--no-attach`, `--no-focus`). |
| `bond team` | Orchestrates parallel branches or vertical hub branches: `<branch[:agent]>...`, `status`, `prompt`, `collect`, `clean`. |
| `bond status` | Lists live agents in Herdr (`--json`). |
| `bond sessions` | Lists recent `pi` sessions with the exact resume command (`--here`, `--live`, `-n`, `--json`). |
| `bond budget` | Checks context/budget headroom over the last 7 days. |
| `bond summary` | Generates a deterministic Markdown summary of the last `pi`, `claude`, `codex` or `agy` session (`-n N`). |
| `bond handoff` | Ranks handoff candidates and prints the exact continuation command without running it automatically (`--from`, `--tail N`). |
| `bond logo` | Prints the terminal logo. |

## File locations

### On the host (orchestrator & Bond)

| Path | Contents |
| --- | --- |
| `~/.bond-app/bond-app.sqlite` | SQLite database for board, tickets, runs and credentials (`0600`). |
| `~/.bond-app/token` | Local 256-bit API token (`0600`) used by Bond against `127.0.0.1:6969`. |
| `~/.bond-app/orchestrator.log` | Service logs on macOS (Linux uses `systemd --user` / `journald`). |
| `~/.config/bond-app/` | **Bond** desktop app configuration and state. |

### On the host (`bond` global & per-repo)

| Path | Contents |
| --- | --- |
| `~/.bond/config.toml` | Selected agents, default agent, `default_command`, language, icons and model providers. |
| `~/.bond/keys/<endpoint>` | Model gateway API keys (`0600`). |
| `~/.bond/AGENTS.md` | Your global personal instructions synced to every agent. |
| `~/.bond/hubs.toml` | Global hub registry linking local clones back to their hub. |
| `~/.bond/catalogs/` | Local cache of git-pinned external catalogs. |
| `~/.bond/events/` | Daily budget events (`YYYY-MM-DD.jsonl`, pruned after 7 days). |
| `<repo>/.bond/bond.toml` | Repo declaration of agents, MCPs, skills, commands, catalogs and `[decisions]`. |
| `<repo>/.bond/lock.json` | Exact commit pinned for each external git catalog. |
| `<repo>/.bond/manifest.json` | Inventory of files generated by `bond sync`. |

## Key environment variables

| Variable | Read by | Purpose |
| --- | --- | --- |
| `BOND_APP_PORT` / `BOND_APP_HOST` | `bond-orchestrator` | Override port (default `6969`) or loopback bind address (`127.0.0.1`). |
| `BOND_APP_DATA_DIR` | `bond-orchestrator` | Override data directory (default `~/.bond-app`). |
| `BOND_APP_DB_PATH` | `bond-orchestrator` | Explicit SQLite database path (or `:memory:` for tests). |
| `RUNNER_IMAGE` | `bond-orchestrator` | Runner Docker image name (default `bond-app-runner:p5`). |
| `BOND_APP_CPUS` / `BOND_APP_MEMORY` / `BOND_APP_PIDS_LIMIT` | `bond-orchestrator` | Per-container resource caps (defaults `2`, `2g`, `200`). |
| `BOND_APP_AGENT_COMMAND` | `bond-orchestrator` | JSON array overriding the run's agent command (e.g. `'["bash"]'` for stub testing). |
| `BOND_APP_AUTO_RELAUNCH` | `bond-orchestrator` | Set `0` to disable automatic handoff relaunch on full `pi` context. |
| `BOND_APP_UPDATE_CHECK` | `bond-orchestrator` | Set `0` to disable daily npm version checks. |
| `BOND_APP` | `bond` inside run | `1` signals running inside an orchestrator container (selects `hc` engine). |
| `BOND_HOME` | `bond` CLI | Override global directory (default `~/.bond`). |
| `BOND_TEAM_ENGINE` | `bond team` | Force `hc` or `herdr`. |
| `BOND_TEAM_NO_TABLE` | `bond team` | `1` suppresses the live table when creating a team. |
| `BOND_ICONS` | `bond` CLI | Force icon style (`nerd`, `unicode`, `emoji`). |
| `BOND_DECISION_AGENT` | `bond decisions` | Manually override authorship when recording decisions. |

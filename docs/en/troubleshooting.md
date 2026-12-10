---
title: Troubleshooting
---

# Troubleshooting

When a run refuses to start or stalls, begin with an automated diagnostic check before editing files by hand.

## First, run diagnostics

```sh
bond-orchestrator doctor   # orchestrator requirements with exact per-platform fixes
bond doctor                # global bond install, agents, MCPs, catalogs, hub & decisions
```

Both exit `1` on mandatory check failures and print the exact remedy for Linux, macOS or Windows (`bond doctor --quick` skips slow network/MCP checks).

To bundle a redacted diagnostic archive (orchestrator and Bond logs, `doctor` output, versions and recent runs):

```sh
bond-orchestrator diagnose --issue
```

## Run fails to start or stays Blocked

The card in **Bond** explains the exact cause:

- **Missing GitHub credential**: launching a run is rejected without a stored GitHub token. Open **Settings → GitHub → "Use my gh session"** (or paste a PAT).
- **Agent missing session or expired token**: `claude`, `codex`, `copilot` and `agy` require login in **Settings → Agents → "Connect"**. If an `agy` or `claude` token expires mid-run, the supervisor moves the card to **Waiting** (`blocked`) so you can renew it.
- **Docker in run missing from image**: tickets enable "Docker in run" by default. If your image was built without the `docker` group, tick `docker` under **Settings → Image** and click **"Rebuild"**.
- **Incomplete hub (`hub_incomplete`)**: hub analysis detected unreadable repos, missing base branches or unconfigured agents. The card shows the diagnosis and **"Approve fixes…"** for automated remedies.

## Run stays in Waiting

- **Failed verification (`verification_failed`)**: `verify_commands` failed 3 consecutive times. Check command output on the card and click **"Unlock…"** or fix the commands.
- **Agent exited**: if the lead agent process exited unexpectedly, the orchestrator moves the run to **Waiting**, relaunches it in a fresh terminal and notifies you.
- **Human input in loop (`needs-human`)**: the agent paused the loop asking for a shared browser SSO login or a product decision; sign in or reply and unlock the card.

## Docker and resources

- **`setup` fails on Docker**: Docker must work without `sudo` (on Linux run `sudo usermod -aG docker $USER` and re-login; on macOS/Windows start Docker Desktop).
- **Orphaned containers after a crash**: `bond-orchestrator clean` (inspect first with `--dry-run`) removes dangling containers, networks and volumes.
- **Container resource limits**: tune defaults via `BOND_APP_CPUS`, `BOND_APP_MEMORY` and `BOND_APP_PIDS_LIMIT`.

## Installation, ports and local workstation

- **`bond` came from Homebrew or a loose binary**: `setup` and `update` won't remove it automatically; uninstall it as instructed so npm manages `@bond-labs-hq/bond`.
- **Old `bond-app` CLI still responds on host**: `setup` uninstalls `@jmanuelcorral/bond-app` and `@jmanuelcorral/bond`; if it still resolves, check `which -a bond-app` in your `PATH`.
- **Port `6969` already in use**: `bond-orchestrator start --port <port>` changes the listen port (note that Bond's built-in mods query `127.0.0.1:6969` by default).
- **Image marked stale**: `runner/` changed after an update or `/opt/runner-agents` is missing a selected group/agent. Click **"Rebuild"** in **Settings → Image**.
- **Agent stuck as `unknown` in local Herdr**: inspect `bond status`, `herdr status` and `herdr agent explain <pane>`; usually `bond setup` restores the missing integration.

## Where to file issues

Each piece tracks issues in its own GitHub repository:

- [bond-orchestrator/issues](https://github.com/bond-labs-hq/bond-orchestrator/issues)
- [bond/issues](https://github.com/bond-labs-hq/bond/issues)
- [bond-app/issues](https://github.com/bond-labs-hq/bond-app/issues)

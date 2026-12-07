---
title: Troubleshooting
---

# Troubleshooting

## First, a diagnosis

```sh
bond-orchestrator doctor   # orchestrator requirements, with the per-platform fix
bond doctor                # the bond installation and everything outside it
```

Both exit 1 on failure and give the exact fix for your platform. To report a problem:
`bond-orchestrator diagnose --issue` (packages logs, versions and recent runs without
secrets, and opens an issue).

## The run doesn't start or stays Blocked

The card says why. The most common:

- **No gh credential**: launching a run is rejected without a GitHub token.
  Settings → GitHub → "Use my gh session" (or paste a PAT).
- **Agent without a session**: claude, codex, copilot and agy need their login in
  Settings → Agents ("Connect"). Without it the run stays Blocked with the exact
  warning.
- **Docker in the run without the image**: if the ticket asks for Docker (default)
  and the image lacks the `docker` group, the run blocks. "Rebuild" from Settings →
  Image.
- **Incomplete hub** (`hub_incomplete`): the hub analysis found unreadable repos,
  missing branches or missing agents. The card shows the diagnosis; "Approve fixes…"
  applies the automatic ones and "Unlock…" retries.

## The run stays in Waiting

- **Failed verification**: the ticket's verification commands hit the retry limit;
  look at the output on the card and fix or unlock.
- **The agent exited**: the orchestrator relaunches it in a new terminal and tells
  you; if the agent was asking something, answer from the run's console.

## Docker

- `setup` requires Docker **usable without `sudo`**: if it fails, add your user to
  the `docker` group (Linux) or start Docker Desktop (macOS/Windows).
- Runs publish no ports and mount no host socket; the ones that asked for "Docker in
  the run" start their own isolated dockerd.

## Installation

- **`bond` comes from Homebrew or a loose binary**: `setup` and `update` don't touch
  it; remove it (the warning says how) and let npm manage `@bond-labs-hq/bond`.
- **Old packages left behind**: `setup` uninstalls `@jmanuelcorral/bond-app` and
  `@jmanuelcorral/bond`; if the host `bond-app` command still answers, check your
  `PATH`.
- **Port 6969 is taken**: the orchestrator listens on `127.0.0.1:6969` by default;
  `bond-orchestrator start --port <port>` changes it (the board doesn't follow a
  non-default port).
- **The image shows as stale**: the recipe changed with the last update; "Rebuild"
  from Settings → Image.

## Where do I ask?

Each piece's issues live in its repo in the organization:
[bond-orchestrator](https://github.com/bond-labs-hq/bond-orchestrator/issues),
[bond](https://github.com/bond-labs-hq/bond/issues) and
[bond-app](https://github.com/bond-labs-hq/bond-app/issues).
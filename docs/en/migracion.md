---
title: Migration
---

# Migration: from the old version to bond-orchestrator

If you had the previous version installed — the orchestrator as
`@jmanuelcorral/bond-app` (command `bond-app`) and the CLI as `@jmanuelcorral/bond`—
this guide explains how the new installation takes over. The product changed its name
and its shape: the orchestrator is now **`@bond-labs-hq/bond-orchestrator`** and its
interface is **Bond**, the desktop app.

## What to do

One step. The installer handles the rest:

```sh
npx -y @bond-labs-hq/bond-orchestrator@latest setup
```

## What `setup` does with your old installation

1. **Keeps your data**: `~/.bond-app` (board, runs, database), its token and the
   `BOND_APP_*` variables stay where they were; your tickets and history are waiting.
2. **Removes the old npm packages**: uninstalls `@jmanuelcorral/bond-app` (its
   `bond-app` command shadowed Bond's) and `@jmanuelcorral/bond` (both shipped the new
   `bond` command). If your `bond` came from Homebrew or a loose binary, `setup` stops
   and says how to remove it: the CLI is npm-only.
3. **Replaces the service**: the `bond-app` service becomes `bond-orchestrator`.
4. **Cleans up herdr-app leftovers**: removes only what previous versions installed
   with their own marker (`bond-*` mods, the app's own layout and themes, and the
   optional "bond" launcher). Nothing edited or foreign is touched; Bond now ships its
   layout, mods and themes.
5. **Installs or updates Bond and hc** if missing or below the minimum (Bond ≥ 1.0.0
   and hc ≥ 0.1.17), verifying the checksums of their manifests.

## After migrating

- **Rebuild the runner image** (Settings → Image → "Rebuild"): the recipe changed with
  the new version, and the image stays flagged as stale until you rebuild.
- Reconnect the agents that need login (Settings → Agents): credentials are stored
  where they were, but check each row says "connected".
- The `bond-app` command **inside each run** stays: it's what the agent uses to
  request delivery and the loop (`bond-app pr`, `bond-app loop`). What disappeared is
  the host-level `bond-app` command: that is now Bond, the desktop app.

## If something breaks

`bond-orchestrator doctor` diagnoses the installation without modifying anything and
gives the exact fix for your platform. To report a problem:
`bond-orchestrator diagnose --issue`.
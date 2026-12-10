---
title: Hubs, catalogs and decisions
---

# Multi-repo hubs, catalogs and decision memory

Beyond single repositories, `bond` and `bond-orchestrator` include three building blocks for real teams: **hubs** (multi-repo coordination), **catalogs** (shared skills, commands and MCPs) and **decision memory** (auditable git records).

## Multi-repo hubs (`hub.toml`)

When a feature touches frontend, backend and shared libraries together, you don't need to merge them into an artificial monorepo. A **hub** is an operations git repository that groups them while keeping every repo's history and remotes intact.

```text
my-hub/
├── hub.toml              # Session declaration (name, base branch, repos, link mode)
├── AGENTS.md             # Instructions with generated <!-- bond:hub --> block
├── .bond/
│   ├── bond.toml         # Hub agents and skills
│   └── hub.local.toml    # Machine-local symlink paths (.gitignored)
├── repos/
│   ├── frontend/         # Git submodule or symlink to a local clone
│   └── backend/          # Git submodule or symlink to a local clone
└── docs/
    ├── plans/            # Cross-repo phased plans
    └── decisions/        # Hub decision memory (optional)
```

### Link modes in `hub.toml`

- **`submodule`**: best for sharing the hub across your team via git remote; `bond-orchestrator` can clone and analyze submodule hubs directly inside isolated runs.
- **`symlink`**: best locally when pointing at clones you already have on disk (on Windows, falls back to directory junctions when symlink privileges aren't available). Machine-specific paths live in `.bond/hub.local.toml`.

### Working with `bond hub`

| Command | What it does |
| --- | --- |
| `bond hub` | Prints the session table: repos, link mode, current branch, dirty state and `↑`/`↓` commits vs remote (offline, using local refs). |
| `bond hub init [dir]` | Creates a new hub or turns an existing repo into one and imports repositories. |
| `bond hub add <url\|path>` | Adds a repo as submodule or local link (`--description` documents its role in `hub.toml`). |
| `bond hub sync` | Reconciles disk state with `hub.toml` and updates `~/.bond/hubs.toml`. |
| `bond hub pull` | Fast-forwards base branches of the hub and its repos without touching active working trees. |
| `bond hub bump` | Updates submodule pointers to their base branches and commits in the hub (no push). |
| `bond hub exec -- <cmd>` | Runs a command across the hub and each repo in order (continues on failure and returns the highest exit code). |
| `bond hub check [--fix]` | Audits the session (`ok`, `warn`, `fail`) and applies automatic fixes with `--fix`. |

### Vertical branches and hub runs

In a hub, `bond team feat/login` works **vertically**:

1. Creates `feat/login` on the hub (without a worktree or agent on the hub itself) and opens **one worktree and one agent per repository** in the session (or the subset given via `--repos front,back`), all on the same `feat/login` branch.
2. Enforces **one open vertical branch at a time** to prevent cross-repo conflicts.
3. In **bond-orchestrator**, selecting a repo with `hub.toml` in "New ticket" mounts the hub at `/workspace/hub`, runs an initial `analyzing` check and, if repos or branches are missing (`hub_incomplete`), moves to **Waiting** (`blocked`) with a diagnosis and **"Approve fixes"**. Once healthy, gru (the hub agent) starts and opens the team with `bond team` only when you ask.

## Team catalogs (`bond catalog`)

Share custom skills, commands and internal MCP servers across repositories with git-pinned revisions.

```text
team-skills/
├── catalog.toml               # Catalog name and per-skill metadata (summary, default)
├── skills/<name>/SKILL.md     # Strict YAML frontmatter: name (matches folder) and description
├── commands/<name>.md         # Description frontmatter; supports $ARGUMENTS, $1…
└── mcps/<name>.json           # command/args/env or url/headers; secrets via ${VAR} only
```

### Core commands

```sh
# Inside the catalog repository
bond catalog create --name team
bond catalog check                  # CI-friendly: exits 1 on missing descriptions or literal secrets

# Inside any consuming project
bond catalog add https://github.com/acme/team-skills --ref v1
bond catalog list
bond catalog update team
bond catalog remove team
bond catalog clean                  # prunes ~/.bond/catalogs except commits pinned by this repo
```

- **Pinned in `.bond/lock.json`**: `bond sync` (and `bond sync --check` in CI) always uses the exact locked commit; only `add` or `update` advances it after showing incoming/changed MCP servers for confirmation.
- **Name collision rules**: a team catalog skill overrides a built-in `bond` skill of the same name (reference the built-in one with `"bond:<name>"`). If two team catalogs define the same name, `bond sync` asks for `"catalog:name"`.

## Decision memory (`bond decisions`)

Enable versioned architectural decision records in any repository by adding `[decisions]` to `.bond/bond.toml` (defaults to `dir = "docs/decisions"`).

- **One file per decision (`YYYY-MM-DD-slug.md`)**: there is no shared index file (`README.md` only documents the format), so parallel branches never clash when recording decisions.
- **Tool-written only**: `bond decisions add` (or pi's `record_decision` tool) computes the id, resolves authorship (`agent:<kind>/<name>` inside Herdr/`hc`, `user` outside), links branch and `HEAD`, and writes Markdown with *Context*, *Decision*, *Rejected alternatives* and *Consequences*.
- **States and approval**: agent-recorded decisions start as `proposed` unless the user already approved them (`--confirmed-by "..."`). Only the user can `accept`, `reject` or `supersede`; in loop mode the lead can endorse teammates' proposals via `bond decisions endorse`.

```sh
bond decisions                              # list records (--status, --agent, --json)
bond decisions add --title "..." --context "..." --decision "..." --alternatives "..."
bond decisions accept <id> --confirmed-by "approved during review"
bond decisions runs                         # delegated runs logged in docs/decisions/runs/
bond decisions check                        # audits frontmatter, duplicates, trailers and self-accepts
```

Commits implementing a recorded decision carry git trailers:

```text
Agent: pi/gru
Decision: 2026-12-07-my-decision
```

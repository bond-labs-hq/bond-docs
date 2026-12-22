---
title: Workstation, teams and loops
---

# Workstation, teams and loops

Both inside a `bond-orchestrator` run and directly in your local terminal, `bond` uses the same model: one lead agent that orchestrates (**`gru`**) and, when work can run in parallel, delegated teammates (**minions**) working in isolated branches and worktrees.

## Opening the workstation with `bond`

From a repository root on your machine (or inside a container):

```sh
bond                        # opens bond app (when default_command = "app") or your TUI workstation
bond tui                    # opens the Herdr TUI workstation (alias: bond dev)
bond tui --agent claude     # pick another repo agent for this session
bond tui --worktree feat/x  # open a git worktree for feat/x under its own label
bond tui --shell            # open a shell alongside the agent (60% agent / 40% shell)
```

What `bond tui` (formerly `bond dev`) does on launch:

1. If `.bond/bond.toml` is missing, prompts to run `bond init`.
2. If `bond.toml` changed since the last sync, runs `bond sync` while leaving hand-edited files untouched.
3. Resolves the agent: `--agent` → `default_agent` from `.bond/bond.toml` → default agent from `bond setup`.
4. If the `bond:<repo>` workspace already exists in Herdr, focuses it instead of duplicating it. When creating a new one, names the lead agent **`gru`** (or `gru-2`, `gru-3` if others are open).

### Useful `bond tui` / `bond dev` options

| Option | Effect |
| --- | --- |
| `-a`, `--agent <agent>` | Override the default agent. |
| `-w`, `--worktree <branch>` | Create or open a worktree for that branch (`-b`, `--base <ref>` sets its base). |
| `--shell` | Open a shell pane beside the agent (`-d right\|down`, `-r 0.1-0.9`). |
| `-l`, `--label <text>` | Custom Herdr workspace label. |
| `--no-agent` | Open a plain shell without starting an agent. |
| `--no-attach` / `--no-focus` | Start in the background without attaching or switching focus. |
| `-- <args…>` | Pass extra flags directly to the agent (e.g. `-- --model ...`). |

## Parallel teams (`bond team`)

When a task splits cleanly into independent branches (or crosses repositories in a hub), `bond team` opens one worktree and one agent per branch:

```sh
bond team . feat/auth feat/api:claude
bond team prompt feat/auth "implement the JWT middleware with tests"
bond team prompt feat/api  "add the GET /v1/health endpoint"
bond team status --watch
bond team collect feat/auth
bond team clean --delete-branch
```

### Inside a run (`BOND_APP=1`) vs local host

- **Inside a `bond-orchestrator` run**: the runner image exports `BOND_APP=1`. With that variable (or `--engine hc`), `bond team` spawns each delegate as a new terminal inside the run's `hc` machine (`t2`, `t3`… named after the first free minion: `kevin`, `stuart`, `bob`…). Bond's **Agents** panel picks them up automatically via `hc ls`.
- **On your local host**: under the default engine (`herdr`), `bond team` arranges panes in Herdr (up to 4 in your current tab, overflow into new tabs, or `--tabs` / `--same-tab` / `--workspaces`) and opens a live status table (`--no-table` skips it).

### `bond team` subcommands

| Subcommand | Purpose |
| --- | --- |
| `bond team [repo] <branch[:agent]>...` | Creates one worktree and launches one agent per branch. In a hub, takes a single vertical branch (`bond team feat/x`). |
| `bond team status [repo]` | Shows per-branch status (`--watch` opens live table; `--json` for scripts; `<branch>` prints one untruncated row). |
| `bond team prompt <branch> "<task>"` | Sends the assignment to that branch's agent (`--wait`, `--timeout <ms>`). When `[decisions]` is enabled, logs the run in `docs/decisions/runs/` (`--no-record` skips). |
| `bond team collect <branch>` | Captures the agent's final reply from its session or trimmed pane into the run record. |
| `bond team clean [repo] [branch...]` | Removes worktrees; with `--delete-branch` deletes branches already merged into base (`--dry-run`, `--force`). |

::: tip Live table icons
`bond team status` renders icons according to `[ui] icons` in `~/.bond/config.toml` (`nerd`, `unicode`, or `emoji`, chosen in `bond setup` or overridden with `BOND_ICONS`).
:::

## Loop mode inside a run (`bond-app loop`)

In **Settings → Loop**, choose a coordinator (Gru), developer and reviewer. Each role inherits the ticket agent by default. Choose an agent to enter a model ID or leave it blank for the agent's default. Settings stay on this installation.

![Local roles and the review limit in the Spanish UI](/media/bond-15-team.png)

1. Enable **Loop mode** on a hub or Dockerless ticket. Choose Gru when creating the ticket. Gru coordinates this ticket separately from the global Supervisor.
2. Open **Agents → Start loop**. Keep **Supervised** and choose the ticket story for one phase, or a Markdown plan from `docs/plans/` or `project-docs/plans/`. Use headings such as `### P1 · Import` and specify prerequisites with `- Dependencies: P1.` in the next phase. You can override development and review for this run.
3. Bond opens a development worktree and a fresh review worktree for each round. Changes require a new commit and another review. After three unsuccessful reviews by default, Bond pauses for your input.
4. Bond checks the approved merge before advancing the ticket branch. Add a command such as `npm test` if you want to run the project suite. Without configured commands only Git's diff check runs automatically. Local folders need a Git commit and a separate, available ticket branch.
5. Inspect the evidence in **Agents** or the map. Accept the technical result when ready. Publishing is off by default. Deliver manually from an existing folder. Accepting a ticket delivery is a separate step that unlocks its dependents.

**Free** retains the iteration loop. Gru can use `bond-app loop next` and `bond-app loop finish` there. Both modes support questions with `bond-app ask` and replies with `bond-app answer`. The log lives in `docs/loops/`.

## Sessions, budgets and handoffs

When a long session hits a context limit or provider quota, `bond` provides four tools to hand off cleanly without losing work:

- **`bond sessions [filter]`**: lists recent `pi` sessions (`--here`, `--live`, `--json`) with the exact `cd <dir> && pi --session <id>` command to resume them.
- **`bond budget`**: reads local events from the last 7 days (`~/.bond/events/`) and reports each agent's status: `ok`, `low` (> 80% window), `exhausted` or `unknown`.
- **`bond summary [agent] [-n N]`**: builds a deterministic Markdown summary (no network, no LLM) of the last *N* turns plus current git status, ready to paste.
- **`bond handoff [--from <agent>]`**: when an agent runs out of budget, ranks alternative candidates (`ok → low → unknown → exhausted`), writes the summary under `~/.bond/handoff/` and prints the exact command to continue (`bond` never launches the switch itself).

::: info Automatic relaunch inside runs
Inside `bond-orchestrator`, if a `pi` agent hits a full context window or failed compaction and `BOND_APP_AUTO_RELAUNCH` is not set to `0`, the supervisor can automatically relaunch it with a handoff so the ticket keeps moving.
:::

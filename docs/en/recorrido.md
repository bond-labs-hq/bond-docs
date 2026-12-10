---
title: Visual tour
---

# Visual tour

How you use bond-orchestrator from Bond, end to end: the board, creating a ticket, a
live run, a hub with one agent per repo, and the agents you can connect. Everything on
this page was recorded with **bond-app 1.3.2** and **bond-orchestrator 0.7.2** on three
public demo repos —
[bond-demo-web](https://github.com/bond-labs-hq/bond-demo-web),
[bond-demo-api](https://github.com/bond-labs-hq/bond-demo-api) and the hub that groups
them, [bond-demo-hub](https://github.com/bond-labs-hq/bond-demo-hub)— with **pi** and a
local model. The runs are real: what you see in the consoles was written by the agent.

::: info The app in Spanish
The recordings show Bond in Spanish. The welcome screen has an **English** button that
switches the app's language; the screens are the same.
:::

## The board

![The Bond board with a ticket in each column](/media/kanban.webp)

The board sorts tickets by the state of their run:

| Column (ES / EN) | What's there |
| --- | --- |
| **Listos** / Ready | Tickets you created but haven't launched yet (and queued ones, or ones analyzing their hub). |
| **En curso** / Running | The agent is working (or the verification commands are running). |
| **En espera** / Waiting | The agent needs you: it finished and awaits an answer, or the run is blocked. The card says why. |
| **Terminados** / Finished | Work closed. The container and the session stay alive to inspect them. |
| **Con error** / Failed | Only shows up when it has cards: container failure, timeout, budget or push. |

Each card shows the state, the issue number, the repo and branch, the agent and what
it's doing, and how long it has run. At the top: counters, the ticket and branch search,
**+ New ticket**, **Settings** and the **Agents** panel; at the bottom, the status bar
with the API, the GitHub account, active runs and the Bond and hc versions.

## Creating a ticket

<Clip name="alta-ticket" caption="From a GitHub issue to a ticket in Ready: what, where and who." />

The **New ticket** dialog has three blocks:

1. **What**: the story. Here, a GitHub issue: type `owner/repo` to list that repo's
   issues and pick one. It fills the title and the story (what the agent reads, still
   editable). It can also come from Jira or be written by hand, and the **From a PR**
   tab starts from an existing PR or branch.
2. **Where**: the repo. A GitHub issue preloads its own; otherwise the list mixes
   favorites (★), recent repos, Azure Repos and GitHub search. The base branch is
   optional (the repo's default).
3. **Who**: the agent —**pi**, **claude**, **codex**, **copilot** or **agy**— and the
   model.

The footer sums up the ticket before creating it: issue, repo, agent and the run branch
(`feat/<ticket>`). The ticket lands in **Ready**: it doesn't start until you launch it.

![The intake options, expanded](/media/alta-opciones.webp)

Under **Options** (collapsed):

- **No container (on this computer)**: the run works on your computer, with your HOME and your logins,
  without Docker (no isolation).
- **Set up bond in the repo** (bondify): `bond init` plus its own commit when the repo has no `.bond/`.
- **Docker in the run**: for devcontainers and compose; the container runs privileged.
- **Host browser**: agents browse with a Chrome on this computer.
- **Compress context** (headroom), **Azure login** and **Loop mode** (hubs only).
- **Timeout** (0 = none) and container **memory**.

## Launching a run

<Clip name="lanzar-run" caption="«Launch…» on the card: the ticket moves to Running and gru shows up in the agents panel." />

**Launch…** on the card shows what will happen —the run's cost cap, timeout, agent and
which credential clones the repo (it reaches the container over stdin)— and **Launch
run** starts it: the container is born, the repo is cloned on `feat/<ticket>` and the
agent starts with the story. The **Agents** panel shows the run's orchestrator, **gru**,
and its state.

## Following the agent's session

<Clip name="sesion-run" caption="Click the card: the run's session opens in Bond and you watch the agent work." />

Clicking the card opens the **run session** in the Bond console: one tab per agent,
with the agent's terminal as is. The header carries the branch, **Shell** (a shell in
the container), **VS Code** and the run menu; **←** goes back to the board.

Here pi reads the repo, writes `src/cart.js` with its tests, updates the web page, runs
`npm test` (8 of 8 green) and sums up what it did. When it's done the run moves to
**Waiting** and the panel says **gru needs you**. **Answer →** takes you to its terminal
so you can write to it: another task, a tweak, or "open the PR".

![The menu of a running card](/media/tarjeta-menu.webp)

The card's **⋯** menu has the rest: open the session, a container shell, open it in VS
Code, the run's artifacts, open a web port, **Finished…** (moves it to Finished without
stopping the container), copy the `docker exec`, update the container, its memory,
cancel the run and delete the ticket.

## Hub mode: one agent per repo

A **hub** is a repo that groups others in its `hub.toml` (here, the shop's API and web).
A ticket on a hub works across all its repos on the same branch.

![Intake detects the hub](/media/alta-hub.webp)

In the dialog you pick a hub like any repo: if it has a `hub.toml`, the dialog shows
**Hub detected** and the ticket goes in hub mode. **Treat it as a plain repo**
keeps it a plain repo.

![Default options of a hub ticket](/media/alta-hub-opciones.webp)

A hub ticket comes with more options ticked by default (Docker, host browser, context
compression and loop mode) and picks the **team engine**: native panes (hc) or the
classic herdr TUI.

<Clip name="hub-lanzar" caption="On launch, the run mounts the hub, analyzes it (bond hub check) and starts." />

On launch, the run mounts the hub and its repos in the container and **analyzes** it: it
checks that every repo is readable, that the bases exist and that nothing the story
needs is missing. With gaps, the run stays in **Waiting** (blocked) with the diagnosis
and **Approve fixes…** for whatever has an automatic fix. Here the card says
`bond hub check · analysis: ready` (in Spanish, *análisis: listo*) and the run starts.

A hub run starts **only the leader, gru**, in the hub. gru can do the work itself (it
switches to the run branch in each repo it touches) or split it with `bond team`, one
agent per repo in its own worktree, **but only when you ask**: it never opens agents on
its own.

<Clip name="hub-equipo" caption="gru offers two paths; when you ask for the team, kevin and stuart appear, one per repo. Video sped up." />

In the demo, gru reviews both repos, sums up what the story implies and asks whether to
do it itself or open the team. We pick **option 2** (open the team) and **kevin** (the
API) and **stuart** (the web) appear: the delegates, taking the first free "minion".
gru hands them the story and waits for their work with `hc wait`.

![Three agents in panels](/media/hub-paneles.webp)

The **Agents** panel has two modes per run:

- **Tabs** (default): one tab per agent, gru first.
- **Panels**: a single tab split into up to four agents (2×2, gru top left).

Hiding an agent (the crossed-out eye) parks it without killing it: it stays alive and
comes back with «Sincronizar Terminal» (sync terminal). Closing its tab, instead, ends its terminal.

![The team is done](/media/hub-terminado.webp)

When the delegates finish (**done** in the panel), gru reviews what they deliver and
sums up the result per repo; the run goes back to **Waiting** until your next message.

## The agents

![Settings → Agents](/media/ajustes-agentes.webp)

bond-orchestrator launches five coding agents. Each one is connected once in
**Settings → Agents**, and its credential reaches every run over stdin (never in the
image, `docker -e` or arguments):

| Agent | How it connects |
| --- | --- |
| **pi** | **Configure**: your providers and models (also your own OpenAI-compatible servers, like this demo's local model). |
| **claude** (Claude Code) | **Connect**: `claude setup-token`, a one-year token from your subscription, inference only. |
| **codex** | **Connect**: your ChatGPT account; the login comes back to your own computer. |
| **copilot** (Copilot CLI) | **Connect**: a device code at github.com/login/device. |
| **agy** (Antigravity) | **Connect**: Google OAuth. |

An agent without credentials is flagged ("no credential"); if a ticket asks for it, its
run is blocked with the warning. In the dialog, the **Who** block picks each ticket's
agent.

## The runner image

![Settings → Image](/media/ajustes-imagen.webp)

Container runs use the runner image, which carries hc, bond and the agents. In
**Settings → Image** you choose the tool groups (essentials, search, shell and optional
SDKs such as Python, Go, Rust, Java, .NET or Docker), each with its size and whether it
is already in the image, and **Rebuild** applies the selection.

## The PR

A run's work lives on its `feat/<ticket>` branch. To turn it into a PR, ask the agent
(for instance, "Open the PR" in its terminal):

- With `bond-app pr`, the orchestrator delivers on its own: it runs the ticket's
  verification commands, commits, pushes **only** the ticket branch from a clean repo
  and opens the PR.
- Inside the run there are no push restrictions: the agent can also push and open the
  PR itself with your GitHub credential, as you would.

This demo's cart ticket ended in a real PR:
[bond-demo-web#3](https://github.com/bond-labs-hq/bond-demo-web/pull/3). Afterwards,
**Finished…** in the card menu moves it to **Finished**.

## Try the demo yourself

The three demo repos are public and keep their issues open:

- [bond-demo-web](https://github.com/bond-labs-hq/bond-demo-web/issues): a cart with the
  total, and dark mode.
- [bond-demo-api](https://github.com/bond-labs-hq/bond-demo-api/issues): filter by
  category.
- [bond-demo-hub](https://github.com/bond-labs-hq/bond-demo-hub/issues): product search
  in the API and the web (hub mode).

Fork them, create a ticket from one of their issues and launch it with whichever agent
you have connected.

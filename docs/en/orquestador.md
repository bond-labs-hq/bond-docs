# The orchestrator

The product: bond-orchestrator, the local run orchestrator. This page grows in phase P2 of
the plan; its structure is fixed here.

## Planned content

1. **Model**: ticket → run → hub Docker container; one agent per repo; local API on
   loopback with a per-install token (`~/.bond-app/token`).
2. **Board**: Ready, Running, Waiting, Finished and Error columns; filters and counters.
3. **Runs**: the life of a run (start, console, reconciliation, cancel), delegates inside
   the run and delivery by branch.
4. **Settings and wizard**: orchestrator, agents and credentials, GitHub, Azure DevOps and
   Jira, image and advanced mode; `bond-orchestrator service` and supervision from Bond.
5. **Operations**: `bond-orchestrator status`, `doctor` and `update`; install status.
6. **Command reference**.

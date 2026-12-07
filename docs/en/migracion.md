# Migration from the old install

From `@jmanuelcorral/*` (npm, Homebrew or binaries) to the `bond-labs-hq` organization. This
page grows in phase P2 of the plan; its structure is fixed here.

## Planned content

1. **What changes**: new npm packages, the `bond-orchestrator` command, npm-only install.
2. **Steps**: remove the old install, `npx -y @bond-labs-hq/bond-orchestrator@latest
   setup`, and what is kept (`~/.bond`, `~/.bond-app`, token and runs).
3. **The runner image**: why you have to rebuild it.

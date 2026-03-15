# arch-flow

`arch-flow` is a CLI-first project governance system.

It keeps a tool-agnostic governance core as the source of truth, then
generates adapter outputs for AI tools and other consumers.

## Current status

The repository currently contains the initial TypeScript scaffold for:

- core domain models
- project scanning entry points
- adapter entry points
- CLI commands

## Planned commands

- `arch-flow init`
- `arch-flow scan`
- `arch-flow generate-core`
- `arch-flow generate-adapter`
- `arch-flow doctor`

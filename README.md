# Hoard Goblin

A reference vault and project notebook for developers. Save repos, URLs, and visual inspiration with multi-aspect tagging. Keep project continuation notes organized. Bridge to Claude Code sessions via CLI.

## Stack

- **Tauri v2** — desktop shell (Rust backend)
- **React 19** — UI
- **TypeScript** — type safety
- **Vite 7** — build tooling (Rolldown bundler)
- **Tailwind CSS v4** — styling
- **shadcn/ui** — component library
- **SQLite** — local database via Tauri SQL plugin
- **Playwright** — e2e testing
- **Bun** — package manager and script runner

## Development

```bash
# Install dependencies
bun install

# Install Playwright browsers (first time only)
bunx playwright install chromium

# Run in development mode (frontend only)
bun run dev

# Run full Tauri app in development
bun run tauri:dev

# Run tests
bun run test

# Lint and format
bun run check
```

## Project Structure

```
src/
  features/
    vault/          # Reference collection (repos, URLs, aspects)
    notebook/       # Project notes (continuation, scratch, references)
    shared/         # Cross-feature components, hooks, utilities
  components/       # Base UI components (titlebar, frame, shadcn/ui)
  hooks/            # Global hooks
  lib/              # Core utilities (window, shortcuts, updater)
  i18n/             # Internationalization
  pages/            # Top-level page components
src-tauri/
  src/              # Rust backend
  capabilities/     # Tauri permission definitions
tests/              # Playwright e2e tests
```

## Adding shadcn/ui Components

```bash
bunx shadcn@latest add <component-name>
```

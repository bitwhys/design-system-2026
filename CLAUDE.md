# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

```bash
pnpm dev          # Start dev server with HMR
pnpm build        # Type-check then bundle (tsc -b && vite build)
pnpm lint         # ESLint
pnpm preview      # Preview the production build
```

> Always use `pnpm` — `npm` fails on peer dependency conflicts in this project.

## Architecture

This is a **design system explorer** — a Vite + React 19 SPA that documents and previews design tokens and UI components. There is no backend.

### Routing

File-based routing via TanStack Router. Routes live in `src/routes/` and the router tree is auto-generated into `src/routeTree.gen.ts` (do not edit manually). The root redirects `/` → `/colors/gray`. To add a new page, create a file under `src/routes/` and it will be picked up automatically on next dev server start.

### Theming system

The custom theme engine is the most non-obvious part of the codebase:

- **`ThemeProvider`** (`src/components/theme-provider.tsx`) — accepts semantic role props (`gray`, `primary`, `accent`, `supporting`, `radius`, `scaling`) and writes them as `data-*` attributes onto either `<html>` (when `targetRoot` is true) or a wrapper `<div>`. Light/dark mode is stored in `localStorage` under `ds:theme-preference` and applied as a `.dark` / `.light` class.

- **CSS token pipeline** (`src/assets/tokens/`):
  - `scales.css` — all raw Radix color scale values (e.g. `--cyan-9`)
  - `color.css` — maps `data-gray`, `data-primary`, `data-accent`, `data-supporting` attribute values to role variables (e.g. `--gray-*`, `--primary-*`)
  - `radius.css` / `scaling.css` — similar attribute-driven mapping for corner radius and size scaling
  - `tailwind.css` — imports all token files, then re-exports them into the Tailwind v4 `@theme` block as utility-class-compatible custom properties (e.g. `--color-action-solid`, `--color-gray-6`)

- **Semantic aliases** (in `tailwind.css`): raw Radix steps are surfaced through layer/boundary/content/action aliases (e.g. `--action-solid → --primary-9`, `--cnt-primary → --gray-12`). Components should use these aliases, not raw Radix steps.

### Component conventions

- UI primitives live in `src/components/ui/` and are built with Radix UI primitives + `tailwind-variants` (`tv()`) for variant composition. `asChild` / `Slot` pattern is used on interactive primitives to allow polymorphic rendering.
- Layout components (`ExplorerShell`, `PreviewPanel`) live in `src/components/layout/`.
- `cx()` from `src/lib/utils.ts` = `clsx` + `tailwind-merge`. Always use `cx()` instead of template literals for class names.
- The `@/` alias resolves to `src/`.

### Adding a new component route

1. Create `src/components/ui/<name>.tsx` using the `tv()` + Radix pattern from `button.tsx`.
2. Create `src/routes/components/<name>.tsx` with a `PreviewPanel` wrapping a live demo.
3. Add a nav entry in `ExplorerShell` (`src/components/layout/explorer-shell.tsx`).

### Tailwind v4

This project uses **Tailwind v4** via `@tailwindcss/vite`. There is no `tailwind.config.*` file — all theme configuration is done inside the `@theme {}` block in `tailwind.css`. The dark mode variant is declared as `@custom-variant dark (&:where(.dark, .dark *))` to scope dark mode to the `.dark` class rather than `prefers-color-scheme`.

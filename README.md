# create-vite

Bare-minimum React starter. Clone, install, run.

## Stack

- [React 19](https://react.dev/)
- [Vite 6](https://vitejs.dev/)
- [TypeScript](https://www.typescriptlang.org/)
- [Tailwind CSS v4](https://tailwindcss.com/)
- [shadcn/ui](https://ui.shadcn.com/)
- [React Router v7](https://reactrouter.com/)
- [React Hook Form](https://react-hook-form.com/) + [Zod](https://zod.dev/)
- [Biome](https://biomejs.dev/) (linting + formatting)

## Get started

```bash
git clone git@github.com:josephdburdick/create-vite.git my-app
cd my-app
bun install
bun dev
```

## Scripts

| Command | Description |
|---|---|
| `bun dev` | Start dev server |
| `bun build` | Type-check and build for production |
| `bun preview` | Preview production build |
| `bun lint` | Lint with Biome |
| `bun format` | Format all files with Biome |
| `bun check` | Lint + format + fix in one pass |

## Editor setup

VS Code: install the [Biome extension](https://marketplace.visualstudio.com/items?itemName=biomejs.biome) (`.vscode/extensions.json` will prompt you automatically). Format-on-save and import sorting are configured in `.vscode/settings.json`.

JetBrains: install the [Biome plugin](https://plugins.jetbrains.com/plugin/22761-biome).

## Project structure

```
src/
  components/
    ui/        # shadcn/ui components
  pages/       # Route pages
  lib/         # Utility functions (cn, etc.)
  App.tsx
  main.tsx
```

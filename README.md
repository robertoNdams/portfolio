# portfolio

Personal website of Gilles Essoki, built with React, Vite and TypeScript.

## Commands

```sh
npm install
npm run dev      # development server
npm run build    # type check, then build into dist/
npm run preview  # serve dist/ locally
npm run check    # Biome: lint and formatting
npm run format   # Biome: apply fixes
```

## Structure

The site has three pages, each with its own HTML file and entry point:

| Page             | Code                  |
| ---------------- | --------------------- |
| `index.html`     | `src/pages/landing`   |
| `landscape.html` | `src/pages/landscape` |
| `terminal.html`  | `src/pages/terminal`  |

- `src/content`: texts, links, clients, projects and articles. Edit these files to update the site.
- `src/components/sections`: the ten sections, shared by the landscape and terminal pages.
- `src/components/ui`: small shared components.
- `src/styles`: one stylesheet per layer. Their import order in each `main.tsx` matters.
- `public`: files served as they are (the CV).

To add a terminal command, start with `src/pages/terminal/commands.ts`.

## Deployment

Publish the contents of `dist/`, not the repository root: browsers cannot run the `.tsx` sources.
The build uses relative URLs, so it works at a domain root or in a sub-folder.

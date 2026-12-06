# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

@AGENTS.md

## Project state

`hookhub` is a Next.js App Router app (TypeScript, Tailwind v4, daisyUI 5). The MVP main page from `docs/spec.md` is implemented: `app/page.tsx` renders `HookGrid` → `HookCard` → `CategoryBadge` from `data/hooks.ts`. There is no test framework yet. The code is in git, and `origin` is https://github.com/zoliverz/hookhub with `main` as the default branch.

## What we're building

`docs/spec.md` is the MVP spec. Read it before implementing features. In short: a single route (`/`) renders a grid of Claude Code hooks from a static, hand-curated `data/hooks.ts` (types in `types/hook.ts`), as a Server Component with no database, API or client JS. The spec fixes the file layout (`components/<name>/<name>.tsx`, named exports), the grid breakpoints and the acceptance criteria (§9). Everything in §2.2 (search, filters, auth, DB, detail pages) is out of scope.

`.claude/rules/frontend.md` holds the code-style rules for `.tsx` files. It mentions Drizzle and nuqs, but neither is installed and neither is part of the MVP.

## Commands

The package manager is **npm** (`package-lock.json`). Don't switch to bun, yarn or pnpm.

- `npm run dev` starts the dev server on http://localhost:3000 (Turbopack).
- `npm run build` creates a production build. It also type-checks.
- `npm start` serves the production build.
- `npm run lint` runs ESLint 10 (flat config in `eslint.config.mjs`, extending `eslint-config-next` core-web-vitals + typescript).
- No test runner is configured.

Environment: Windows. Node.js was installed via winget (v26 LTS). In an older shell, `node` and `npm` may be missing from PATH until a new terminal is opened.

## Versions and config to be aware of

- **Next.js 16.5 / React 19.3.** These are newer than most training data. As `AGENTS.md` says, check `node_modules/next/dist/docs/` (`app/`, `architecture/`, `index.md`, `llms.txt`) before using any Next.js API.
- `next.config.ts` enables `cacheComponents` and `partialPrefetching`. Cache Components changes the defaults for data fetching and caching, so read the docs on it before writing data-fetching or dynamic code.
- Tailwind v4 runs through the `@tailwindcss/turbopack` loader, which is registered as a Turbopack rule for `*.css` in `next.config.ts`. There is no `tailwind.config.*` or PostCSS config. Theme tokens live in `app/globals.css` (`@import "tailwindcss"` plus an `@theme inline` block mapping CSS variables, including the Geist font variables set in `layout.tsx`).
- Route types are generated: `layout.tsx` uses the global `LayoutProps<"/">` helper, and `tsconfig.json` includes `.next/types` and `.next/dev/types`. Run `next dev` or `next build` once if those types are missing.
- `app/page.tsx` exports `ensureStatic = "navigation"`, so `next build` fails if anything makes `/` render per request. The route should show as `○ (Static)` in the build output.
- **daisyUI 5** is loaded with `@plugin "daisyui";` in `app/globals.css`, using its default `light` and `dark` themes (dark follows `prefers-color-scheme`). daisyUI's `badge-secondary` (both themes) and `badge-primary` (dark) fail WCAG AA contrast for small text, which is why `categoryColors` in `components/category-badge/category-badge.tsx` uses a fixed violet for one category.
- daisyUI's `.link:focus` sets `--tw-outline-style: none`, which silently disables Tailwind's `outline-2` on links. Always pair `focus-visible:outline-2` with `focus-visible:outline-solid` on a `.link`.
- Path alias `@/*` maps to the project root.
- `next dev` rewrites the marked blocks in `AGENTS.md`. Don't hand-edit those blocks.

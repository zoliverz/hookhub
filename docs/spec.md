# HookHub: MVP Specification

**Status:** Draft v0.1
**Last updated:** 2026-12-04

---

## 1. Overview

**HookHub** is a website for discovering and browsing open-source **Claude Code hooks**. Hooks are scattered across many GitHub repositories. HookHub collects them in one place and shows them as a browsable grid, so users can quickly find a hook and open the repository that hosts it.

### 1.1 What is a Claude Code hook?

A hook is a user-defined handler that Claude Code runs automatically at a specific point in its lifecycle. Hooks make behavior deterministic. Instead of hoping the model remembers to format code or avoid dangerous commands, a hook always runs.

- **Events.** Hooks attach to lifecycle events. The most common are:
  - `PreToolUse`: runs before a tool call and can block it.
  - `PostToolUse`: runs after a tool call succeeds.
  - `UserPromptSubmit`: runs when the user submits a prompt.
  - `Notification`: runs when Claude Code sends a notification.
  - `Stop` and `SubagentStop`: run when Claude or a subagent finishes responding.
  - `SessionStart` and `SessionEnd`: run when a session begins or ends.
  - `PreCompact`: runs before context compaction.

  The official docs list about 34 events in total.
- **Handler types:** `command` (a shell script), `http`, `mcp_tool`, `prompt` (an LLM check) and `agent`.
- **Configuration:** hooks are set in `~/.claude/settings.json`, `.claude/settings.json` or `.claude/settings.local.json`. Plugins provide them in `hooks/hooks.json`, and skills or subagents can declare them in frontmatter.
- **Matchers:** a matcher filters which tool a hook applies to, for example `Edit|Write` or `Bash`.

Reference: <https://code.claude.com/docs/en/hooks>

### 1.2 Target users

- Claude Code users looking for ready-made hooks (safety guards, formatters, notifications).
- Hook authors who want their work to be discovered (this is a later phase; see §10).

---

## 2. MVP Scope

### 2.1 Goals

1. Display a curated list of Claude Code hooks on the main page in a **grid layout**.
2. For each hook, show its **name**, **category** and **description**, and a **link to its GitHub repository**.
3. Make the page fast, responsive and accessible.

### 2.2 Non-goals (explicitly out of scope for the MVP)

- User accounts or authentication
- Submitting, editing or rating hooks
- Live syncing with the GitHub API (stars, last commit, etc.)
- Search, filtering or sorting
- Hook detail pages
- Install tooling or copy-paste config generation
- A database or backend API

---

## 3. Data Model

```ts
// types/hook.ts
export type HookCategory =
  | "Safety & Security"
  | "Code Quality & Formatting"
  | "Git & Version Control"
  | "Notifications"
  | "Logging & Observability"
  | "Context & Prompting"
  | "Workflow Automation";

export type HookEvent =
  | "PreToolUse"
  | "PostToolUse"
  | "UserPromptSubmit"
  | "Notification"
  | "Stop"
  | "SubagentStop"
  | "SessionStart"
  | "SessionEnd"
  | "PreCompact"
  | "ConfigChange";

export interface Hook {
  /** Unique, URL-safe slug, e.g. "block-dangerous-commands" */
  id: string;
  /** Display name */
  name: string;
  /** One category from the fixed list */
  category: HookCategory;
  /** Short description, ideally ≤ 160 characters */
  description: string;
  /** Link to the GitHub repository (or folder inside it) hosting the hook */
  repoUrl: string;

  // Optional, shown on the card when present
  /** Claude Code event(s) the hook attaches to */
  events?: HookEvent[];
  /** GitHub owner / author handle */
  author?: string;
}
```

**Required fields (MVP):** `id`, `name`, `category`, `description`, `repoUrl`.

### 3.1 Validation rules

- `id` is unique across the dataset and uses kebab-case.
- `repoUrl` starts with `https://github.com/`.
- `description` is plain text, non-empty, and ideally 160 characters or fewer.
- `category` is one of the values in `HookCategory`. TypeScript enforces this at build time.

---

## 4. Categories

Categories describe **what a hook does**, not which event it uses. Many hooks use the same event for very different purposes. For example, `PreToolUse` is used both for safety guards and for context injection. The event is kept as a separate, optional field.

| Category | Typical purpose | Common events |
|---|---|---|
| Safety & Security | Block destructive commands, protect secrets and files | `PreToolUse` |
| Code Quality & Formatting | Run formatters, linters and tests after edits | `PostToolUse` |
| Git & Version Control | Git guardrails, auto-staging, branch protection | `PreToolUse`, `PostToolUse` |
| Notifications | Desktop, Slack or sound alerts when Claude needs input or finishes | `Notification`, `Stop` |
| Logging & Observability | Session logs, audit trails, metrics | `SessionStart`, `PostToolUse`, `SessionEnd` |
| Context & Prompting | Inject context, validate or enrich prompts | `UserPromptSubmit`, `SessionStart` |
| Workflow Automation | Spawn limits, config watching, other automation | various |

---

## 5. Data Source

For the MVP, hooks are stored in a **static, hand-curated TypeScript file** in the repo. There is no database or external API.

- Location: `data/hooks.ts`, which exports `hooks: Hook[]`.
- To add a hook, open a pull request that edits this file.

### 5.1 Seed data

The initial dataset is listed below. All URLs must be checked by hand before launch. Where a collection repo hosts several hooks, link to the specific hook's folder once its path is confirmed.

| id | name | category | description | repoUrl | events |
|---|---|---|---|---|---|
| block-dangerous-commands | Block Dangerous Commands | Safety & Security | Blocks destructive shell commands like `rm -rf ~`, fork bombs, `curl \| sh` and force-push to main. | https://github.com/karanb192/claude-code-hooks | PreToolUse |
| protect-secrets | Protect Secrets | Safety & Security | Prevents Claude from reading, modifying or exfiltrating sensitive files such as `.env` and keys. | https://github.com/karanb192/claude-code-hooks | PreToolUse |
| claude-code-safety-net | Claude Code Safety Net | Safety & Security | CLI hook that catches destructive git and filesystem commands before they run. | https://github.com/kenryu42/claude-code-safety-net | PreToolUse |
| gryph | Gryph | Safety & Security | Enforces YAML-defined policy rules on agent actions and logs events for auditing. | https://github.com/safedep/gryph | PreToolUse |
| git-safety | Git Safety | Git & Version Control | Branch-aware git guardrails with protection against destructive `gh` operations. | https://github.com/karanb192/claude-code-hooks | PreToolUse |
| auto-stage | Auto Stage | Git & Version Control | Automatically `git add`s files that Claude edits or creates. | https://github.com/karanb192/claude-code-hooks | PostToolUse |
| protect-tests | Protect Tests | Code Quality & Formatting | Blocks Claude from deleting or skipping tests to make a build pass. | https://github.com/karanb192/claude-code-hooks | PreToolUse |
| format-code | Format Code | Code Quality & Formatting | Runs ruff or prettier automatically after every file edit. | https://github.com/karanb192/claude-code-hooks | PostToolUse |
| notify-permission | Notify on Permission | Notifications | Sends a Slack alert when Claude is waiting for your input or approval. | https://github.com/karanb192/claude-code-hooks | Notification |
| session-logger | Session Logger | Logging & Observability | Writes a Markdown log of each session: prompts, tool calls and outcomes. | https://github.com/karanb192/claude-code-hooks | SessionStart, PostToolUse, SessionEnd |
| config-watch | Config Watch | Workflow Automation | Surfaces or blocks configuration changes made mid-session. | https://github.com/karanb192/claude-code-hooks | ConfigChange |
| subagent-spawn-cap | Subagent Spawn Cap | Workflow Automation | Enforces a per-session budget on how many subagents Claude can spawn. | https://github.com/karanb192/claude-code-hooks | PreToolUse |

Further collections to curate from:

- <https://github.com/CodyLunders/claude-code-hooks-library>
- <https://github.com/ithiria894/awesome-claude-code-hooks>
- <https://github.com/yurukusa/claude-code-hooks>
- <https://github.com/normful/claude-code-curated-hooks>
- <https://github.com/hesreallyhim/awesome-claude-code>

---

## 6. Pages & UI

### 6.1 Routes

| Route | Description |
|---|---|
| `/` | Main page with a header, the hook grid and a footer |

### 6.2 Main page layout

```
┌──────────────────────────────────────────────────────────┐
│  🪝 HookHub                                              │
│  Discover open-source hooks for Claude Code              │
├──────────────────────────────────────────────────────────┤
│  12 hooks                                                │
│ ┌──────────────┐ ┌──────────────┐ ┌──────────────┐       │
│ │ Name         │ │ Name         │ │ Name         │       │
│ │ [Category]   │ │ [Category]   │ │ [Category]   │       │
│ │ Description… │ │ Description… │ │ Description… │       │
│ │ PreToolUse   │ │ PostToolUse  │ │ Notification │       │
│ │ GitHub →     │ │ GitHub →     │ │ GitHub →     │       │
│ └──────────────┘ └──────────────┘ └──────────────┘       │
│  …                                                       │
├──────────────────────────────────────────────────────────┤
│  Footer: what are hooks? (link to docs) · GitHub repo    │
└──────────────────────────────────────────────────────────┘
```

### 6.3 Grid

The grid is responsive:

| Viewport | Columns |
|---|---|
| < 640px (mobile) | 1 |
| ≥ 640px (`sm`) | 2 |
| ≥ 1024px (`lg`) | 3 |
| ≥ 1280px (`xl`) | 4 |

Spacing is consistent (e.g. `gap-6`), and cards in a row have equal height.

### 6.4 Hook card

Each card contains, in order:

1. **Name**: a heading (`<h2>`), semibold.
2. **Category badge**: a daisyUI `badge` with a distinct color per category. The colors come from a `categoryColors` map, not an enum.
3. **Description**: cut off after 3 lines (`line-clamp-3`).
4. **Events** (optional): small monospace tags, e.g. `PreToolUse`.
5. **Link**: "View on GitHub →" pointing to `repoUrl`, with `target="_blank"` and `rel="noopener noreferrer"`.

Other card behavior:

- **Hover and focus:** a subtle border or shadow change and a visible focus ring.
- **Hooks are shown in data-file order.** The MVP has no sorting.

### 6.5 States

- **Empty state:** if `hooks` is empty, show "No hooks yet. Check back soon." instead of the grid.
- **Dark mode:** follows `prefers-color-scheme`, using the existing CSS variables in `app/globals.css`.

---

## 7. Technical Approach

- **Stack:** Next.js 16.5 (App Router), React 19.3, TypeScript, Tailwind CSS v4, and **daisyUI** for components (`card`, `badge`, `btn`), as set in `.claude/rules/frontend.md`. daisyUI isn't installed yet, so add it with `npm install -D daisyui` and `@plugin "daisyui";` in `app/globals.css`.
- **Package manager:** npm, following `.claude/rules/frontend.md`.
- **Rendering:** `app/page.tsx` is a **Server Component** that imports `hooks` from `data/hooks.ts` and renders the grid. The MVP needs no client-side JavaScript.
- **Caching:** the data is static and bundled at build time, so the page should render fully statically. `cacheComponents` is enabled in `next.config.ts`. Check the Cache Components docs in `node_modules/next/dist/docs/` to confirm the page stays static.
- **Proposed file structure:**

  ```
  app/
    layout.tsx          # update metadata (title, description)
    page.tsx            # header + HookGrid
  components/
    hook-card/hook-card.tsx         # named export HookCard
    hook-grid/hook-grid.tsx         # named export HookGrid
    category-badge/category-badge.tsx
  data/
    hooks.ts            # seed data (Hook[])
  types/
    hook.ts             # Hook, HookCategory, HookEvent
  ```

- **Path alias:** use `@/` imports, e.g. `import { hooks } from "@/data/hooks"`.
- **Metadata:** set the title to "HookHub: Claude Code Hooks Directory" and add a meaningful description.

---

## 8. Accessibility & Performance

- The grid uses semantic markup: a `<ul>` of `<li>`, each containing an `<article>`.
- Link text is meaningful, or an `aria-label` names the hook, e.g. "View Block Dangerous Commands on GitHub".
- Text and badge colors meet WCAG AA contrast in light and dark mode.
- Every interactive element is reachable by keyboard and has a visible focus state.
- Target a Lighthouse score of 95 or higher for Performance and Accessibility.

---

## 9. Acceptance Criteria

- [ ] Visiting `/` shows every hook from `data/hooks.ts` in a grid.
- [ ] Each card shows name, category, description and a working GitHub link.
- [ ] GitHub links open in a new tab with `rel="noopener noreferrer"`.
- [ ] The grid shows 1, 2, 3 and 4 columns at the breakpoints in §6.3.
- [ ] An empty dataset shows the empty-state message.
- [ ] `npm run build` and `npm run lint` pass with no errors.
- [ ] Template placeholder content is removed from `app/page.tsx` and `app/layout.tsx` metadata.
- [ ] Every seed `repoUrl` has been checked by hand and resolves.

---

## 10. Future Ideas (Post-MVP)

- Filter by category and by event
- Text search across name and description
- GitHub metadata via the API (stars, last updated, license)
- Hook detail pages with an example `settings.json` snippet and install instructions
- Community submissions via a form or a GitHub PR template
- Sorting by popularity, recency or name
- Tags beyond category, e.g. language (bash/python/node) or handler type

---

## 11. References

- Claude Code hooks reference: <https://code.claude.com/docs/en/hooks>
- Claude Code hooks guide: <https://code.claude.com/docs/en/hooks-guide>
- karanb192/claude-code-hooks: <https://github.com/karanb192/claude-code-hooks>
- CodyLunders/claude-code-hooks-library: <https://github.com/CodyLunders/claude-code-hooks-library>
- ithiria894/awesome-claude-code-hooks: <https://github.com/ithiria894/awesome-claude-code-hooks>
- hesreallyhim/awesome-claude-code: <https://github.com/hesreallyhim/awesome-claude-code>
- kenryu42/claude-code-safety-net: <https://github.com/kenryu42/claude-code-safety-net>
- safedep/gryph: <https://github.com/safedep/gryph>

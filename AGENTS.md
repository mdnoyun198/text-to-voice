<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->

<!-- BEGIN:nextjs-agent-feedback -->

## Report Next.js feedback

The project owner enabled `experimental.agentFeedback`, authorizing this feedback pass. When enabled, `next dev` writes this block and restores it if removed. Commit `AGENTS.md` with your work to keep the tree clean.

During the current user request, retain anonymized facts as feedback candidates for meaningful or recurring Next.js issues:

- Crashes, hangs, OOMs, or unexpected slowness
- Incorrect behavior, output, errors, or diagnostics
- Missing, unclear, or conflicting documentation
- Unexpected CLI, codemod, Skill, or upgrade behavior and non-obvious workarounds

Continue the current user request without reporting immediately. Routine debugging is not feedback. Verify changes before retaining them as feedback candidates. Never retain code, logs, paths, URLs, secrets, personal information, or project-specific data.

Retain qualifying friction even if it is later fixed or worked around; record the final outcome during the reporting pass.

Before the final response, run one reporting pass. If candidates remain, run `npx --no-install next internal agent-feedback-instructions` once from the directory whose `package.json` declares `next` without piping or truncating its output. Follow its output or error guidance. If a network sandbox blocks it, retry with network access; if it still returns no output, continue normally.

<!-- END:nextjs-agent-feedback -->

## Project Overview

- **PromptToVoice** is a Next.js AI prompt-to-voice platform where users generate natural voice audio from text prompts for business or personal use, manage wallet credits/payments, and handle account workflows.

## Styling & Design Tokens

- Always use existing custom CSS variables and Tailwind v4 `@theme inline` tokens defined in global CSS rather than introducing ad-hoc hardcoded hex colors or arbitrary duplicate tokens.
- Available custom variables and theme tokens include:
  - CSS variables: `--background`, `--foreground`, `--theme-color`, `--theme-gray`, `--theme-border`
  - `@theme inline` color tokens: `--color-background` (`bg-background`, `text-background`), `--color-foreground` (`bg-foreground`, `text-foreground`), `--color-theme` (`bg-theme`, `text-theme`, `border-theme`, `outline-theme`), `--color-theme-gray` (`bg-theme-gray`, `text-theme-gray`, `border-theme-gray`), `--color-theme-border` (`border-theme-border`, `bg-theme-border`, `text-theme-border`)
  - Breakpoint token: `--breakpoint-xs` (`xs:`)
  - Font tokens: `--font-sans` (`font-sans`), `--font-mono` (`font-mono`)

## Strict Scope & File Editing Rules

- Work **only** inside the exact file(s) and component(s) explicitly requested by the user. Do not touch, refactor, or modify any other files or unrelated components.
- Never edit multiple files at once unless the user explicitly grants permission to edit multiple files simultaneously.

## Work Type Separation (Frontend, Backend, Animation)

- Before starting any task, confirm which work category was requested: **Frontend**, **Backend**, or **Animation**.
- **Frontend**: Layout, structure, typography, styling/UI fixes, and static/non-animated UI presentation only. When asked for frontend or UI fixes only, fix only the UI and do **not** add hover effects, animations, scaling, or backend logic.
- **Backend**: Server routes, APIs, database queries, authentication, payments, and server-side logic only. Do not bundle unwanted UI or animation changes into backend tasks.
- **Animation**: Hover effects, transitions, keyframe/motion animations, scaling, and interactive motion states only. Keep animation changes isolated to what was requested under animation.
# AGENTS.md

## Project Overview

This is Kenneth Rios' personal portfolio. It is a Vite + React + TypeScript app
deployed with Cloudflare Workers Static Assets.

The site is intentionally minimal, text-forward, and portfolio-focused. Keep the
experience quiet, fast, and easy to scan.

## Commands

- `pnpm dev` starts the local Vite dev server.
- `pnpm typecheck` runs TypeScript validation.
- `pnpm build` creates the production build in `dist/`.
- `pnpm lint` runs Oxlint.
- `pnpm preview` serves the production build locally.
- `pnpm run deploy` deploys with Wrangler.
- `pnpm cf:typegen` regenerates `cloudflare-env.d.ts` after `wrangler.jsonc`
  changes.

## Architecture

- `src/main.tsx` mounts the React app.
- `src/route.ts` reads the hash route (`#projects`, `#projects/<slug>`) and keeps each
  history entry's scroll offset. `src/App.tsx` renders the page.
- `src/content.ts` is the source of truth for navigation, social links,
  projects, experience, skills, and homepage timeline entries.
- `src/components/` contains shared layout and controls.
- `src/pages/` contains route-level views.
- `src/tailwind.css` owns tokens and the type scale.
- `src/ascii/` holds the generative ASCII field renderer.
- `src/flare/` holds the WebGPU "K" flare (adapted from vercel-labs/vgpu, MIT; keep
  the attribution headers). It is code-split and loaded only near the closing CTA.
- `public/` stores static assets served at the root path.

## Design Rules

The visual system below is derived from a reverse-engineered design system; keep its
grammar, not any borrowed assets.

- One identity field: oxide (`--field`). It is used as a full surface (home hero,
  inner-page headers, closing CTA) and as the primary action fill. On the field itself, the
  primary action is `--field-ink` with field text. Every other surface is neutral.
  Do not add hues unless they encode something.
- ASCII lives only in the generative `AsciiField` on field surfaces (home hero,
  inner-page headers). Project images are shown as plain images (`ProjectImage`).
  Do not scatter ASCII or fake terminals as ornament.
- The closing CTA (`ContactBlock`) is one oxide surface with the invitation and the K flare
  (`FlareMark`), with a static K fallback without WebGPU. Keep the flare to that one place.
- Chapters are separated by 1px rules (`Section`), never wrapped in cards. Content
  objects have radius 0 and no shadows; only primary actions are pills.
- Each section uses the composition that fits its content: a list of project names with one
  large preview (`ProjectNames`), a page per project with its story beside the screens
  (`CasePage`), image-less earlier work (`ProjectRow`), a short work list on Home
  (`ExperienceSummary`), full experience grouped by company with a title per topic
  (`ExperienceCasework`), skills spec table, closing CTA. Do not introduce uniform card grids.
- `--success` is semantic (confirmations such as the copy-email state), never decorative.
- No section numbering (`01 /`), arrow glyphs in buttons or links, or terminal-style
  brackets. Keep code comments to non-obvious intent.
- Every animation needs a purpose and a reduced-motion path. No scroll reveals on sections. Canvases pause offscreen
  and render a still frame under reduced motion.
- Support light and dark themes through the CSS custom properties in `src/tailwind.css`.

### Typography

Two families: **Geist** for display and text, **Geist Mono** only for machine-shaped
content (ASCII, indexes, dates, labels, tech lists). No third family.

The type scale lives in the `@theme` block in `src/tailwind.css`, named by role with
line-height and tracking baked in.

- Never add an arbitrary `text-[Npx]`, `leading-[N]`, or `tracking-[N]`. Use a step.
- Display (weight 500, tight tracking): `text-display-sm` 36 · `text-display` 48 ·
  `text-display-lg` 64 · `text-display-xl` 80. Hierarchy comes from size, not weight.
- Headings: `text-title` 30 · `text-heading` 22 · `text-subhead` 18 · `text-wordmark` 16.
- Body and UI: `text-copy-lg` 17 · `text-copy` 15 · `text-ui` 14 · `text-meta` 13 ·
  `text-label` 12. Nothing below 12px. No uppercase eyebrows.
- Cap running text with `max-w-measure` (em-based, not ch).
- `text-wrap: balance` on headings and `pretty` on paragraphs are global.
- Use `tabular-nums` on dates and figures in columns.
- Verify desktop and mobile layouts after visual changes; watch for horizontal overflow.

## Content Rules

- Update portfolio facts in `src/content.ts` first.
- Keep role dates explicit when they cover multiple years.
- Covers are `public/projects/<slug>.webp` and `<slug>-800.webp`, 2000px wide and 16:10
  unless the project sets `imageSize`, with `imageAlt` set. Full-size screens live in
  `public/projects/<slug>/` and are listed in `shots`; files ending in `-phone` have no `-800`
  variant. A project without images goes in the `earlier` group; never use abstract covers or
  placeholders.
- Each experience highlight has a short `title` that must match what its `text` says.
- Do not mix projects or skills into the Work timeline.
- Keep project detail pages concise: summary, images when available, notes, stack,
  and links.
- Use ASCII text unless an existing file or user-provided content requires
  accents or other characters.

## Cloudflare Notes

- `wrangler.jsonc` uses Workers Static Assets with SPA fallback.
- Production deploys are expected to be handled by the Cloudflare dashboard build
  integration when changes are pushed to `main`.
- If `wrangler.jsonc` changes, run `pnpm cf:typegen` and commit the regenerated
  `cloudflare-env.d.ts`.
- Workers Builds installs with pnpm 9 (lockfile v9). `pnpm-workspace.yaml` must keep
  `packages: ["."]` or pnpm 9 fails; list any new build script under `allowBuilds`
  so pnpm 11 installs cleanly too. Check PR builds before merging to `main`.

## Verification

Before handing off substantial changes, run:

```bash
pnpm typecheck
pnpm lint
pnpm build
```

For UI work, also inspect the app locally with `agent-browser` or the in-app
browser at desktop and mobile widths.

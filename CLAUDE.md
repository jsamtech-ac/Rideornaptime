# CLAUDE.md

Ride or Naptime (rideornaptime.com) — a content-heavy guide site for visiting
Disneyland with young kids: age-based ride/character verdicts, itineraries,
packing lists, food, and a weekly news roundup.

## Stack

Next.js 14 (App Router) · React 18 · TypeScript (strict) · plain CSS. Package
manager is **npm** (package-lock.json). Deploys to Vercel automatically on push
to `main`.

## Commands (verified)

- `npm run dev` — local dev server on :3000 (not run here).
- `npm run build` — production build. ✅ passes.
- `npm run lint` — `next lint` (ESLint, core-web-vitals + jsx-a11y). ✅ passes clean.
- `npm run qa:types` — `tsc --noEmit` typecheck. ✅ passes.
- `npm run qa:format` — `prettier --check .`. ✅ passes. Use `npm run qa:format:fix` to auto-format.
- `npm run qa` — full pre-push gate (`scripts/qa/run.mjs`): types, lint, format, build, then links/a11y/Lighthouse. The last three (`qa:links`, `qa:a11y`, `qa:lhci`) require a running server on :3000 — not run/verified here.

Tests: **no unit-test runner** (no Jest/Vitest). Only Playwright a11y/E2E in
`tests/qa/a11y.spec.ts`, which needs a live server.

## Layout

- `src/app/` — App Router pages, layouts, route-level `metadata`/`*image` files.
- `src/components/` — flat PascalCase `.tsx` components (incl. `*JsonLd.tsx` SEO schema, `AffiliateLink.tsx`).
- `src/data/` — TS data sources (`rides.ts`, `characters.ts`, `itineraries.ts`).
- `src/lib/` — content loaders/helpers (`content.ts`, `news.ts`, `affiliate.ts`).
- `content/news/posts/*.mdx` — news articles (gray-matter frontmatter); `weekly-news.json` is the ticker.
- `src/app/globals.css` — single global stylesheet.
- `public/` — static images/assets. `scripts/qa/` — QA orchestrator. `tests/qa/` — Playwright specs.

## Conventions & gotchas

- **Do not run `npm run build` while `npm run dev` is running** — it corrupts `.next/` (chunk 404s). Stop dev, `rm -rf .next`, restart.
- Content is file-based: structured TS in `src/data`/`src/lib`, news as MDX. No database.
- Design system is CSS custom properties in `globals.css` (`--sun`, `--sky`, `--space-*`, `--radius-*`); no Tailwind. Fonts via `next/font`.
- Age-keyed data uses `age2/age4/age6/age8` with `Verdict` unions (`'must-do' | 'maybe' | 'skip'`).
- Affiliate links render through the shared `AffiliateLink.tsx` client anchor (used by `AffiliateCTA.tsx` and `TicketsCTA.tsx`): it applies `rel="sponsored nofollow noopener"`, `target="_blank"`, and pushes an `affiliate_click` event to the GTM dataLayer (`affiliate_partner`, `affiliate_placement`, `affiliate_href`, `page_path`). Any new affiliate link must go through `AffiliateLink` so tracking and rel apply. Keep FTC disclosure intact.
- Path alias `@/*` → `src/*`.
- Only env var is `RESEND_API_KEY` (in `.env.local`, uncommitted); GTM/GA IDs are hardcoded in `src/app/layout.tsx`.
- `main` is PR-only; Vercel auto-deploys it. `next.config.js` uses `output: 'standalone'` and redirects www → apex.

## Automation (scheduled, auto-merged)

- Sunday: `.claude/skills/weekly-roundup` publishes the news roundup. Monday: `.claude/skills/content-audit` fact-checks Rides, Characters, Itineraries plus a rotating pair of pages and stamps review dates.
- Both work on `auto/*` branches, open a PR and enable auto-merge. `.github/workflows/content-checks.yml` is the gate: content guard, types, lint, Prettier, build, and Playwright mobile render/a11y checks.
- `scripts/automation/check-content.mjs` (`npm run qa:content`) is the content guard. On `auto/*` branches (or `AUTOMATION=1`) it locks styling/layout/components/config, blocks import/export/class/inline-style changes, caps churn on the protected pages, and requires review-date bumps plus a `content/review-log.json` entry with sources.
- Review dates: `RIDES_LAST_REVIEWED`, `SEASONAL_LAST_REVIEWED`, `HOLIDAYS_LAST_REVIEWED` (content.ts), `CHARACTERS_LAST_REVIEWED` (characters.ts), `ITINERARIES_LAST_REVIEWED` (itineraries.ts; bumping it also moves the git-based "Plan checked" badge), `BLUEY_LAST_REVIEWED` (bluey page).
- Items the automation can't verify go to the "Needs Ashu" GitHub issue.

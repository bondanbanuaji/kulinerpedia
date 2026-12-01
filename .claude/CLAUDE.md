# KulinerPedia — Project Context for AI Agents

## 1. Identity

- **Name:** KulinerPedia
- **Type:** Web-based Decision Support System (DSS)
- **Tagline:** "Discover. Compare. Decide."
- **Goal:** Rank culinary destinations in Purwakarta objectively using MOORA
  (Multi-Objective Optimization on the Basis of Ratio Analysis).
- **Users:** Local residents, tourists, general public. v1.0 is public access
  without mandatory login.
- **Presentation target:** 7 December 2026.
- **Source of truth:** `prdkulinerpedia.md` (PRD + master prompt). Read it before
  changing requirements, data, weights, or algorithms.
- **Team:** Kelompok 2 — Bondan Banuaji (team lead), Hildan Pradita,
  Alia Azizah M., Fariz Hakim (journal & presentation), Faeruz Ahmad P.,
  Andi Sapei (system & Excel validation), per the project brief.

## 2. Current State (verified 1 December 2026)

- Initial setup is complete: Next.js scaffold, Prisma schema/migration/seed,
  navigable static skeleton pages.
- Supabase database connection works locally:
  `prisma migrate deploy` and `prisma db seed` succeeded.
  Database contains 5 criteria and 5 alternatives.
- Supabase Auth helpers were added by a teammate using `@supabase/ssr`.
  Session refresh runs through `src/proxy.ts`. No auth UI exists yet.
- All pages are still **static skeletons**. No page queries Prisma yet.
- **Not implemented:** MOORA engine, alternatives CRUD, calculation history UI.
  Do not claim these are done.
- Check `git status` before assuming sync state. Do not push unless explicitly
  instructed by the user.

## 3. Technology Stack (read from package.json)

| Technology | Version | Role |
| --- | --- | --- |
| Next.js | 16.4.6 | App Router, Server Components, route handlers |
| React | 19.3.0 | UI |
| TypeScript | ^5, strict: true | Type safety |
| Tailwind CSS | 4.3.3 | Styling via `@tailwindcss/turbopack` |
| Prisma ORM | 7.10.1 | Schema, migrations, typed client |
| `@prisma/adapter-pg` | 7.10.1 | PostgreSQL driver adapter |
| `@supabase/ssr` | ^0.12.7 | Browser/server Supabase auth clients |
| `@supabase/supabase-js` | ^2.120.0 | Supabase SDK |
| Supabase PostgreSQL | Target DB | Connection via env vars |
| Vercel | Deployment target | Not deployed in this setup |

Supporting tools: ESLint, `dotenv`, `tsx`. Dependency override: `effect@3.22.5`.
Do not introduce technologies outside this stack without discussion.

## 4. Commands

```bash
npm install              # runs postinstall -> prisma generate
npm run dev              # development server
npm run build            # production build
npm run typecheck        # tsc --noEmit
npm run lint             # eslint
npm run typegen          # generate PageProps / LayoutProps route types

npm run db:generate      # generate Prisma Client into src/generated/prisma
npm run db:deploy        # apply prisma/migrations (production-style)
npm run db:migrate       # create a new dev migration; add -- --name <name>
npm run db:seed          # 5 criteria + 5 alternatives (idempotent)
npm run db:studio        # inspect tables
npm run db:setup         # generate + migrate + seed
```

## 5. Architecture

```text
User browser
  -> Next.js App Router (UI + server logic)
    -> Prisma ORM (@prisma/adapter-pg)
      -> Supabase PostgreSQL

Separate auth path:
  @supabase/ssr browser/server clients -> src/proxy.ts refreshes session cookies

Keep-alive path (prevents Supabase Free auto-pause):
  Vercel Cron (daily) + GitHub Actions (every 6h)
    -> GET /api/keep-alive -> prisma.alternatif.count() -> Supabase
```

- Prisma CLI uses `DIRECT_URL` from `prisma.config.ts`.
- Runtime Prisma Client uses pooled `DATABASE_URL`.
- Supabase Auth uses only `NEXT_PUBLIC_SUPABASE_URL` and
  `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY`; it does not replace DB URLs.
- Never expose a Supabase secret key or service role key to the browser.

## 6. File Map

```text
prisma/
  schema.prisma              # 4 models + enum JenisKriteria
  seed.ts                    # PRD seed data
  migrations/0001_init/      # initial SQL migration
prisma.config.ts             # Prisma 7 CLI config (DIRECT_URL)
vercel.json                  # daily cron -> /api/keep-alive
.github/workflows/
  keep-alive.yml             # 6-hourly GitHub Actions fallback
src/
  app/
    page.tsx                 # homepage
    alternatif/page.tsx      # CRUD skeleton
    kriteria/page.tsx        # criteria info (complete)
    perhitungan/page.tsx     # MOORA formulas + validation reference
    histori/page.tsx         # history skeleton
    histori/[id]/page.tsx    # detail skeleton (Suspense for params)
    api/keep-alive/route.ts  # keep-alive endpoint (CRON_SECRET protected)
    api/                     # reserved for other handlers
    layout.tsx, globals.css  # root layout, design tokens
  components/
    layout/                  # site-header, site-footer
    ui/                      # page-header, placeholder-card
    alternatives/, criteria/, calculation/, history/  # reserved
  lib/
    constants.ts             # SINGLE SOURCE for PRD data
    prisma.ts                # Prisma Client singleton
  services/, utils/, types/  # shared layers
  utils/supabase/
    client.ts                # createBrowserClient
    server.ts                # createServerClient (cookies)
    proxy.ts                 # updateSession (auth refresh)
    config.ts                # env validation
  proxy.ts                   # Next.js 16 proxy entry (matcher config)
src/generated/prisma/        # generated client, gitignored
```

`src/lib/moora.ts` does **not** exist yet — create it when implementing MOORA.
Reserved folders contain `.gitkeep`.

## 7. Database Model

- `Alternatif`: id, nama, c1–c5 (1–5), createdAt, updatedAt.
- `Kriteria`: id, kode (unique C1–C5), nama, bobot, jenis (COST/BENEFIT).
- `Perhitungan`: id, tanggal, jumlahAlternatif, hasil[].
- `HasilPerhitungan`: id, perhitunganId (FK, cascade), alternatifNama,
  c1–c5, yi, ranking. Stores a **snapshot**, not a live FK to Alternatif.

Prisma 7 note: `datasource` in `schema.prisma` has **no `url`**. CLI reads
`DIRECT_URL` in `prisma.config.ts`; runtime uses the `pg` adapter.

## 8. MOORA Specification (server-side only)

Criteria (fixed): C1 Price w=5 COST, C2 Food Variety w=3 BENEFIT,
C3 Location/Distance w=2 COST, C4 Cleanliness w=4 BENEFIT,
C5 Facilities w=4 BENEFIT. Total weight = 18.

Steps:
1. Decision matrix `X` from raw scores.
2. Vector normalization: `x*ij = xij / sqrt(sum(xij^2))` per column.
3. Weight normalization: `wj = Wj / 18`.
4. Weighted matrix: `Yij = x*ij * wj`.
5. Optimization: `Yi = sum(Y2 + Y4 + Y5) - sum(Y1 + Y3)`.
6. Rank by `Yi` descending; highest is the recommendation.

Rules: keep full precision during computation; round only for display.
Never swap cost/benefit or change weights. Do not use SAW or TOPSIS.
Save each run as one `Perhitungan` with many `HasilPerhitungan` in a transaction.

Validation targets (must match):

| Rank | Alternative | Yi |
| ---: | --- | ---: |
| 1 | Kedai Kita (A3) | 0.2117 |
| 2 | Restoran Bi Imas (A1) | 0.1100 |
| 3 | RM Munjul (A2) | 0.0724 |
| 4 | RM Soto Sadang (A4) | 0.0569 |
| 5 | Maranggi Cibungur (A5) | 0.0303 |

If values differ, inspect matrix -> vector normalization -> weights ->
cost/benefit -> rounding. Never edit the algorithm to force a match.

## 9. Environment Variables (names only — never commit values)

- `DATABASE_URL` — pooled Supabase connection, runtime queries.
- `DIRECT_URL` — direct/session connection for Prisma CLI migrations.
- `NEXT_PUBLIC_SUPABASE_URL` — Supabase project URL.
- `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY` — publishable key (`sb_publishable_...`).
- `CRON_SECRET` — random string (min 16 chars) authorizing `/api/keep-alive`.
  Set it in Vercel; mirror it as a GitHub Actions secret together with
  `KEEP_ALIVE_URL` (production URL).

`.env` is gitignored. Only `.env.example` with placeholders is tracked.

## 10. Conventions and Hard Rules

- Next.js 16 has breaking changes: read `node_modules/next/dist/docs/`
  before writing framework code. Keep the managed block in `AGENTS.md`.
- `cacheComponents: true` and `partialPrefetching: true`. Access dynamic
  `params` inside `<Suspense>`; use global `PageProps<'/route'>` /
  `LayoutProps<'/route'>` helpers.
- `src/proxy.ts` is the Next.js 16 convention; do not recreate `middleware.ts`.
- `src/lib/constants.ts` is the single source for PRD data. Import it from
  seed and pages; do not duplicate data.
- Implement business logic server-side. Validate input on client **and** server
  (name non-empty, values 1–5).
- History snapshots must survive edits/deletes of live alternatives.
- Prisma bypasses Supabase RLS: enforce authorization in server code, never
  expose secrets, do not trust client input.
- Do not add fake stats, fabricated screenshots, or non-functional buttons.
- Do not leave TODOs in mandatory features. Docs are mostly English; UI text
  is Indonesian; keep terminology consistent.

## 11. Known Pitfalls

- Prisma CLI version is pinned to stable 7.10.1 (8.x is RC). Ignore the
  "Update available" notice; do not upgrade to RC.
- `0001_init` previously contained `CREATE SCHEMA IF NOT EXISTS "public"`,
  which caused `P3018 / 42501 permission denied for database postgres` on
  Supabase. It was removed. If re-applying on a DB where it failed, delete the
  record: `delete from _prisma_migrations where migration_name = '0001_init';`
- Supabase transaction mode (port 6543) does not support prepared statements.
  The verified working setup used **session pooler on port 5432**.
  `.env.example` still shows `6543?pgbouncer=true`; treat that as a template
  inconsistency and prefer session pooler for `DATABASE_URL`.
- IPv6-only direct connections: use session pooler if the network is IPv4-only.
- Supabase Free auto-pauses low-activity projects after ~7 days.
  `vercel.json` + `.github/workflows/keep-alive.yml` keep it awake by hitting
  `/api/keep-alive`. They prevent pausing but cannot resume an already paused
  project — that requires Dashboard -> Resume project. Never commit real
  `CRON_SECRET` or `KEEP_ALIVE_URL` values.

## 12. Definition of Done for a Feature

- Routes reachable, navigation working.
- Server-side validation and error/loading/empty/success states.
- Responsive on desktop/tablet/mobile.
- `npm run typecheck`, `npm run lint`, `npm run build` all pass.
- MOORA results match the validation table above.
- No secrets or `.env` in the diff.
- Do not push without explicit user instruction.

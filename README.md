<div align="center">

# KulinerPedia

**Discover. Compare. Decide.**

A web-based decision support system that ranks culinary destinations in Purwakarta with the MOORA method.

[![Next.js](https://img.shields.io/badge/Next.js-16.4.6-000000?style=flat&logo=nextdotjs&logoColor=white)](https://nextjs.org/)
[![React](https://img.shields.io/badge/React-19.3.0-149eca?style=flat&logo=react&logoColor=white)](https://react.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-strict-3178c6?style=flat&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Tailwind CSS](https://img.shields.io/badge/TailwindCSS-4.3.3-06b6d4?style=flat&logo=tailwindcss&logoColor=white)](https://tailwindcss.com/)
[![Prisma](https://img.shields.io/badge/Prisma-7.10.1-2d3748?style=flat&logo=prisma&logoColor=white)](https://www.prisma.io/)
[![Supabase](https://img.shields.io/badge/Supabase-PostgreSQL-3ecf8e?style=flat&logo=supabase&logoColor=white)](https://supabase.com/)
[![Vercel](https://img.shields.io/badge/Vercel-000000?style=flat&logo=vercel&logoColor=white)](https://vercel.com/)
[![GitHub](https://img.shields.io/badge/GitHub-181717?style=flat&logo=github&logoColor=white)](https://github.com/bondanbanuaji/kulinerpedia)

[Project brief](./prdkulinerpedia.md) · [Getting started](#getting-started) · [Roadmap](#roadmap)

<br>

*Initial setup release — application logic is being completed by the team.*

</div>

---

## About the Project

Choosing a place to eat in Purwakarta often depends on word of mouth and personal reviews. KulinerPedia turns that subjective choice into a repeatable calculation: every venue is scored on five criteria, and MOORA converts those scores into a single optimization value. The highest value becomes the recommendation.

MOORA is used because it handles **cost** and **benefit** criteria in one model. Price and distance should pull a ranking down; variety, cleanliness, and facilities should push it up. A method that only supports one direction would lose that distinction.

The application is designed for local residents, visitors who do not yet know the area, and anyone who wants a defensible shortlist rather than another review thread.

This repository currently contains the foundation: architecture, database schema, seed data, and a navigable interface skeleton. Feature work continues from this base.

---

## Key Features

*Status labels describe what exists in this repository today.*

| Feature | What it delivers | Status |
| --- | --- | --- |
| **Culinary Alternatives Management** | Add, edit, and delete venues with five 1–5 scores | Planned; seed data ready |
| **MOORA Decision Calculation** | Server-side computation across all active alternatives | Planned; method documented |
| **Transparent Calculation Process** | Decision matrix through weighted matrix to `Yi` | Reference documented |
| **Culinary Ranking** | Alternatives sorted by `Yi`, best result highlighted | Validation targets documented |
| **Calculation History** | Timestamped sessions with immutable result snapshots | Schema ready |
| **Criteria Information** | Weights, types, and 1–5 scale explained | Available |

---

## How It Works

```mermaid
flowchart LR
    A[Explore alternatives] --> B[Understand criteria]
    B --> C[Run MOORA]
    C --> D[Review each step]
    D --> E[Read final ranking]
    E --> F[Revisit history]
```

The user journey is deliberately linear: inspect the data, understand how it is scored, run the calculation, verify the steps, then use the ranking. Each calculation is intended to be saved so results can be compared later, even if the underlying alternatives change.

---

## MOORA Methodology

MOORA — *Multi-Objective Optimization on the Basis of Ratio Analysis* — compares alternatives by normalizing every criterion, applying the criterion weights, then reducing each row to one value.

| Step | Operation | Formula |
| --- | --- | --- |
| 1 | Decision matrix | `X` — raw scores, one row per alternative |
| 2 | Vector normalization | `x*ij = xij / √(Σ xij²)` per column |
| 3 | Weight normalization | `wj = Wj / ΣWj`, with `ΣWj = 18` |
| 4 | Weighted normalized matrix | `Yij = x*ij × wj` |
| 5 | Optimization value | `Yi = Σ(Benefit) − Σ(Cost)` |
| 6 | Ranking | Sort `Yi` from highest to lowest |

**Cost versus benefit.** A cost criterion is one where a lower score is preferable — price and distance fall into this group, so their weighted values are subtracted. A benefit criterion is one where a higher score is preferable — variety, cleanliness, and facilities — so their values are added. Normalization is applied column by column; the direction is decided by the criterion type, not by manually inverting values. Full precision is kept during calculation, with rounding applied only for display.

**Validation reference** from the project brief and cross-checked Excel sheet:

| Rank | Alternative | `Yi` |
| ---: | --- | ---: |
| 1 | Kedai Kita (A3) | 0.2117 |
| 2 | Restoran Bi Imas (A1) | 0.1100 |
| 3 | RM Munjul (A2) | 0.0724 |
| 4 | RM Soto Sadang (A4) | 0.0569 |
| 5 | Maranggi Cibungur (A5) | 0.0303 |

These values are the test oracle for the upcoming implementation. The algorithm must not be adjusted to force a match.

---

## Assessment Criteria

All criteria use a 1–5 scale. Weights and types are fixed in v1.0.

| Code | Criteria | Weight | Type |
| --- | --- | ---: | --- |
| C1 | Price | 5 | Cost |
| C2 | Food Variety | 3 | Benefit |
| C3 | Location/Distance | 2 | Cost |
| C4 | Cleanliness | 4 | Benefit |
| C5 | Facilities | 4 | Benefit |
| | **Total** | **18** | |

---

## Technology Stack

Versions below are read directly from `package.json`.

| Technology | Version in use | Role |
| --- | --- | --- |
| Next.js | 16.4.6 | Fullstack App Router, server components, route handlers |
| React | 19.3.0 | Interface layer |
| TypeScript | 5.x, `strict: true` | Type safety |
| Tailwind CSS | 4.3.3 | Styling via the Turbopack plugin |
| Prisma ORM | 7.10.1 | Schema, migrations, typed database access |
| `@prisma/adapter-pg` | 7.10.1 | PostgreSQL driver adapter |
| Supabase PostgreSQL | Target database | Configured through environment variables; connection supplied by the team |
| Vercel | Deployment target | Auto-deploy from `main`; landing page is public, app pages require login |
| GitHub | Repository | Version control and collaboration |

Supporting tooling: ESLint, `dotenv`, and `tsx` for the seed script.

---

## Project Architecture

```mermaid
flowchart TD
    U[User browser] --> N[Next.js App Router]
    N --> P[Prisma ORM with pg adapter]
    P --> S[(Supabase PostgreSQL)]
```

Prisma CLI commands use `DIRECT_URL` so migrations bypass the connection pooler. The running application uses the pooled `DATABASE_URL`. No service key is exposed to the browser.

---

## Getting Started

### 1. Clone and install

```bash
git clone https://github.com/bondanbanuaji/kulinerpedia.git
cd kulinerpedia
npm install
```

`npm install` runs `prisma generate` automatically through `postinstall`, so the generated client is available without an extra step.

### 2. Configure environment variables

Copy the template and fill in your own Supabase connection strings:

```bash
cp .env.example .env
```

On Windows PowerShell:

```powershell
Copy-Item .env.example .env
```

| Variable | Purpose |
| --- | --- |
| `DATABASE_URL` | Pooled connection used by the application at runtime |
| `DIRECT_URL` | Direct connection used by Prisma CLI for migrations, seed, and Studio |
| `NEXT_PUBLIC_SUPABASE_URL` | Supabase project URL used by Supabase Auth |
| `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY` | Publishable key used by browser and server Supabase clients |
| `CRON_SECRET` | Random string (min. 16 chars) authorizing keep-alive requests |

Supabase Auth uses the project URL and publishable key; it does not use a
PostgreSQL connection string. The existing Prisma data layer still requires
`DATABASE_URL` and `DIRECT_URL`. Never expose a Supabase secret key through a
`NEXT_PUBLIC_` variable or use it in the browser.

The committed [`.env.example`](./.env.example) contains placeholders only. `.env` is ignored by Git — never commit real credentials.

Registration is open. The first account created in an empty database gets the `admin` role; later accounts are `user`. Supabase email confirmation is on by default, so new users must click the verification link before they can sign in. Turn it off in Supabase → Authentication → Providers → Email if you want instant access.

### 3. Apply the schema and seed data

```bash
npm run db:deploy
npm run db:seed
```

This applies `prisma/migrations/0001_init` through `0004_fix_updated_at` (including the `profiles` table for auth roles) and inserts five criteria plus five alternatives from the project brief. For a fresh local database, `npm run db:setup` runs generate, migrate, and seed together. When you change the schema later, create a new migration with `npm run db:migrate -- --name <change_name>`.

### 4. Start the development server

```bash
npm run dev
```

Open `http://localhost:3000`.

### Verification commands

```bash
npm run typecheck
npm run lint
npm run build
```

### Troubleshooting: `permission denied for database postgres` (P3018)

An older version of `0001_init` started with `CREATE SCHEMA IF NOT EXISTS "public"`. Supabase already provides the `public` schema, and the migration user does not need database-level `CREATE` privilege. That statement has been removed from the committed migration.

If a previous attempt already failed, clean up the failed record before retrying:

1. Pull the latest `main` so you have the corrected migration file.
2. Check that the tables were not partially created:

   ```sql
   select tablename from pg_tables where schemaname = 'public';
   ```

3. If the KulinerPedia tables are absent, delete the failed migration record in the Supabase SQL Editor:

   ```sql
   delete from _prisma_migrations where migration_name = '0001_init';
   ```

4. Run `npm run db:deploy` and `npm run db:seed` again.

### Keeping Supabase Free awake

Supabase pauses Free-plan projects with too little database activity over a
7-day window. A daily automated query is usually enough to keep the project
active, so visitors do not need to use the app for this to work.

Two schedulers call `GET /api/keep-alive`, which runs a lightweight Prisma
query and returns JSON. The endpoint rejects requests without the correct
`Authorization: Bearer <CRON_SECRET>` header.

| Scheduler | Where | Frequency |
| --- | --- | --- |
| Vercel Cron | `vercel.json` | Once a day (Hobby plan limit) |
| GitHub Actions | `.github/workflows/keep-alive.yml` | Every 6 hours |

Setup required after deployment:

1. Add `CRON_SECRET` to Vercel environment variables (random string, at least
   16 characters). Vercel sends it automatically as the Authorization header.
2. Add two GitHub repository secrets: `KEEP_ALIVE_URL` (your production URL,
   e.g. `https://kulinerpedia.vercel.app`) and `CRON_SECRET` (the same value as
   in Vercel).
3. Trigger the workflow manually once from the Actions tab to verify it works.

This prevents a pause but cannot undo one. If the project is already paused,
open the Supabase Dashboard, select the project, and click **Resume project**.
The scheduled jobs will continue working after the project is back.

---

## Project Structure

```text
kulinerpedia/
├── prisma/
│   ├── migrations/0001_init/       # Initial SQL migration
│   ├── schema.prisma               # Four entities + criterion enum
│   └── seed.ts                     # Five criteria, five alternatives
├── prisma.config.ts                # Prisma 7 CLI configuration
├── public/                         # Static assets
├── src/
│   ├── app/
│   │   ├── alternatif/             # Alternatives page skeleton
│   │   ├── api/                    # Reserved for handlers
│   │   ├── histori/[id]/           # History detail skeleton
│   │   ├── histori/                # History list skeleton
│   │   ├── kriteria/               # Criteria information
│   │   ├── perhitungan/            # MOORA reference and validation
│   │   ├── globals.css             # Tailwind v4 design tokens
│   │   ├── layout.tsx              # Root layout and navigation
│   │   └── page.tsx                # Homepage
│   ├── components/
│   │   ├── alternatives/           # Reserved for CRUD UI
│   │   ├── calculation/            # Reserved for MOORA UI
│   │   ├── criteria/
│   │   ├── history/
│   │   ├── layout/                 # Header and footer
│   │   └── ui/                     # Shared presentational components
│   ├── lib/
│   │   ├── constants.ts            # Single source for PRD data
│   │   └── prisma.ts               # Prisma client singleton
│   ├── services/                   # Reserved for data access
│   ├── types/                      # Shared TypeScript types
│   └── utils/                      # Reserved for helpers
├── .env.example
├── AGENTS.md
├── LICENSE
├── README.md
└── package.json
```

Generated Prisma output lives in `src/generated/` and is intentionally gitignored.

---

## Project Preview

No screenshots are committed to this repository yet. A gallery with desktop and mobile views of the homepage, criteria table, calculation steps, and ranking will be added once those features are implemented. This section is intentionally left as a placeholder rather than linking to images that do not exist.

---

## Current Status

Verified on 1 December 2026:

- `prisma migrate deploy` applied `0001_init` successfully against a Supabase project through a session-pooler connection on port `5432`.
- `prisma db seed` inserted five criteria and five alternatives; Prisma Studio confirms both tables are populated.
- Supabase Auth helpers in `src/utils/supabase/` and `src/proxy.ts` are present. They require the two `NEXT_PUBLIC_SUPABASE_*` variables and do not replace the Prisma connection strings.
- The web pages are still static skeletons. No page queries the database yet.

Local `.env` files are gitignored; only the placeholder [`.env.example`](./.env.example) is committed. Never place real connection strings, keys, or tokens in a tracked file.

The next developer should start with the first **Planned** item in the roadmap below.

---

## Roadmap

| Area | Status |
| --- | --- |
| Next.js 16 scaffold, strict TypeScript, Tailwind v4 | Done |
| Prisma schema, initial migration, idempotent seed | Done |
| Public landing page and protected app pages | Done |
| Criteria, weights, and validation reference | Done |
| Alternatives CRUD with server-side validation | Done (admin only) |
| Server-side MOORA engine | Done |
| Interactive calculation view and ranking highlight | Done |
| Calculation history with immutable snapshots | Done |
| Validation script against the journal/Excel values | Done (`npm run` via `node scripts/validasi-moora.mjs`) |
| Vercel deployment and production smoke test | Ready after push |
| Login, registration, and admin/user roles | Done |
| Editable weights | Out of scope |

---

## Team & Credits

**KulinerPedia** is developed by **Kelompok 2**. Roles below follow the assignment table in the [project brief](./prdkulinerpedia.md).

| Member | Role |
| --- | --- |
| Bondan Banuaji | Team lead |
| Hildan Pradita | Journal and presentation |
| Alia Azizah M. | Journal and presentation |
| Fariz Hakim | Journal and presentation |
| Faeruz Ahmad P. | System and Excel validation |
| Andi Sapei | System and Excel validation |

---

## License

Distributed under the GNU Affero General Public License v3.0. See [LICENSE](./LICENSE) for the full text.

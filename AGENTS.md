# AGENTS.md

This file provides guidance to Codex (Codex.ai/code) when working with code in this repository.

## Project Overview

풍천리를 지켜주세요 (Save Pungcheonri) — a Next.js advocacy website opposing a pumped-storage hydroelectric power plant in rural South Korea. Korean-first with a manual English route at `/en`.

## Commands

```bash
cd website
npm run dev      # Dev server on :3000
npm run build    # Production build
npm run start    # Production server
npm run lint     # ESLint
```

All commands must be run from the `website/` directory.

## Architecture

**Framework**: Next.js 16 (App Router) + React 19 + TypeScript (strict) + Tailwind CSS v4

**Path alias**: `@/*` maps to `website/src/*`

### Key directories

- `src/app/` — Pages using App Router file-based routing. Each route folder has a `page.tsx`.
- `src/components/` — Shared components (`SubHero`, `Navigation`, `Footer`, `CardNews`, `ShareButtons`, `Analytics`)
- `src/lib/` — Supabase clients, GA4 tracking, and server data access (`supabase.ts`, `supabase-server.ts`, `analytics.ts`, `data/*`)
- `src/data/` — Static data arrays with TypeScript interfaces (`news.ts`, `timeline.ts`)
- `public/images/` — Static images

### Data patterns

- **Static content**: `src/data/*` is used as development fallback seed content for news/timeline.
- **Backend**: Supabase-backed API/data access. `POST /api/signatures` enforces consent + duplicate/rate-limit protections.
- **Fail behavior**: In production, missing/broken Supabase access fails closed (no demo fallback responses).
- **State**: Local `useState` hooks only — no global state library.

### Styling conventions

- Tailwind CSS v4 with custom CSS variables in `globals.css`:
  - `--color-forest` (#2D5016), `--color-warm` (#C75000), `--color-sky` (#1B4965), `--color-earth` (#8B6914)
- Typography: `Pretendard` / `Noto Sans KR` for body, `Nanum Myeongjo` (serif) for headings
- Mobile-first responsive with standard Tailwind breakpoints

### Animation

Framer Motion is used throughout for scroll-triggered animations (`useInView`), number counters, fade-ins with stagger, and page transitions.

### Analytics

GA4 with custom funnel events defined in `src/lib/analytics.ts`: pageView → scrollDepth → signatureStart → signatureComplete → shareClick → cardNewsDownload.

### SEO

Server-side metadata via Next.js Metadata API on each page. Open Graph images, robots.txt, and `sitemap.ts` are configured.

### Image config

`next.config.ts` allows remote images only from hostnames listed in `src/lib/allowed-image-hosts.json` (currently `ojsfile.ohmynews.com`, `www.pressian.com`, `img1.newsis.com`). Use Next.js `<Image>` component for all images.

## Environment Variables

```
NEXT_PUBLIC_SUPABASE_URL
NEXT_PUBLIC_SUPABASE_ANON_KEY
NEXT_PUBLIC_GA_ID
NEXT_PUBLIC_SITE_URL
```

See `.env.example`.

## DB Migrations (Supabase)

Production reads from Supabase, so content and schema changes must land in **both** the repo and the remote DB.

- Migration files live in `website/supabase/migrations/` (`YYYYMMDDHHMMSS_description.sql`, idempotent where possible).
- `src/data/*` is only the development fallback. Admin overrides in `page_content` win over code defaults; update those via migration too.
- CLI auth: `SUPABASE_ACCESS_TOKEN` is stored in Vercel (`pungcheonri`, Production) as a **Config** variable so it can be pulled. Never mark it Secret/Sensitive (pull returns `[SENSITIVE]`), never prefix with `NEXT_PUBLIC_`, never read it from app code, and never commit it.
- Run from `website/`. The wrapper pulls the token from `.env.local` (running `vercel env pull --environment=production --yes` if needed):

```bash
npm run db:migrations          # list local vs remote migrations
npm run db:push -- --dry-run   # preview pending migrations
npm run db:push -- --yes       # apply pending migrations
```

- `db push` applies **every** pending migration, including ones from other work. Always run the dry-run first.
- Verify after pushing by reading with the anon key (e.g. `timeline_events`, `news`, `page_content`).
- `page_content` is cached for 24h in Next's data cache. A CLI migration bypasses the admin `revalidatePageContentPages()` path, so after changing `page_content` bump `PAGE_CONTENT_CACHE_VERSION` in `src/lib/data/page-content.ts` and deploy; otherwise stale copy can survive in static HTML for up to a day.
- Timeline and news pages are statically revalidated every hour (`revalidate = 3600`), so DB-only changes to `timeline_events` / `news` appear within an hour or on the next deploy; admin saves revalidate immediately.
- Shared dates live in `src/data/movement-facts.ts` (`MOVEMENT_AS_OF*`). Update them together with `public/llms.txt`, the privacy policy revision dates, and the home `home.hero.latestUpdate` override when facts change.
- If the token leaks, revoke it in the Supabase dashboard and add a new one to Vercel.

## Git Conventions

- Commit messages in Korean
- Pattern: "변경 요약 + 영향 범위" (e.g., "SubHero 컴포넌트 추출 + 서브페이지 히어로 리팩토링")

## Deployment

Hosted on Vercel. Push to `main` triggers auto-deploy.

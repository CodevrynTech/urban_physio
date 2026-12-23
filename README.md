# Urban Physio — website

New website for Urban Physiotherapy Clinic, Lahore (urbanphysio.pk). It replaces the old WordPress site, which was hacked: 320 casino spam posts, all answered with `410 Gone` here.

- Next.js 16 (App Router, Cache Components, Turbopack), TypeScript strict, Tailwind CSS 4
- All pages are prerendered static HTML. The only server code is the appointment form action and `proxy.ts` (legacy URLs).
- GSAP + ScrollTrigger for the hero instrument only, loaded on demand. No Lenis: native scrolling is kept for accessibility and mobile.

## Setup

Requires Node 20.9+ and **pnpm**.

```bash
pnpm install
cp .env.example .env.local   # fill in the Resend values
pnpm dev                     # http://localhost:3000
```

| Command | What it does |
|---|---|
| `pnpm dev` | Development server |
| `pnpm build` | Production build (also type-checks) |
| `pnpm start` | Serve the production build |
| `pnpm lint` | ESLint |
| `pnpm exec tsc --noEmit` | Type-check (run `pnpm exec next typegen` first on a fresh clone) |
| `node scripts/qa.mjs <outDir>` | Layout QA: screenshots every page at 320–1920 px in Chromium (+ 360/390 in WebKit) against a server on port 3100 |

## Environment variables

See [.env.example](.env.example).

| Variable | Purpose |
|---|---|
| `RESEND_API_KEY` | Resend API key, used to email appointment requests |
| `APPOINTMENT_TO_EMAIL` | Inbox that receives requests (comma-separated for several) |
| `APPOINTMENT_FROM_EMAIL` | Sender address on a domain verified in Resend |

If any is missing, the form says "Online booking is not available right now. Please call us." It never pretends a request was sent.

## Deployment

Any Node host that runs `next start` works. On Vercel:

1. Import the repository; the framework preset is detected. Set the install command to `pnpm install`. On the Hobby plan Vercel deploys only commits authored by the repo owner's GitHub account, so commit with that account's name and email (or its `@users.noreply.github.com` address).
2. Add the three environment variables (Production and Preview).
3. In Resend, add the domain `urbanphysio.pk` and create the SPF/DKIM DNS records it lists, at whoever manages the domain's DNS.
4. Point the domain's DNS at the host. Keep the Google Search Console property: its verification tag is kept in `app/layout.tsx`.
5. After launch, submit `https://urbanphysio.pk/sitemap.xml` in Search Console and use **Removals** for any spam URLs still showing in search.

**Rate limiting** (`lib/rate-limit.ts`) is in memory: 5 requests per IP per 15 minutes, per server instance. On serverless hosts each instance counts separately. If spam gets through, replace it with a shared store (e.g. Upstash Redis).

## Project structure

```
content/            All copy and facts. Components never hardcode copy.
  site.ts           Name, phone, email, address, hours, Google listing, socials
  services.ts       11 services (from the old booking form), 14 conditions, body-map regions
  reviews.ts        10 real Google reviews, verbatim
  pages/*.ts        Old site copy, verbatim (record only)
  copy/*.ts         New copy — DRAFT until the clinic approves it
  photos.ts         Photo registry: alt text, licence source, crop (files in assets/photos/)
  todo-client.ts    Everything the clinic still has to supply or confirm
  legacy-urls.ts    Old URL inventory and how each is handled
  legacy-spam-urls.ts  320 spam paths → 410
app/                Routes (old paths kept: /physiotherapy-best-physical-therapist-in-lahore/,
                    /chiropractic-treatment-in-lahore/, /contact-us/)
components/         UI. Client components only where needed: SpineInstrument,
                    AppointmentForm, MobileMenu, MobileBar, MapFacade, NavLinks
lib/                JSON-LD, metadata, form schema, rate limit
proxy.ts            410 for spam URLs, 301 for ?attachment_id=
docs/               Audit, design system, handover
```

## Handover documents

- [docs/handover.md](docs/handover.md) — what was built, client TODO list, redirect map, QA and Lighthouse results, what to test on real phones
- [docs/design-system.md](docs/design-system.md) — tokens, type scale, grid, motion
- [docs/phase-1-audit.md](docs/phase-1-audit.md) — content audit, photo audit and shot list
- [docs/spam-urls.txt](docs/spam-urls.txt) — the 320 injected spam URLs

# Design system — "Alignment"

The clinic brings the body back into line, and the site does the same as you scroll. Everything sits on a measured grid with thin rules, generous space and real treatment photography. Type is chosen for readability at every age. Colour comes from the clinic's own logo.

## Colour (from the logo)

| Token | Hex | From the logo | Use |
|---|---|---|---|
| `porcelain` | `#F2F4F3` | — | Page background |
| `paper` | `#FAFBFA` | — | Alternate section background, form fields |
| `mist` | `#DCE2E0` | — | Photo placeholders, map background while it loads |
| `ink` | `#0E1424` | "PHYSIO" | Body text |
| `ink-soft` | `#474E5E` | — | Secondary text |
| `navy` | `#293170` | "URBAN" | Headings, primary buttons, dark sections |
| `navy-deep` | `#1D2358` | — | Hover, placeholders on navy |
| `blue` | `#105B84` | Diamond | Labels, links, plumb line, focus ring |
| `spine` | `#63BA8A` | Spine | Graphics and accents on navy only |
| `spine-deep` | `#2E7D57` | Spine | Green text or borders on light backgrounds |
| `teal` | `#8EB2B5` | Spine base | Vertebrae before alignment (graphics only) |
| `fog` | `#C9CFE6` | — | Secondary text on navy |

WCAG contrast, all AA for body text: ink/porcelain 16.6 · ink-soft/porcelain 7.6 · navy/porcelain 10.8 · blue/porcelain 6.7 · spine-deep/porcelain 4.5 · porcelain/navy 10.8 · fog/navy 7.7 · spine/navy 5.1.

Not for text on light backgrounds: `spine` (2.1:1) and `teal` (2.1:1).

The only gradient anywhere is inside the logo mark itself (the client's own logo, cut out from public/logo.jfif).

## Type

- **Atkinson Hyperlegible Next** (Braille Institute), regular 400 and bold 700, for everything. It was designed for low-vision readers: letters that are easily confused (I/l/1, O/0, b/d) are clearly different. The slashed zero in phone numbers is part of this design.
- Fallback while the font loads: Verdana (similar widths, so text barely moves).
- No monospace, no all-caps labels. `t-label` is 15 px bold, sentence case.

Fluid scale with `clamp()`, from 360 px to 1920 px:

| Utility | Min → max | Leading | Use |
|---|---|---|---|
| `t-display` | 48 → 136 px | 0.95 | Home hero only |
| `t-h1` | 38 → 80 px | 1.02 | Page titles |
| `t-h2` | 30 → 56 px | 1.08 | Section titles |
| `t-h3` | 22 → 30 px | 1.20 | Sub-sections |
| `t-lead` | 19 → 23 px | 1.50 | Intro paragraphs |
| body | 18 px | 1.65 | Everything else; never below 16 px. Form inputs are 16 px or more so iOS does not zoom |

## Grid and spacing

- `shell`: max width 1760 px, one side gutter for every section: `--gutter: clamp(20px, …, 56px)`.
- `grid-12`: 4 columns on phones, 8 from 768 px, 12 from 1024 px. Column gap `--col-gap: clamp(16px, …, 32px)`.
- Spacing follows Tailwind's 4 px scale in 8 px steps. Section padding `--section-y: clamp(72px, …, 144px)`.
- `rule-ticks`: hairline rule with end ticks, the "measurement" motif.
- Breakpoints: 640 / 768 / 1024 / 1280 px. Every layout is composed for 360 px first.

## Components and compositions

Each home section has its own composition inside the same system:

1. **Hero**: large type on the left, the spine instrument on the right. On phones, a compact instrument sits below the buttons.
2. **Proof strip**: the Google review count, set large, plus three facts.
3. **Services** (`ServiceShowcase`): physiotherapy and chiropractic as two large photo features, then the other nine services in three titled groups (Pain relief, Rehabilitation, Care for every age), each with one photo and a ruled list of linked services. No numbers or arrows.
4. **First visit**: a navy band with a photo, and the five steps as a numbered list.
5. **How we work**: a plain list with check marks beside a photo.
6. **Reviews**: a Google summary bar (review count + link), then review cards (initials, stars, verbatim text) in 1/2/3 columns. Phones show 4, with "Show more reviews".
7. **Appointment**: heading column plus the form.

The **Conditions** page is a set of photo "chapters", one per body area (neck, shoulder, back, hip, knee, ankle & foot), alternating left and right, with quick-jump buttons at the top. Each chapter shows common problems and the services that may help. Areas without a photo are listed together at the end.

## Motion

- **One signature motion**: the spine instrument (`components/SpineInstrument.tsx`).
  - A single CSS variable `--p` (0 → 1) drives every transform. GSAP ScrollTrigger scrubs only that variable.
  - It uses transforms only, is reversible, and never pins the page.
  - Desktop: alignment completes after scrolling 55 % of the viewport. Phones: a purpose-built compact version (11 vertebrae beside a large dial) completes after 45 %.
  - When locked, the vertebrae take the logo's green → teal colours, the plumb line turns green, and an "IN LINE" badge appears.
- With reduced motion or without JS, `--p` stays at 1, so the aligned, locked state is shown.
- No section fade-ups. Hover states are short colour or 4 px arrow shifts (160–300 ms, `--ease-settle`).

## Photography

- Licensed stock photos from Pexels (free for commercial use, no attribution required), chosen mostly from one photographer's series so they share one light, room and colour. They are registered in `content/photos.ts` with alt text and the source link.
- They are **illustrative**: the site never captions them as the clinic, its staff or its patients. Replace each with the clinic's own photo after the shoot (shot list in `phase-1-audit.md` § 6).
- Services without a fitting photo (pediatric, geriatric, home care) show none rather than a misleading one.
- Team portraits stay as labelled placeholders (`PhotoPlaceholder`) until the clinic supplies real portraits. Stock photos are never used for team members.
- `components/Photo.tsx`: fixed aspect ratio (no layout shift), blurred preview, responsive `sizes`, AVIF/WebP via next/image.

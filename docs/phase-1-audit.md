# Phase 1: Content audit — urbanphysio.pk

Captured 2026-12-22. Typed data lives in [`/content`](../content). This file is the readable summary.

## 1. Security finding (urgent, outside the redesign)

The live WordPress site is compromised:

- **320 of 322 posts are injected casino/gambling articles** in 12+ languages (sitemap last-modified dates: 149 in Feb 2026, 128 in Mar, 43 in Apr). Only 2 posts are real: physiotherapy and chiropractic (last modified June 2026).
  - How identified: 312 slugs contain an explicit gambling term (casino, slot, bonus, jackpot, roulette, or a casino brand such as Vegastars, Royal Reels, Betify). The other 8 slugs (4 articles, each published twice) were opened and read; all 4 promote casinos.
- **Home page "Welcome" section contains a French casino paragraph** with a link to an external casino domain.
- The only WordPress user is `admbeinx7`. Confirm this account is the clinic's own.
- The physiotherapy page's "Previous post" link points to a casino post.

Risks: Google may label the domain hacked/spam, and the clinic's brand appears next to gambling content. This needs a clean-up now (host or developer), not only at relaunch. None of this text was copied. `legacy-spam-urls.ts` stores **paths only** so the new site can answer them with `410 Gone`.

## 2. URL inventory

| Old URL | Status | What it is | Proposed handling |
|---|---|---|---|
| `/` | 200 | Home | keep |
| `/physiotherapy-best-physical-therapist-in-lahore/` | 200 | Physiotherapy post | **keep (exact)** |
| `/chiropractic-treatment-in-lahore/` | 200 | Chiropractic post | **keep (exact)** |
| `/contact-us/` | 200 | Contact | **keep (exact)** |
| `/home/` | 301 → `/` | Home alias | 301 → `/` |
| `/blog/` | 200 | Empty page | 301 → `/` |
| `/category/uncategorized/` (+ `/page/n/`) | 200 | Category listing spam | 301 → `/`; pages 2+ → 410 |
| `/author/admbeinx7/` | 200 | Author archive (spam) | 410 |
| `/feed/` | 200 | RSS (spam) | 410 |
| `/post-sitemap.xml`, `/page-sitemap.xml`, `/category-sitemap.xml` | 200 | Old sitemaps | 301 → `/sitemap.xml` |
| `/sitemap.rss` | 406 | Listed in robots.txt | 410 |
| `/?attachment_id=15…26` | 301 | Attachment pages | 301 → `/` |
| `/wp-content/uploads/…` | 200 | Old images | 410 |
| 320 casino post URLs | 200 | Spam | **410** (list in `legacy-spam-urls.ts`) |
| `/#about`, `/#Services`, `/#reviews`, `/#appointment` | n/a | Menu anchors | Keep the same anchor ids on the new home page |

**Change from the brief to approve:** the brief says 301 every other old URL to its closest page. I recommend **410 for the spam URLs** instead. A 301 would pass the spam's history to real clinic pages; a 410 tells Google to drop them fast.

No About page, services page or team page ever existed (`/about-us/`, `/about/` and `/services/` return 404). "About", "Our Services" and "Reviews" in the old menu were anchors on the home page.

## 3. Content captured

| File | Contents |
|---|---|
| `site.ts` | Name variants, phone, email, address (3 variants), hours (3 conflicting versions), Google link and Knowledge Graph id, socials, tagline |
| `services.ts` | 11 services from the booking form, 4 service groups, 14 conditions (from banner images and chiropractic page) with a **draft** body-map mapping, equipment seen |
| `pages/home.ts` | Old home copy, verbatim (casino block excluded) |
| `pages/physiotherapy.ts` | Old physiotherapy page, verbatim |
| `pages/chiropractic.ts` | Old chiropractic page, verbatim; unsupported claims flagged `reuse: false` |
| `pages/contact.ts` | Old contact copy + text from the pediatric flyer |
| `reviews.ts` | 10 Google reviews, verbatim, with star values (9 × 5★, 1 × 4★) |
| `appointment-form.ts` | The 7 old form fields with mobile keyboard and autocomplete hints |
| `media.ts` | All 30 images in the media library, each with a verdict |
| `team.ts` | 1 named clinician + 1 probable; both unconfirmed |
| `legacy-urls.ts`, `legacy-spam-urls.ts` | URL inventory and handling |
| `todo-client.ts` | 29 questions for the clinic |

Copy is stored **verbatim**, typos included (for example "Firt Name" and "Book An Appointment to relief yourself"), so the record is exact. Corrected and new copy will be written as drafts in Phase 4.

## 4. Missing or conflicting information (TODO_CLIENT)

Launch blockers:

1. **Opening hours** conflict: contact page says 7 days 3:00–9:30 pm, the flyer says Mon–Sat, and the home page says "24/7 Availability".
2. **Address** has three versions; postcode and landmark are unknown.
3. **Google listing**: the Maps URL or Place ID, and the current rating. The old widget showed only "EXCELLENT, based on 266 reviews", with no average.
4. **Services** to confirm, especially Acupuncture and Home Care (which areas).
5. **First-visit steps**: none are published. The brief allows only steps the clinic confirms.
6. **Form inbox** and response time; DNS access for email sending.
7. **Patient photo consent**, including guardian consent for the apparent minor in `slider1.jpg`.
8. **Approval of all new medical copy.**

Also missing: team list and qualifications (only "Dr. Muhammad Abbas, more than 15 years" is published; "Dr. Gulzar" appears only in a review and on a blurry sign), prices, session length, WhatsApp, parking and access, equipment list, FAQs, logo vector. See `todo-client.ts` for the full list.

## 5. Copy observations for Phase 2/4

- Old copy leans on superlatives ("Best physical therapist", "top choice", "International Standard Care"). The new copy should use specifics instead, once the clinic supplies them.
- The chiropractic page claims benefits to immunity, digestion, oxygenation, nutrient flow and athletic performance. These won't be repeated.
- The physiotherapy page lists ten physiotherapy specialities as a description of the profession. They are not confirmed clinic services and won't be presented as such.
- The 11 form options are the clearest, most complete service list and should drive the information architecture.
- The old home page took about 13 s to load (single request, no throttling).

## 6. Photography audit

| Image | Verdict | Notes |
|---|---|---|
| `slider1.jpg` | Use with caution | Only real treatment photo worth considering: therapist supervising an exercise. Phone-quality, over-sharpened. Patient looks like a minor, so consent is needed. |
| `slider2.jpg` | Don't use | 619 px collage of real clinic photos; identifiable patients |
| `slider.jpg` | Don't use | Collage with diagram; confirms SWD equipment |
| `Picture15.jpg`, `ubran.jpg` | Don't use | Unnamed portraits (flyer / cut-out) |
| `Picture1.png` logo | Use until vector arrives | 624 px raster only |
| `Picture1–14.jpg` (service banners) | Don't use | Stock 3D anatomy + baked-in text and phone number |
| 4 unrelated stock images | Don't use | Theme leftovers (phone at night, laptop, chart, e-learning) |

Until the shoot, the new site will use designed, clearly labelled placeholders ("Photo: treatment room — to be shot").

### Shot list for the client

Shoot in the clinic, in daylight plus the clinic's own light. No logos on clothing. Get signed consent from every patient pictured, and guardian consent for minors. Deliver RAW or full-resolution JPEG (at least 4000 px on the long edge).

| # | Shot | Orientation | Crop and use |
|---|---|---|---|
| 1 | Therapist's hands on a patient's shoulder or neck during assessment, face out of frame | Portrait 4:5 | Hero on mobile; leave clear space at the top for type |
| 2 | Same scene, wider, room visible | Landscape 3:2 | Hero on desktop; subject on the right third |
| 3 | Guided exercise (patient on couch or mat, therapist watching), patient consents to face shown or turned away | Landscape 16:9 | Physiotherapy page header |
| 4 | Spinal or joint mobilisation, close-up on hands and spine | Portrait 4:5 and square 1:1 | Chiropractic page header and services index |
| 5 | Each piece of equipment alone, clean background (SWD, TENS/ultrasound, traction, exercise kit) | Square 1:1 | Services index and "Why us" |
| 6 | Pediatric session (toys, therapy ball), with guardian consent | Landscape 3:2 | Pediatric rehab section |
| 7 | Older patient walking or balance work with support | Landscape 3:2 | Geriatric and neuro rehab |
| 8 | Reception desk, staffed, from the entrance | Landscape 3:2 | "First visit" step 1 |
| 9 | Treatment room, empty and tidy | Landscape 16:9 and portrait 4:5 | "First visit", contact page |
| 10 | Team portraits: each clinician, same light, plain wall, chest up, eyes to camera | Portrait 4:5 | Team / about |
| 11 | Group portrait of the team | Landscape 3:2 | About |
| 12 | Building exterior with sign, from the road, plus the entrance door | Landscape 3:2 + portrait 4:5 | Contact page, Google Business profile |
| 13 | Street approach or landmark nearby | Landscape 3:2 | Directions |
| 14 | Detail shots: anatomical spine model, hands taping a knee or ankle | Square 1:1 | Section breaks |

## 7. Next step

Phase 2 (research and art direction) starts after you approve this audit, and in particular:

- 410 instead of 301 for the spam URLs.
- Placeholders until the photo shoot.
- Telling the clinic about the hacked site now.

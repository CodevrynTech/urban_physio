# Urban Physiotherapy: handover

Status on 22 December 2026: built and tested locally. Not yet deployed.

The site cannot go live until the clinic answers the **launch blockers** in
[content/todo-client.ts](../content/todo-client.ts). The most important are:

- opening hours
- exact address
- the Google Maps listing
- the inbox that receives appointment requests
- approval of the draft medical copy

## 1. What was built

| Page | Path | Notes |
|---|---|---|
| Home | `/` | Hero with the scroll-driven spine instrument, Google proof strip, photo-led services (two main disciplines + three groups), first visit, how we work, reviews, appointment form |
| Physiotherapy (pillar) | `/physiotherapy-best-physical-therapist-in-lahore/` | Old URL kept exactly |
| Chiropractic (pillar) | `/chiropractic-treatment-in-lahore/` | Old URL kept exactly |
| Contact | `/contact-us/` | Old URL kept exactly. NAP, hours, live Google Map (lazy-loaded) with "Get directions", form |
| Services index | `/services/` | All 11 services from the old form |
| Service pages | `/services/<slug>/` | 9 pages, one for each remaining service |
| Conditions | `/conditions/` | A photo chapter per body area with quick-jump buttons, common problems and the services that may help |
| About | `/about/` | Principles and team, with placeholders until the clinic confirms details |
| Privacy notice | `/privacy-policy/` | Draft, needs the clinic's review |
| 404 | any unknown path | Custom page |

Every page has:
- a unique title, description, canonical URL, and Open Graph and Twitter data
- exactly one H1
- breadcrumb JSON-LD

The site-wide JSON-LD is `MedicalBusiness` + `Physiotherapy`, with verified facts only. It has no rating markup and no opening hours, because the hours are still unconfirmed.

All copy lives in [content/](../content/). Components contain no hard-coded copy. All new medical text is marked as a draft for the clinic to approve.

## 2. Redirect map

| Old URL | Result |
|---|---|
| `/physiotherapy-best-physical-therapist-in-lahore/` | Kept (200) |
| `/chiropractic-treatment-in-lahore/` | Kept (200) |
| `/contact-us/` | Kept (200) |
| `/home/` | 301 → `/` |
| `/blog/`, `/category/uncategorized/` | 301 → `/` |
| `/?attachment_id=…` | 301 → `/` |
| `/about-us/` | 301 → `/about/` |
| `/contact/` | 301 → `/contact-us/` |
| `/services/physiotherapy-pain-management/` | 301 → the physiotherapy pillar page |
| `/services/chiropractic/` | 301 → the chiropractic pillar page |
| `/sitemap_index.xml`, `/post-sitemap.xml`, `/page-sitemap.xml` and other old sitemaps | 301 → `/sitemap.xml` |
| The 320 injected spam posts ([spam-urls.txt](spam-urls.txt)) | **410 Gone** |
| `/author/…`, `/feed/`, `/comments/feed/`, `/wp-content/…`, `/category/uncategorized/page/…` | **410 Gone** |

The 410 responses come from [proxy.ts](../proxy.ts). The 301s are set in [next.config.ts](../next.config.ts).

## 3. Before and at launch

1. Fix the hacked WordPress site, or take it offline. It currently holds 320 spam posts (see [phase-1-audit.md](phase-1-audit.md)). Change all passwords and remove the unknown admin user.
2. Set the environment variables (`RESEND_API_KEY`, `APPOINTMENT_TO_EMAIL`, `APPOINTMENT_FROM_EMAIL`) and verify the sending domain in Resend. Until they are set, the form tells visitors to call. It never shows a fake success.
3. Point the domain at the new host, then request indexing of `/sitemap.xml` in Google Search Console. The verification token is kept from the old site.
4. Use Search Console's removals tool for the spam URLs if any still appear after a few weeks.
5. Make the Google Business Profile match the new NAP (name, address, phone) exactly.
6. Rate limiting is in memory, per server instance. That is enough for one small server; on serverless hosting with many instances, replace it with a shared store such as Upstash Redis.

## 4. QA results

### Layout (Playwright)

- **What was tested:** 10 pages × 8 widths in Chromium (320, 360, 390, 844 landscape, 768, 1024, 1440, 1920), plus 360 and 390 in WebKit. That is 100 page and viewport combinations.
- **Checks:** horizontal overflow, content past the right edge, touch targets under 44 px, one H1 per page, alt text on images.
- **Result: 100/100 clean.** The script is [scripts/qa.mjs](../scripts/qa.mjs).

### Behaviour (tested in Chrome)

- **Invalid phone number:** a message appears beside the field and the other values stay filled in.
- **Form without email configured:** shows "Online booking is not available right now. Please call us to book."
- **Mobile menu:** opens as a modal and keeps focus inside. Escape closes it and returns focus to the Menu button. Following a link closes it.
- **Reduced motion:** the spine is shown aligned and locked, with no scrubbing.
- **JavaScript off:** all content is readable, and the spine shows its final aligned state.

### Lighthouse (mobile, Lighthouse 12, local production build)

Simulated throttling is the method PageSpeed Insights uses.

| Page | Perf | A11y | Best pr. | SEO | LCP | CLS | TBT |
|---|---|---|---|---|---|---|---|
| Home | 96 | 100 | 100 | 100 | 2.6 s | 0 | 80 ms |
| Physiotherapy | 96 | 100 | 100 | 100 | 2.5 s | 0 | 130 ms |
| Chiropractic | 95 | 100 | 100 | 100 | 2.6 s | 0 | 150 ms |
| Services | 95 | 100 | 100 | 100 | 2.8 s | 0 | 80 ms |
| Acupuncture (service) | 98 | 100 | 100 | 100 | 2.5 s | 0 | 60 ms |
| Conditions | 96 | 100 | 100 | 100 | 2.8 s | 0 | 60 ms |
| About | 97 | 100 | 100 | 100 | 2.6 s | 0 | 50 ms |
| Contact | 94 | 100 | 100 | 100 | 2.5 s | 0 | 220 ms |
| Privacy | 97 | 100 | 100 | 100 | 2.3 s | 0 | 120 ms |

Measured after the redesign with photos and the new font (22 December 2026). All four score targets are met on every page.

**LCP is slightly above the 2.5 s target in this lab test.** The LCP element is plain hero text, not an image. In the unthrottled trace it paints at about 0.26 s. On localhost, every script finishes downloading before that first paint, so Lighthouse's simulation counts all of the JavaScript as blocking it. Check the real figure on PageSpeed Insights after deployment, on a real CDN.

Lighthouse's "applied" (devtools) throttling on this Windows machine varied too much to rely on. The same build scored between 63 and 89 on the home page in back-to-back runs.

Fixes made during QA:
- Zod was moved out of the browser bundle. It also caused a Content-Security-Policy violation.
- GSAP now loads on the first scroll instead of at page load.
- Costly text-shaping CSS was removed: `optimizeLegibility` and `text-wrap: pretty`. Layout time dropped by about 60 %.
- The font is loaded as two static weights (regular, bold); the variable file made layout noticeably slower on throttled phones.
- The logo link's accessible name now starts with its visible text.

## 5. Check on real phones

### Android (Chrome)
- [ ] The first screen at 360 px shows the headline, the Book button and the compact spine. Scroll slowly, then reverse: the spine aligns and unaligns smoothly, with no jumps.
- [ ] The sticky Call/Book bar sits above the gesture bar, and hides while typing in the form.
- [ ] The Call button opens the dialler with 0300-3460900.
- [ ] Form: the phone field opens the number keypad and the email field opens the email keyboard. Autofill fills first name, last name, phone and email.
- [ ] Large system font size (Settings → Display → Font size at maximum): nothing is clipped or overlaps.
- [ ] Landscape: the menu and the form are still usable.
- [ ] Dark mode doesn't invert the colours (the site has a fixed light theme).

### iPhone (Safari)
- [ ] The bottom bar respects the home indicator (safe area), and the address bar collapsing doesn't make the layout jump.
- [ ] Tapping a form field doesn't zoom the page (inputs are 16 px or larger).
- [ ] The menu opens full screen; swiping or Escape (on a keyboard) closes it; the page behind doesn't scroll.
- [ ] The spine scrubs smoothly with momentum scrolling and rubber-band at the top.
- [ ] The Google Map shows the clinic pin (contact, about, footer); "Get directions" opens the Maps app with directions.
- [ ] With Settings → Accessibility → Motion → Reduce Motion on, the spine is shown aligned and locked.
- [ ] With VoiceOver: headings are read in order, photos have descriptions, and the conditions quick-jump buttons move to the right area.

## 6. Photography

The clinic's existing photos aren't good enough to use (see [phase-1-audit.md § 6](phase-1-audit.md)). For now the site uses **18 licensed stock photos** from Pexels (free for commercial use, no attribution required), listed with alt text and source links in [content/photos.ts](../content/photos.ts).

- They are illustrative only. Nothing on the site says they show the clinic, its staff or its patients.
- Team portraits remain labelled placeholders. Stock photos are never used for people presented as the team.
- The best next step for trust is the clinic's own photo shoot. The 14-shot list, with orientation and crop for each shot, is in [phase-1-audit.md § 6](phase-1-audit.md). Swap each file in `assets/photos/` (same name) and update its alt text in `content/photos.ts`.
- Real treatment photos need written consent; photos of minors also need a guardian's consent.

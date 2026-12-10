# Status

## Done (2026-10-27)
- All pages: Home (hero, tech marquee, partners slider, portfolio stack, reviews + form, contact form), Services, Work, Pricing (15 cards → modal), Portfolio (filters + case pages), About, 404.
- Animations: headline word rise + underline draw, honeycomb with cursor light, rotating hex rings, scroll reveals, sticky stacking portfolio cards, marquee, hover glows. `prefers-reduced-motion` respected.
- Checked at 1440px and 390px, no horizontal scroll, no console errors.

## 2026-10-29
- Whole site translated to Ukrainian (all pages, data, forms, API errors, metadata). Headings font Sora → Onest (Sora has no Cyrillic). Hyphenation on headings so long words never overflow on phones.

## 2026-11-30
- CALM RAGE replaced ALUABRI as the first portfolio project.
- Site switched to English by default with a language switcher (EN / UA / RU / 中文). All copy in `src/i18n/dict/*.ts`; URLs: `/` (en), `/uk`, `/ru`, `/zh`. hreflang + canonical per page. Chinese uses system CJK fonts. Form API errors follow the visitor’s language; submissions store `lang`.

## 2026-12-05 — deployed
- GitHub: github.com/plvn-code/superio (private, branch `main`).
- Vercel: project `superio` in team **plvn** (`plvn1`, account danilpolovynkin2006), auto-deploys from `main` → https://superio-ten.vercel.app. `robots: noindex` still on.
- **Forms do not store anything on Vercel** (read-only disk): visitors see "Request received", the submission only appears in Vercel runtime logs (`[inbox:contact] could not store submission`). Needs Telegram/email delivery before real traffic.

## Placeholders — replace before launch
- `src/lib/site.ts` — email, phone and Telegram are real since 2026-12-07 (superio.it.dev@gmail.com, +380 67 105 53 05, @superio_IT; footer Telegram chip → channel @superio_news, Instagram @superio_it); LinkedIn / Behance links and location are still placeholders.
- `src/lib/projects.ts` — 2026-11-30: CALM RAGE (calmrage.store, `public/work/calmrage/`) replaced ALUABRI as the first project at the owner's request; ALUABRI screenshots stay in `public/work/aluabri/` in case it comes back. Earlier: ALUABRI added 2026-11-16 (screenshots of aluabri.vercel.app in `public/work/aluabri/`, WebP 1400×884 + 375×844 phone). LaSil (lasil.com.ua, Horoshop store) added 2026-11-17 in `public/work/lasil/`. BORIS UKRAINEC (borisukrainec.com) added 2026-11-22 in `public/work/boris-ukrainec/`. STRONG (strongclo.com) added 2026-12-06 in `public/work/strong/`. DOBROBUT (dobrobuts.com, home goods chain) added 2026-12-06 as 5th project in `public/work/dobrobut/` and as the first real partner (logo `public/partners/dobrobut.webp`, links to the site, white `is-light` card). CORSO (corsoedit.com) added 2026-12-08 as 6th project in `public/work/corso/`. Plumber SIARHEI (santehnikwarszawa.pl) added 2026-12-10 as 7th project (category sites) in `public/work/siarhei/`. Order since 2026-12-06: CALM RAGE, DOBROBUT, BORIS UKRAINEC, STRONG, LaSil, CORSO (owner’s request; home stack shows the first 4, so LaSil is only on /portfolio). 2 placeholder projects ("Project Name") and 7 partners ("Партнер") remain; partner industries in `partners.industries` follow the `partnerBase` order. When ALUABRI moves to aluabri.com.ua, update its `url` and result text. Add covers to `public/work/<slug>/`, partner logos/photos.
- `reviews.items` in each dictionary — 6 SAMPLE reviews ("Ім’я клієнта"). Must be replaced with real ones.
- `src/lib/content.ts` (planBase) — prices set by the owner 2026-11-06 (Landing, Online Store, Web Platform removed; CRM and a basic Telegram bot added). Still estimates: AI Video, AI Photos, Presentation, and timelines/"includes" of the new low prices.
- Domain **superio-it.com** (bought via Vercel 2026-12-05, Vercel DNS; www → 308 to apex) is the metadataBase. `robots: noindex` until launch.

## Next
- Real projects / partners from the owner.
- Form delivery: send contact requests and new reviews to Telegram bot or email (Resend) — current file storage does not work on Vercel.
- Review moderation flow (approve from Telegram → publish).

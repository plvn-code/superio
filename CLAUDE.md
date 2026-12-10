# Superio — IT agency website (own project)

Website for **Superio**, the owner's own digital agency (web design, development, apps, self-order kiosks, AI assistants, Telegram bots, AI video/photo, design, SEO, dedicated developer). Black / orange style from the hexagon "S" logo (`~/Desktop/SUPERIO LOGO/`, copies in `public/brand/`). References: sinergodata.com (portfolio stack, services list, contact) and visience.ro/en (partners slider, pricing).

**Talk to the user in Russian.** The site is **multilingual since 2026-11-30**: English (default, no URL prefix) + Ukrainian `/uk`, Russian `/ru`, Chinese `/zh`. Every visible string lives in `src/i18n/dict/{en,uk,ru,zh}.ts` — add new text to all four (`uk`/`ru`/`zh` are typed as `Dict = typeof en`, so tsc fails on a missing key). Use ’ for apostrophes, «» in uk/ru, plural forms via `plural()` in `src/i18n/config.ts`.

Read `docs/STATUS.md` first (done / placeholders / next).

## Commands

```bash
npm run dev                         # port 3003 (3000 sili wear, 3001 calmrage, 3002 lasil)
npm run build && npm start          # production on :3003
npm run lint && npx tsc --noEmit    # must stay clean
open -a "Google Chrome" http://localhost:3003
```

## Deploy

GitHub `plvn-code/superio` (private, `main`) → Vercel project `superio`, auto-deploy on push → **https://superio-it.com**. Since 2026-12-09 the Vercel project + domain belong to another account (deploy statuses point to vladgogals-projects), so the plvn CLI can no longer manage it — just push to `main`. Andrii (burialoleg61@gmail.com) also pushes to `main`: always `git fetch` and rebase before pushing. Form submissions are NOT stored on Vercel yet (see docs/STATUS.md).

## Stack

Next.js 15 App Router · React 19 · TypeScript strict · plain CSS (`src/app/globals.css`, tokens in `:root`) · next/font (Onest display — Cyrillic; Sora only for the Latin `superıo` wordmark; Manrope body; JetBrains Mono labels — all with the `cyrillic` subset). No DB.

## Layout

```
src/middleware.ts   "/x" → rewrite to /en/x; "/en/x" → 308 to "/x"
src/i18n/           config.ts (locales, href(), splitPath, plural) · dict/*.ts (all copy) · meta.ts (resolveLang, hreflang)
src/app/[lang]/     root layout (html lang) · / · /services · /work · /pricing · /portfolio · /portfolio/[slug] · /about · not-found · [...rest]
                    api/contact, api/reviews → validate + append to data/inbox/*.jsonl (local only)
src/components/     Header (+ LangSwitch dropdown), Footer, Logo (SVG trace of the mark), Effects ([data-reveal] + .spot glow),
                    HexField (honeycomb bg with cursor light), Mockup (real project = screenshot in browser frame + phone via `cover`/`mobile`; placeholders = drawn UI),
                    ServicesAccordion, PricingGrid (cards + <dialog>), PortfolioGrid, CtaBand, PageHero, Marquee
src/components/home Hero, Partners (slider), PortfolioStack (sticky stacking cards), Reviews + ReviewForm, Contact + ContactForm
src/lib/            ids.ts (all ids) · content.ts (prices, images, icons + getServices/getPlans/getProjects/getPartners/getReviews per lang) · site.ts (contacts, getNav)
```

Build links with `href(lang, path)`. Contact = `href(lang, "/#contact")`. Pricing "Request this" = `/?interest=<id>#contact` (preselects the chip). Client components get only the dictionary parts they need as props (never import `getDict` in a client component — it would bundle all four languages).

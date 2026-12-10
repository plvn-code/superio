/**
 * Language-neutral data (prices, images, icons, ids) merged with the text of
 * one language from src/i18n/dict. Projects, partners, reviews, contacts and
 * prices are still partly PLACEHOLDERS — see docs/STATUS.md.
 */
import type { IconName } from "@/components/Icons";
import { getDict } from "@/i18n";
import type { Lang } from "@/i18n/config";
import type { InterestId, PlanId, PricingCategoryId, ProjectCategoryId, ProjectSlug, ServiceId, UnitId } from "./ids";

/* ---------- Services ---------- */

const serviceIcons: Record<ServiceId, IconName> = {
  design: "pen", websites: "browser", apps: "phone", kiosk: "kiosk", ai: "spark",
  bots: "bot", "ai-content": "camera", seo: "gauge", creative: "layers", support: "shield",
};

export function getServices(lang: Lang) {
  const t = getDict(lang).services;
  return (Object.keys(serviceIcons) as ServiceId[]).map((id) => ({ id, icon: serviceIcons[id], ...t[id] }));
}
export type Service = ReturnType<typeof getServices>[number];

/** Tech strip on the home page and Work page. */
export const stack = [
  "Next.js", "React", "TypeScript", "Node.js", "React Native", "Flutter", "Python",
  "WordPress", "Shopify", "Webflow", "Figma", "OpenAI", "Claude", "Telegram API", "Stripe", "Vercel",
];

/* ---------- Pricing ---------- */

type PlanBase = { id: PlanId; interest: InterestId; category: PricingCategoryId; price: string; unit?: UnitId; featured?: boolean };

/** Starting prices set by the owner (2026-11-06); AI video / photo and presentation are still estimates. */
const planBase: PlanBase[] = [
  // "Popular" plans come first so they fill the first row of the grid.
  { id: "business", interest: "website", category: "web", price: "$250", featured: true },
  { id: "seo", interest: "seo", category: "growth", price: "$180", featured: true },
  { id: "crm", interest: "crm", category: "apps", price: "$559", featured: true },
  { id: "mobile", interest: "app", category: "apps", price: "$500" },
  { id: "kiosk", interest: "kiosk", category: "apps", price: "$800" },
  { id: "ai-assistant", interest: "ai", category: "ai", price: "$500" },
  { id: "bot", interest: "bot", category: "ai", price: "$180" },
  { id: "bot-basic", interest: "bot", category: "ai", price: "$100" },
  { id: "ai-video", interest: "ai-content", category: "design", price: "$290", unit: "video" },
  { id: "ai-photo", interest: "ai-content", category: "design", price: "$150", unit: "photos10" },
  { id: "branding", interest: "design", category: "design", price: "$100" },
  { id: "presentation", interest: "design", category: "design", price: "$190" },
  { id: "support", interest: "seo", category: "growth", price: "$80", unit: "month" },
  { id: "developer", interest: "developer", category: "growth", price: "$449", unit: "month" },
];

export function getPlans(lang: Lang) {
  const t = getDict(lang).pricing;
  return planBase.map((p) => ({
    ...p,
    ...t.plans[p.id],
    categoryLabel: t.categories[p.category],
    unitLabel: p.unit ? t.units[p.unit] : undefined,
  }));
}
export type Plan = ReturnType<typeof getPlans>[number];

/* ---------- Projects ---------- */

export type MockLayout = "store" | "corporate" | "app" | "landing" | "dashboard" | "bot";

type ProjectBase = {
  slug: ProjectSlug;
  category: Exclude<ProjectCategoryId, "all">;
  year: string;
  url?: string;
  /** Desktop screenshot (1400×884 WebP) — shown in a browser frame instead of the drawn mockup. */
  cover?: string;
  /** Phone screenshot (375×844) shown next to the cover. */
  mobile?: string;
  /** Case-page screenshots; captions come from the dictionary in the same order. */
  gallery?: string[];
  /** Drawn mockup style while there is no cover image. */
  mock: { layout: MockLayout; tone: number };
};

const shots = (slug: string, names: string[]) => names.map((n) => `/work/${slug}/${n}.webp`);

/**
 * Portfolio order = order on the home page stack (first 4) and the portfolio grid.
 * ALUABRI was taken off on 2026-11-30 (screenshots kept in /public/work/aluabri).
 */
const projectBase: ProjectBase[] = [
  {
    slug: "calmrage", category: "stores", year: "2026", url: "https://www.calmrage.store/",
    cover: "/work/calmrage/cover.webp", mobile: "/work/calmrage/mobile.webp",
    gallery: shots("calmrage", ["drop", "story", "set", "fabric", "catalog", "product"]),
    mock: { layout: "store", tone: 2 },
  },
  {
    slug: "dobrobut", category: "stores", year: "2026", url: "https://www.dobrobuts.com/",
    cover: "/work/dobrobut/cover.webp", mobile: "/work/dobrobut/mobile.webp",
    gallery: shots("dobrobut", ["hits", "news", "catalog", "category", "product", "reviews"]),
    mock: { layout: "store", tone: 4 },
  },
  {
    slug: "boris-ukrainec", category: "stores", year: "2026", url: "https://www.borisukrainec.com/",
    cover: "/work/boris-ukrainec/cover.webp", mobile: "/work/boris-ukrainec/mobile.webp",
    gallery: shots("boris-ukrainec", ["sneakers", "original", "catalog", "product", "winter", "store"]),
    mock: { layout: "store", tone: 4 },
  },
  {
    slug: "strong", category: "stores", year: "2026", url: "https://strongclo.com/",
    cover: "/work/strong/cover.webp", mobile: "/work/strong/mobile.webp",
    gallery: shots("strong", ["wardrobe", "story", "puffers", "production", "catalog", "product"]),
    mock: { layout: "store", tone: 1 },
  },
  {
    slug: "lasil", category: "stores", year: "2026", url: "https://lasil.com.ua/",
    cover: "/work/lasil/cover.webp", mobile: "/work/lasil/mobile.webp",
    gallery: shots("lasil", ["collections", "category", "product", "set", "hits", "cover"]),
    mock: { layout: "store", tone: 0 },
  },
  {
    slug: "corso", category: "stores", year: "2026", url: "https://corsoedit.com/",
    cover: "/work/corso/cover.webp", mobile: "/work/corso/mobile.webp",
    gallery: shots("corso", ["newin", "edit", "fabric", "lookbook", "catalog", "product"]),
    mock: { layout: "store", tone: 2 },
  },
  {
    slug: "siarhei", category: "sites", year: "2026", url: "https://santehnikwarszawa.pl/en/",
    cover: "/work/siarhei/cover.webp", mobile: "/work/siarhei/mobile.webp",
    gallery: shots("siarhei", ["services", "about", "work", "reviews", "steps", "works"]),
    mock: { layout: "corporate", tone: 1 },
  },
  { slug: "project-three", category: "apps", year: "2026", mock: { layout: "app", tone: 2 } },
  { slug: "project-four", category: "ai", year: "2026", mock: { layout: "bot", tone: 3 } },
];

export const projectSlugList = projectBase.map((p) => p.slug);

export function getProjects(lang: Lang) {
  const d = getDict(lang);
  return projectBase.map(({ gallery, ...p }) => {
    const t = d.projects[p.slug];
    return {
      ...p,
      title: t.title,
      kind: t.kind,
      tags: t.tags,
      summary: t.summary,
      challenge: t.challenge,
      solution: t.solution,
      result: t.result,
      categoryLabel: d.portfolio.categories[p.category],
      gallery: gallery?.map((src, i) => ({ src, caption: t.captions[i] ?? "" })),
    };
  });
}
export type Project = ReturnType<typeof getProjects>[number];

/* ---------- Partners (first ones real, the rest PLACEHOLDERS) ---------- */

/** `light` = logo on a white card (logos supplied on a white background). `industries[i]` in the dictionaries matches this order. */
type PartnerBase = { name?: string; logo?: string; url?: string; light?: boolean };

const partnerBase: PartnerBase[] = [
  { name: "ДОБРОБУТ", logo: "/partners/dobrobut.webp", url: "https://www.dobrobuts.com/", light: true },
  ...Array.from({ length: 7 }, () => ({})),
];

export function getPartners(lang: Lang) {
  const t = getDict(lang).partners;
  return partnerBase.map((p, i) => ({ ...p, name: p.name ?? t.name, industry: t.industries[i] ?? "" }));
}
export type Partner = ReturnType<typeof getPartners>[number];

/* ---------- Reviews (SAMPLE placeholders — replace with real ones) ---------- */

export function getReviews(lang: Lang) {
  return getDict(lang).reviews.items.map((r) => ({ ...r, rating: 5 as const }));
}

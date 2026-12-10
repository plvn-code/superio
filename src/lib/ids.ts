/** Language-neutral ids. Every dictionary in src/i18n/dict must have text for each of them. */

export const serviceIds = ["design", "websites", "apps", "kiosk", "ai", "bots", "ai-content", "seo", "creative", "support"] as const;
export type ServiceId = (typeof serviceIds)[number];

export const interestIds = [
  "website", "ecommerce", "app", "kiosk", "ai", "bot", "ai-content", "design", "crm", "seo", "developer", "other",
] as const;
export type InterestId = (typeof interestIds)[number];

export const budgetIds = ["lt1k", "1to3k", "3to10k", "10kplus", "unsure"] as const;
export type BudgetId = (typeof budgetIds)[number];

export const pricingCategoryIds = ["web", "apps", "ai", "design", "growth"] as const;
export type PricingCategoryId = (typeof pricingCategoryIds)[number];

export const unitIds = ["month", "video", "photos10"] as const;
export type UnitId = (typeof unitIds)[number];

export const planIds = [
  "business", "mobile", "kiosk", "ai-assistant", "bot", "bot-basic", "ai-video", "ai-photo",
  "branding", "presentation", "seo", "support", "developer", "crm",
] as const;
export type PlanId = (typeof planIds)[number];

export const projectCategoryIds = ["all", "sites", "stores", "apps", "ai", "design"] as const;
export type ProjectCategoryId = (typeof projectCategoryIds)[number];

export const projectSlugs = ["calmrage", "dobrobut", "boris-ukrainec", "strong", "lasil", "corso", "siarhei", "project-three", "project-four"] as const;
export type ProjectSlug = (typeof projectSlugs)[number];

export const navIds = ["services", "work", "pricing", "portfolio", "about", "contact"] as const;
export type NavId = (typeof navIds)[number];

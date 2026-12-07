import { getDict } from "@/i18n";
import { href, type Lang } from "@/i18n/config";
import { navIds, type NavId } from "./ids";

/**
 * Contacts and socials (language-neutral). Email, phone and Telegram are real (2026-12-07);
 * Instagram, LinkedIn and Behance links are still PLACEHOLDERS (see docs/STATUS.md).
 */
export const site = {
  name: "Superio",
  email: "superio.it.dev@gmail.com",
  phone: "+380 67 105 53 05",
  telegram: "superio_IT",
  socials: [
    { label: "Instagram", href: "https://www.instagram.com/superio_it/" },
    { label: "Telegram", href: "https://t.me/superio_news" },
    { label: "LinkedIn", href: "https://linkedin.com/" },
    { label: "Behance", href: "https://behance.net/" },
  ],
} as const;

const navPaths: Record<NavId, string> = {
  services: "/services",
  work: "/work",
  pricing: "/pricing",
  portfolio: "/portfolio",
  about: "/about",
  contact: "/#contact",
};

export function getNav(lang: Lang) {
  const t = getDict(lang).nav;
  return navIds.map((id) => ({ id, label: t[id], href: href(lang, navPaths[id]) }));
}
export type NavItem = ReturnType<typeof getNav>[number];

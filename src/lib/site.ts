import { getDict } from "@/i18n";
import { href, type Lang } from "@/i18n/config";
import { navIds, type NavId } from "./ids";

/**
 * Contacts and socials (language-neutral). Contact details are PLACEHOLDERS —
 * replace them with the real ones before launch (see docs/STATUS.md).
 */
export const site = {
  name: "Superio",
  email: "hello@superio.agency",
  phone: "+380 00 000 00 00",
  telegram: "superio_agency",
  socials: [
    { label: "Instagram", href: "https://instagram.com/" },
    { label: "Telegram", href: "https://t.me/" },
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

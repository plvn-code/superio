/**
 * Languages. English is the default and lives at the root (/services);
 * the others are prefixed (/uk/services, /ru/services, /zh/services).
 * src/middleware.ts rewrites unprefixed URLs to the English route.
 */
export const locales = ["en", "uk", "ru", "zh"] as const;
export type Lang = (typeof locales)[number];
export const defaultLang: Lang = "en";

export const isLang = (v: string | undefined): v is Lang => !!v && (locales as readonly string[]).includes(v);

export const langMeta: Record<Lang, { label: string; short: string; html: string; og: string }> = {
  en: { label: "English", short: "EN", html: "en", og: "en_US" },
  uk: { label: "Українська", short: "UA", html: "uk", og: "uk_UA" },
  ru: { label: "Русский", short: "RU", html: "ru", og: "ru_RU" },
  zh: { label: "中文", short: "中文", html: "zh-CN", og: "zh_CN" },
};

/** Localized URL for a site path ("/", "/services", "/#contact", "/?interest=ai#contact"). */
export function href(lang: Lang, path = "/") {
  if (lang === defaultLang) return path;
  if (path === "/") return `/${lang}`;
  if (path.startsWith("/#") || path.startsWith("/?")) return `/${lang}${path.slice(1)}`;
  return `/${lang}${path}`;
}

/** Split a browser pathname into its language and the language-neutral path. */
export function splitPath(pathname: string): { lang: Lang; path: string } {
  const seg = pathname.split("/")[1];
  if (isLang(seg) && seg !== defaultLang) return { lang: seg, path: pathname.slice(seg.length + 1) || "/" };
  return { lang: defaultLang, path: pathname || "/" };
}

/** Index into [one, few, many] plural forms. */
export function pluralIndex(lang: Lang, n: number): 0 | 1 | 2 {
  if (lang === "zh") return 2;
  if (lang === "en") return n === 1 ? 0 : 2;
  const m10 = n % 10;
  const m100 = n % 100;
  if (m10 === 1 && m100 !== 11) return 0;
  if (m10 >= 2 && m10 <= 4 && (m100 < 12 || m100 > 14)) return 1;
  return 2;
}

/** plural("en", 3, ["{n} star", "{n} stars", "{n} stars"]) → "3 stars" */
export function plural(lang: Lang, n: number, forms: readonly [string, string, string]) {
  return forms[pluralIndex(lang, n)].replace("{n}", String(n));
}

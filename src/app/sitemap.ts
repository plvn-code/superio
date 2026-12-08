import type { MetadataRoute } from "next";
import { defaultLang, langMeta, locales, type Lang } from "@/i18n/config";
import { projectSlugList } from "@/lib/content";

const BASE = "https://superio-it.com";
const url = (lang: Lang, path: string) => `${BASE}${lang === defaultLang ? "" : `/${lang}`}${path === "/" ? (lang === defaultLang ? "/" : "") : path}`;

const paths = ["/", "/services", "/work", "/pricing", "/portfolio", "/about", ...projectSlugList.map((s) => `/portfolio/${s}`)];

export default function sitemap(): MetadataRoute.Sitemap {
  return paths.flatMap((path) =>
    locales.map((lang) => ({
      url: url(lang, path),
      changeFrequency: "monthly" as const,
      priority: path === "/" ? 1 : path.startsWith("/portfolio/") ? 0.6 : 0.8,
      alternates: {
        languages: { ...Object.fromEntries(locales.map((l) => [langMeta[l].html, url(l, path)])), "x-default": url(defaultLang, path) },
      },
    })),
  );
}

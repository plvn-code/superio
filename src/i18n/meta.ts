import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { defaultLang, href, isLang, langMeta, locales, type Lang } from "./config";

export type LangParams = { params: Promise<{ lang: string }> };

/** Read and validate the [lang] segment. */
export async function resolveLang(params: Promise<{ lang: string }>): Promise<Lang> {
  const { lang } = await params;
  if (!isLang(lang)) notFound();
  return lang;
}

/** Title/description plus canonical and hreflang links for one page. */
export function pageMeta(lang: Lang, path: string, title?: string, description?: string): Metadata {
  return {
    ...(title ? { title } : {}),
    ...(description ? { description } : {}),
    alternates: {
      canonical: href(lang, path),
      languages: {
        ...Object.fromEntries(locales.map((l) => [langMeta[l].html, href(l, path)])),
        "x-default": href(defaultLang, path),
      },
    },
  };
}

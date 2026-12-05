import type { Metadata, Viewport } from "next";
import { JetBrains_Mono, Manrope, Onest, Sora } from "next/font/google";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { Effects } from "@/components/Effects";
import { getDict } from "@/i18n";
import { langMeta, locales } from "@/i18n/config";
import { pageMeta, resolveLang, type LangParams } from "@/i18n/meta";
import { getNav } from "@/lib/site";
import "../globals.css";

// Onest for headings (Latin + Cyrillic); Sora only for the Latin "superıo" wordmark (needs latin-ext for the dotless ı).
// Chinese glyphs fall back to the system CJK font (PingFang / Microsoft YaHei / Noto Sans SC), see globals.css.
const display = Onest({ subsets: ["cyrillic", "latin"], weight: ["400", "500", "600", "700", "800"], variable: "--font-display" });
const logo = Sora({ subsets: ["latin", "latin-ext"], weight: ["700"], variable: "--font-logo" });
const body = Manrope({ subsets: ["cyrillic", "latin"], weight: ["400", "500", "600", "700"], variable: "--font-body" });
const mono = JetBrains_Mono({ subsets: ["cyrillic", "latin"], weight: ["400", "500"], variable: "--font-mono" });

export const dynamicParams = false;

export function generateStaticParams() {
  return locales.map((lang) => ({ lang }));
}

export async function generateMetadata({ params }: LangParams): Promise<Metadata> {
  const lang = await resolveLang(params);
  const t = getDict(lang).meta;
  return {
    metadataBase: new URL("https://superio.agency"),
    title: { default: t.title, template: "%s · Superio" },
    description: t.description,
    openGraph: {
      title: t.title,
      description: t.description,
      images: ["/brand/superio-logo-wide.png"],
      type: "website",
      locale: langMeta[lang].og,
    },
    ...pageMeta(lang, "/"),
    // Not launched yet — keep out of search results until the real content is in.
    robots: { index: false, follow: false },
  };
}

export const viewport: Viewport = { themeColor: "#070707" };

export default async function RootLayout({ children, params }: { children: React.ReactNode } & LangParams) {
  const lang = await resolveLang(params);
  const d = getDict(lang);
  return (
    <html lang={langMeta[lang].html} data-scroll-behavior="smooth" className={`${display.variable} ${logo.variable} ${body.variable} ${mono.variable}`}>
      <body>
        <a href="#main" className="skip-link">
          {d.meta.skip}
        </a>
        <Header lang={lang} nav={getNav(lang)} t={d.header} />
        <main id="main">{children}</main>
        <Footer lang={lang} />
        <Effects />
      </body>
    </html>
  );
}

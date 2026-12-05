import type { Metadata } from "next";
import { PageHero } from "@/components/PageHero";
import { PortfolioGrid } from "@/components/PortfolioGrid";
import { CtaBand } from "@/components/CtaBand";
import { getDict } from "@/i18n";
import { pageMeta, resolveLang, type LangParams } from "@/i18n/meta";
import { getProjects } from "@/lib/content";

export async function generateMetadata({ params }: LangParams): Promise<Metadata> {
  const lang = await resolveLang(params);
  const t = getDict(lang).portfolio;
  return pageMeta(lang, "/portfolio", t.metaTitle, t.metaDescription);
}

export default async function PortfolioPage({ params }: LangParams) {
  const lang = await resolveLang(params);
  const t = getDict(lang).portfolio;
  return (
    <>
      <PageHero
        eyebrow={t.eyebrow}
        title={
          <>
            {t.titleBefore} <span className="accent">{t.titleAccent}</span>
          </>
        }
        sub={t.sub}
      />
      <section className="section portfolio-section">
        <div className="container">
          <PortfolioGrid
            lang={lang}
            projects={getProjects(lang)}
            t={{ filter: t.filter, viewCase: t.viewCase, empty: t.empty, mobile: t.mobile, categories: t.categories }}
          />
        </div>
      </section>
      <CtaBand lang={lang} title={t.ctaTitle} text={t.ctaText} />
    </>
  );
}

import type { Metadata } from "next";
import { PageHero } from "@/components/PageHero";
import { PricingGrid } from "@/components/PricingGrid";
import { CtaBand } from "@/components/CtaBand";
import { getDict } from "@/i18n";
import { pageMeta, resolveLang, type LangParams } from "@/i18n/meta";
import { getPlans } from "@/lib/content";

export async function generateMetadata({ params }: LangParams): Promise<Metadata> {
  const lang = await resolveLang(params);
  const t = getDict(lang).pricing;
  return pageMeta(lang, "/pricing", t.metaTitle, t.metaDescription);
}

export default async function PricingPage({ params }: LangParams) {
  const lang = await resolveLang(params);
  const t = getDict(lang).pricing;
  // The grid only needs the labels; plan texts arrive merged via getPlans().
  const { plans, faq, units, ...labels } = t;
  void plans;
  void units;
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

      <section className="section pricing-section">
        <div className="container">
          <PricingGrid lang={lang} plans={getPlans(lang)} t={labels} />
        </div>
      </section>

      <section className="section section-alt">
        <div className="container faq-grid">
          <div className="section-head" data-reveal>
            <p className="eyebrow">{t.faqEyebrow}</p>
            <h2 className="h2">
              {t.faqBefore} <span className="accent">{t.faqAccent}</span>
            </h2>
          </div>
          <div className="faq">
            {faq.map((f) => (
              <details key={f.q} data-reveal>
                <summary>
                  {f.q}
                  <span className="faq-plus" aria-hidden="true" />
                </summary>
                <p className="muted">{f.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <CtaBand lang={lang} title={t.ctaTitle} text={t.ctaText} />
    </>
  );
}

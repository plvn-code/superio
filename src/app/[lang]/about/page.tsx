import type { Metadata } from "next";
import { PageHero } from "@/components/PageHero";
import { CtaBand } from "@/components/CtaBand";
import { LogoMark } from "@/components/Logo";
import { getDict } from "@/i18n";
import { pageMeta, resolveLang, type LangParams } from "@/i18n/meta";

export async function generateMetadata({ params }: LangParams): Promise<Metadata> {
  const lang = await resolveLang(params);
  const t = getDict(lang).about;
  return pageMeta(lang, "/about", t.metaTitle, t.metaDescription);
}

export default async function AboutPage({ params }: LangParams) {
  const lang = await resolveLang(params);
  const t = getDict(lang).about;
  return (
    <>
      <PageHero
        eyebrow={t.eyebrow}
        title={
          <>
            {t.titleBefore} <span className="accent">{t.titleAccent}</span>
          </>
        }
      />

      <section className="section">
        <div className="container about-grid">
          <div className="about-mark" data-reveal aria-hidden="true">
            <LogoMark size={300} />
          </div>
          <div className="about-text" data-reveal>
            <p className="lead">{t.lead}</p>
            <p className="muted">
              {t.bodyBefore}
              <em>{t.bodyEm}</em>
              {t.bodyAfter}
            </p>
          </div>
        </div>
      </section>

      <section className="section section-alt">
        <div className="container">
          <div className="section-head" data-reveal>
            <p className="eyebrow">{t.valuesEyebrow}</p>
            <h2 className="h2">
              {t.valuesBefore} <span className="accent">{t.valuesAccent}</span>
            </h2>
          </div>
          <div className="promise-grid">
            {t.values.map((v, i) => (
              <article className="promise spot" key={v.title} data-reveal style={{ transitionDelay: `${i * 80}ms` }}>
                <span className="process-n mono">{String(i + 1).padStart(2, "0")}</span>
                <h3>{v.title}</h3>
                <p className="muted">{v.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <CtaBand lang={lang} title={t.ctaTitle} text={t.ctaText} />
    </>
  );
}

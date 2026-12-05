import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "@/components/PageHero";
import { Marquee } from "@/components/Marquee";
import { Icon } from "@/components/Icons";
import { getDict } from "@/i18n";
import { href } from "@/i18n/config";
import { pageMeta, resolveLang, type LangParams } from "@/i18n/meta";
import { stack } from "@/lib/content";

export async function generateMetadata({ params }: LangParams): Promise<Metadata> {
  const lang = await resolveLang(params);
  const t = getDict(lang).work;
  return pageMeta(lang, "/work", t.metaTitle, t.metaDescription);
}

export default async function WorkPage({ params }: LangParams) {
  const lang = await resolveLang(params);
  const d = getDict(lang);
  const t = d.work;
  let n = 0;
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

      <section className="section">
        <div className="container">
          {t.areas.map((area) => (
            <div className="work-group" key={area.group}>
              <div className="work-group-label" data-reveal>
                <span className="mono">{area.items.length.toString().padStart(2, "0")}</span>
                <h2 className="h3">{area.group}</h2>
              </div>
              <ul className="work-list">
                {area.items.map((it) => {
                  n += 1;
                  return (
                    <li key={it.title} className="work-row" data-reveal>
                      <span className="mono work-n">{String(n).padStart(2, "0")}</span>
                      <span className="work-title">{it.title}</span>
                      <span className="work-text">{it.text}</span>
                      <Icon name="arrowUpRight" size={22} className="work-arrow" />
                    </li>
                  );
                })}
              </ul>
            </div>
          ))}
        </div>
      </section>

      <section className="section section-alt">
        <div className="container">
          <div className="section-head" data-reveal>
            <p className="eyebrow">{t.processEyebrow}</p>
            <h2 className="h2">
              {t.processBefore} <span className="accent">{t.processAccent}</span>
            </h2>
          </div>
          <ol className="process">
            {d.process.map((p, i) => (
              <li key={p.title} className="process-step spot" data-reveal style={{ transitionDelay: `${(i % 3) * 90}ms` }}>
                <span className="process-n mono">{String(i + 1).padStart(2, "0")}</span>
                <h3>{p.title}</h3>
                <p className="muted">{p.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="section-head" data-reveal>
            <p className="eyebrow">{t.industriesEyebrow}</p>
            <h2 className="h2">{t.industriesTitle}</h2>
          </div>
          <ul className="industry-cloud" data-reveal>
            {t.industries.map((x) => (
              <li key={x}>{x}</li>
            ))}
          </ul>
        </div>
      </section>

      <Marquee items={stack} reverse />

      <section className="section work-cta">
        <div className="container center" data-reveal>
          <p className="eyebrow">{t.proofEyebrow}</p>
          <h2 className="h2">
            {t.proofBefore} <span className="accent">{t.proofAccent}</span>
          </h2>
          <Link href={href(lang, "/portfolio")} className="btn btn-primary btn-xl">
            {t.button} <Icon name="arrow" size={20} />
          </Link>
        </div>
      </section>
    </>
  );
}

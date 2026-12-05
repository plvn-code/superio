import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "@/components/PageHero";
import { ServicesAccordion } from "@/components/ServicesAccordion";
import { CtaBand } from "@/components/CtaBand";
import { Icon, type IconName } from "@/components/Icons";
import { getDict } from "@/i18n";
import { href } from "@/i18n/config";
import { pageMeta, resolveLang, type LangParams } from "@/i18n/meta";
import { getServices } from "@/lib/content";

export async function generateMetadata({ params }: LangParams): Promise<Metadata> {
  const lang = await resolveLang(params);
  const t = getDict(lang).servicesPage;
  return pageMeta(lang, "/services", t.metaTitle, t.metaDescription);
}

const promiseIcons: IconName[] = ["shield", "clock", "check", "gauge"];

export default async function ServicesPage({ params }: LangParams) {
  const lang = await resolveLang(params);
  const t = getDict(lang).servicesPage;
  const services = getServices(lang);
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
      >
        <ul className="svc-jump">
          {services.map((s) => (
            <li key={s.id}>
              <Link href={href(lang, `/services#${s.id}`)}>{s.title}</Link>
            </li>
          ))}
        </ul>
      </PageHero>

      <section className="section">
        <div className="container">
          <ServicesAccordion
            services={services}
            t={{ quote: t.quote, pricing: t.pricing, contactHref: href(lang, "/#contact"), pricingHref: href(lang, "/pricing") }}
          />
        </div>
      </section>

      <section className="section section-alt">
        <div className="container">
          <div className="section-head" data-reveal>
            <p className="eyebrow">{t.whyEyebrow}</p>
            <h2 className="h2">
              {t.whyBefore} <span className="accent">{t.whyAccent}</span>
            </h2>
          </div>
          <div className="promise-grid">
            {t.promises.map((p, i) => (
              <article className="promise spot" key={p.title} data-reveal style={{ transitionDelay: `${i * 80}ms` }}>
                <span className="promise-icon">
                  <Icon name={promiseIcons[i] ?? "check"} size={24} />
                </span>
                <h3>{p.title}</h3>
                <p className="muted">{p.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <CtaBand lang={lang} />
    </>
  );
}

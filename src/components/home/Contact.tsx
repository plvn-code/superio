import { getDict } from "@/i18n";
import type { Lang } from "@/i18n/config";
import { interestIds, budgetIds } from "@/lib/ids";
import { site } from "@/lib/site";
import { Icon } from "../Icons";
import { ContactForm } from "./ContactForm";

export function Contact({ lang }: { lang: Lang }) {
  const d = getDict(lang);
  const t = d.contact;
  return (
    <section className="section contact" id="contact">
      <div className="contact-bg" aria-hidden="true" />
      <div className="container contact-grid">
        <div className="contact-info" data-reveal>
          <p className="eyebrow">{t.eyebrow}</p>
          <h2 className="h2">
            {t.titleBefore} <span className="accent">{t.titleAccent}</span>
          </h2>
          <p className="section-sub">{t.sub}</p>

          <ul className="contact-channels">
            <li>
              <a href={`mailto:${site.email}`} className="spot">
                <span className="ch-icon">
                  <Icon name="mail" />
                </span>
                <span>
                  <span className="ch-label">{t.email}</span>
                  {site.email}
                </span>
              </a>
            </li>
            <li>
              <a href={`https://t.me/${site.telegram}`} target="_blank" rel="noopener noreferrer" className="spot">
                <span className="ch-icon">
                  <Icon name="send" />
                </span>
                <span>
                  <span className="ch-label">{t.telegram}</span>@{site.telegram}
                </span>
              </a>
            </li>
            <li>
              <a href={`tel:${site.phone.replace(/\s/g, "")}`} className="spot">
                <span className="ch-icon">
                  <Icon name="phoneCall" />
                </span>
                <span>
                  <span className="ch-label">{t.phone}</span>
                  {site.phone}
                </span>
              </a>
            </li>
          </ul>

          <ol className="contact-steps">
            {t.steps.map((s, i) => (
              <li key={s.title}>
                <span className="mono">0{i + 1}</span>
                <div>
                  <strong>{s.title}</strong>
                  <p className="muted">{s.text}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>

        <div data-reveal style={{ transitionDelay: "120ms" }}>
          <ContactForm
            lang={lang}
            t={d.contactForm}
            interests={interestIds.map((id) => ({ id, label: d.interests[id] }))}
            budgets={budgetIds.map((id) => ({ id, label: d.budgets[id] }))}
          />
        </div>
      </div>
    </section>
  );
}

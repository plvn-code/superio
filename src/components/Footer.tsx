import Link from "next/link";
import { getDict } from "@/i18n";
import { href, type Lang } from "@/i18n/config";
import { getServices } from "@/lib/content";
import { getNav, site } from "@/lib/site";
import { Logo } from "./Logo";
import { Icon } from "./Icons";

export function Footer({ lang }: { lang: Lang }) {
  const d = getDict(lang);
  const t = d.footer;
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-cta" data-reveal>
          <p className="eyebrow">{t.eyebrow}</p>
          <Link href={href(lang, "/#contact")} className="footer-cta-link">
            {t.ctaBefore} <span className="accent">{t.ctaAccent}</span>
            <span className="footer-cta-arrow">
              <Icon name="arrowUpRight" size={40} />
            </span>
          </Link>
        </div>

        <div className="footer-grid">
          <div className="footer-brand">
            <Logo size={38} />
            <p>{d.meta.tagline}</p>
            <div className="footer-socials">
              {site.socials.map((s) => (
                <a key={s.label} href={s.href} target="_blank" rel="noopener noreferrer">
                  {s.label}
                </a>
              ))}
            </div>
          </div>

          <div>
            <h3 className="footer-title">{t.navigation}</h3>
            <ul>
              {getNav(lang).map((n) => (
                <li key={n.id}>
                  <Link href={n.href}>{n.label}</Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="footer-title">{t.services}</h3>
            <ul>
              {getServices(lang)
                .slice(0, 7)
                .map((s) => (
                  <li key={s.id}>
                    <Link href={href(lang, `/services#${s.id}`)}>{s.title}</Link>
                  </li>
                ))}
            </ul>
          </div>

          <div>
            <h3 className="footer-title">{t.contact}</h3>
            <ul>
              <li>
                <a href={`mailto:${site.email}`}>{site.email}</a>
              </li>
              <li>
                <a href={`tel:${site.phone.replace(/\s/g, "")}`}>{site.phone}</a>
              </li>
              <li>
                <a href={`https://t.me/${site.telegram}`} target="_blank" rel="noopener noreferrer">
                  Telegram @{site.telegram}
                </a>
              </li>
              <li className="muted">{d.meta.location}</li>
            </ul>
          </div>
        </div>

        <div className="footer-bottom">
          <span>
            © {new Date().getFullYear()} Superio. {t.rights}
          </span>
          <span className="mono">{t.credit}</span>
        </div>
      </div>
    </footer>
  );
}

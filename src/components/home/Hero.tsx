import Link from "next/link";
import { getDict } from "@/i18n";
import { href, type Lang } from "@/i18n/config";
import { HexField } from "../HexField";
import { Icon } from "../Icons";
import { LogoMark } from "../Logo";

export function Hero({ lang }: { lang: Lang }) {
  const t = getDict(lang).hero;
  let w = 0;
  const delay = () => ({ animationDelay: `${120 + w++ * 70}ms` });
  return (
    <section className="hero">
      <HexField />
      <div className="hero-glow" aria-hidden="true" />
      <div className="hero-emblem" aria-hidden="true">
        <svg className="hero-rings" viewBox="-100 -100 200 200">
          <defs>
            <linearGradient id="ringGrad" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0" stopColor="#ff6a00" stopOpacity="0.9" />
              <stop offset="0.5" stopColor="#ff6a00" stopOpacity="0.05" />
              <stop offset="1" stopColor="#ff6a00" stopOpacity="0.6" />
            </linearGradient>
          </defs>
          {[96, 74, 52].map((r, i) => (
            <g key={r} className={`hero-ring hero-ring-${i + 1}`}>
              <polygon
                points={[0, 60, 120, 180, 240, 300]
                  .map((a) => {
                    const rad = ((a - 90) * Math.PI) / 180;
                    return `${(r * Math.cos(rad)).toFixed(2)},${(r * Math.sin(rad)).toFixed(2)}`;
                  })
                  .join(" ")}
              />
            </g>
          ))}
        </svg>
        <LogoMark size={260} className="hero-mark" />
      </div>

      <div className="container hero-inner">
        <p className="hero-badge">
          <span className="pulse" />
          {t.badge}
        </p>

        <h1 className="hero-title">
          {t.lines.map((line, i) => (
            <span className="hero-line" key={i}>
              {line.map((word, j) => (
                <span className="word" key={j}>
                  <span style={delay()}>{word}</span>
                </span>
              ))}
            </span>
          ))}
          <span className="hero-line hero-line-accent">
            {t.accentLead.map((word, j) => (
              <span className="word" key={j}>
                <span style={delay()}>{word}</span>
              </span>
            ))}
            <span className="word">
              <span className="accent" style={delay()}>
                {t.accentWord}
                <svg className="hero-underline" viewBox="0 0 300 14" preserveAspectRatio="none" aria-hidden="true">
                  <path d="M2 10 C 80 2, 200 2, 298 8" />
                </svg>
              </span>
            </span>
          </span>
        </h1>

        <div className="hero-bottom">
          <p className="hero-lead fade-up" style={{ animationDelay: "750ms" }}>
            {t.lead}
          </p>

          <div className="hero-actions fade-up" style={{ animationDelay: "870ms" }}>
            <Link href={href(lang, "/#contact")} className="btn btn-primary btn-lg">
              {t.primary}
              <Icon name="arrow" size={18} />
            </Link>
            <Link href={href(lang, "/portfolio")} className="btn btn-outline btn-lg">
              {t.portfolio}
            </Link>
            <Link href={href(lang, "/#reviews")} className="btn btn-ghost btn-lg">
              <Icon name="star" size={16} className="accent" />
              {t.review}
            </Link>
          </div>
        </div>

        <ul className="hero-facts fade-up" style={{ animationDelay: "1000ms" }}>
          {t.facts.map(([n, label]) => (
            <li key={n}>
              <span className="mono">{n}</span>
              {label}
            </li>
          ))}
        </ul>
      </div>

      <a href="#partners" className="hero-scroll" aria-label={t.scroll}>
        <span />
      </a>
    </section>
  );
}

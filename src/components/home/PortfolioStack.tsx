"use client";

import Link from "next/link";
import { useEffect, useRef } from "react";
import type { Dict } from "@/i18n";
import type { Project } from "@/lib/content";
import { Icon } from "../Icons";
import { Mockup } from "../Mockup";

/**
 * "See our portfolio" — cards pin one after another and stack up while
 * scrolling; a card that is being covered shrinks and dims slightly.
 */
export function PortfolioStack({
  projects,
  portfolioHref,
  t,
  mobileLabel,
}: {
  projects: Project[];
  /** Localized "/portfolio" path; project pages are `${portfolioHref}/${slug}`. */
  portfolioHref: string;
  t: Dict["stack"];
  mobileLabel: string;
}) {
  const list = useRef<HTMLDivElement>(null);
  const items = projects.slice(0, 4);

  useEffect(() => {
    const root = list.current;
    if (!root || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const cards = Array.from(root.querySelectorAll<HTMLElement>(".stack-card"));
    let raf = 0;
    const update = () => {
      raf = 0;
      cards.forEach((card, i) => {
        const next = cards[i + 1];
        if (!next) return;
        const a = card.getBoundingClientRect();
        const b = next.getBoundingClientRect();
        // 0 → next card far below, 1 → next card fully covers this one
        const p = Math.min(1, Math.max(0, 1 - (b.top - a.top) / a.height));
        card.style.setProperty("--p", p.toFixed(3));
      });
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  return (
    <section className="section portfolio-home" id="portfolio">
      <div className="container">
        <div className="section-head center" data-reveal>
          <p className="eyebrow">{t.eyebrow}</p>
          <h2 className="h2">
            {t.titleBefore} <span className="accent">{t.titleAccent}</span>
          </h2>
          <p className="section-sub">{t.sub}</p>
        </div>

        <div className="stack" ref={list}>
          {items.map((p, i) => (
            <article className="stack-card" key={p.slug} style={{ top: `calc(var(--header-h) + 24px + ${i * 18}px)` }}>
              <div className="stack-card-inner spot">
                <div className="stack-info">
                  <div className="stack-top">
                    <span className="mono stack-num">{String(i + 1).padStart(2, "0")} / {String(items.length).padStart(2, "0")}</span>
                    <span className="stack-kind">{p.kind}</span>
                  </div>
                  <h3 className="stack-title">{p.title}</h3>
                  <ul className="tags">
                    {p.tags.map((t) => (
                      <li key={t}>{t}</li>
                    ))}
                  </ul>
                  <p className="stack-summary">{p.summary}</p>
                  <Link href={`${portfolioHref}/${p.slug}`} className="btn btn-primary">
                    {t.view} <Icon name="arrowUpRight" size={18} />
                  </Link>
                </div>
                <div className="stack-visual">
                  <Mockup project={p} mobileLabel={mobileLabel} />
                </div>
              </div>
            </article>
          ))}
        </div>

        <div className="center-row" data-reveal>
          <Link href={portfolioHref} className="btn btn-outline btn-lg">
            {t.all} <Icon name="arrow" size={18} />
          </Link>
        </div>
      </div>
    </section>
  );
}

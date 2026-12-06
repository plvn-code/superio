"use client";

import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";
import type { Dict } from "@/i18n";
import type { Partner } from "@/lib/content";
import { Icon } from "../Icons";
import { LogoMark } from "../Logo";

/** "Our partners" — horizontal card slider with arrows, dots and mouse drag. */
export function Partners({ partners, portfolioHref, t }: { partners: Partner[]; portfolioHref: string; t: Omit<Dict["partners"], "industries" | "name"> }) {
  const track = useRef<HTMLDivElement>(null);
  const [page, setPage] = useState(0);
  const [pages, setPages] = useState(1);
  const [edge, setEdge] = useState({ start: true, end: false });

  const measure = useCallback(() => {
    const el = track.current;
    if (!el) return;
    const max = el.scrollWidth - el.clientWidth;
    const n = Math.max(1, Math.ceil(el.scrollWidth / el.clientWidth - 0.05));
    setPages(n);
    setPage(max <= 0 ? 0 : Math.round((el.scrollLeft / max) * (n - 1)));
    setEdge({ start: el.scrollLeft < 4, end: el.scrollLeft > max - 4 });
  }, []);

  useEffect(() => {
    measure();
    const el = track.current;
    if (!el) return;
    el.addEventListener("scroll", measure, { passive: true });
    window.addEventListener("resize", measure);
    return () => {
      el.removeEventListener("scroll", measure);
      window.removeEventListener("resize", measure);
    };
  }, [measure]);

  // Mouse drag (touch devices scroll natively).
  useEffect(() => {
    const el = track.current;
    if (!el) return;
    let down = false;
    let moved = false;
    let x0 = 0;
    let s0 = 0;
    const onDown = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      down = true;
      moved = false;
      x0 = e.clientX;
      s0 = el.scrollLeft;
    };
    const onMove = (e: PointerEvent) => {
      if (!down) return;
      const dx = e.clientX - x0;
      if (Math.abs(dx) > 4 && !moved) {
        moved = true;
        el.classList.add("is-dragging");
      }
      if (moved) el.scrollLeft = s0 - dx;
    };
    const onUp = () => {
      if (!down) return;
      down = false;
      el.classList.remove("is-dragging");
    };
    const onClick = (e: MouseEvent) => {
      if (moved) {
        e.preventDefault();
        e.stopPropagation();
        moved = false;
      }
    };
    el.addEventListener("pointerdown", onDown);
    window.addEventListener("pointermove", onMove);
    window.addEventListener("pointerup", onUp);
    el.addEventListener("click", onClick, true);
    return () => {
      el.removeEventListener("pointerdown", onDown);
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerup", onUp);
      el.removeEventListener("click", onClick, true);
    };
  }, []);

  const go = (dir: 1 | -1) => {
    const el = track.current;
    if (!el) return;
    const card = el.querySelector<HTMLElement>(".partner-card");
    const step = card ? card.offsetWidth + 20 : el.clientWidth * 0.8;
    el.scrollBy({ left: dir * step, behavior: "smooth" });
  };

  const toPage = (i: number) => {
    const el = track.current;
    if (!el) return;
    const max = el.scrollWidth - el.clientWidth;
    el.scrollTo({ left: pages > 1 ? (max * i) / (pages - 1) : 0, behavior: "smooth" });
  };

  return (
    <section className="section partners" id="partners">
      <div className="container partners-head">
        <div data-reveal>
          <p className="eyebrow">{t.eyebrow}</p>
          <h2 className="h2">{t.title}</h2>
        </div>
        <Link href={portfolioHref} className="btn btn-primary" data-reveal>
          {t.button} <Icon name="arrow" size={18} />
        </Link>
        <div className="slider-nav" data-reveal>
          <button type="button" className="round-btn" onClick={() => go(-1)} disabled={edge.start} aria-label={t.prev}>
            <Icon name="arrowLeft" size={18} />
          </button>
          <button type="button" className="round-btn" onClick={() => go(1)} disabled={edge.end} aria-label={t.next}>
            <Icon name="arrow" size={18} />
          </button>
        </div>
      </div>

      <div className="partners-track" ref={track} tabIndex={0} role="region" aria-label={t.region}>
        {partners.map((p, i) => {
          const body = (
            <>
              <span className={`partner-art tone-${i % 6}${p.light ? " is-light" : ""}`}>
                <span className="partner-pattern" />
                {p.logo ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img src={p.logo} alt={`${t.logoAlt}: ${p.name}`} className="partner-logo" draggable={false} />
                ) : (
                  <span className="partner-placeholder">
                    <LogoMark size={54} />
                    <span className="mono">{t.logo}</span>
                  </span>
                )}
                <span className="partner-index mono">{String(i + 1).padStart(2, "0")}</span>
              </span>
              <span className="partner-meta">
                <span className="partner-name">{p.name}</span>
                <span className="partner-industry">{p.industry}</span>
              </span>
            </>
          );
          return p.url ? (
            <a key={i} className="partner-card" href={p.url} target="_blank" rel="noopener noreferrer" draggable={false}>
              {body}
            </a>
          ) : (
            <div key={i} className="partner-card">
              {body}
            </div>
          );
        })}
      </div>

      <div className="slider-dots" role="tablist" aria-label={t.pages}>
        {Array.from({ length: pages }, (_, i) => (
          <button
            key={i}
            type="button"
            role="tab"
            aria-selected={i === page}
            aria-label={`${t.page} ${i + 1}`}
            className={i === page ? "is-active" : undefined}
            onClick={() => toPage(i)}
          />
        ))}
      </div>
    </section>
  );
}

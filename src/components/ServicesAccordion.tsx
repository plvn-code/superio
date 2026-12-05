"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import type { Service } from "@/lib/content";
import { Icon } from "./Icons";

/** Numbered service list: one item open at a time, sticky visual on the right follows it. */
export function ServicesAccordion({
  services,
  t,
}: {
  services: Service[];
  t: { quote: string; pricing: string; contactHref: string; pricingHref: string };
}) {
  const [open, setOpen] = useState(0);

  // /services#ai opens that service
  useEffect(() => {
    const sync = () => {
      const i = services.findIndex((s) => `#${s.id}` === window.location.hash);
      if (i >= 0) setOpen(i);
    };
    sync();
    window.addEventListener("hashchange", sync);
    return () => window.removeEventListener("hashchange", sync);
  }, [services]);

  const active = services[open];

  return (
    <div className="svc">
      <ol className="svc-list">
        {services.map((s, i) => {
          const isOpen = i === open;
          return (
            <li key={s.id} id={s.id} className={`svc-item${isOpen ? " is-open" : ""}`} data-reveal>
              <button type="button" className="svc-head" aria-expanded={isOpen} onClick={() => setOpen(i)}>
                <span className="svc-num mono">{String(i + 1).padStart(2, "0")}/</span>
                <span className="svc-title">{s.title}</span>
                <span className="svc-plus">
                  <Icon name="plus" size={20} />
                </span>
              </button>
              <div className="svc-body">
                <div>
                  <p className="svc-lead">{s.lead}</p>
                  <ul className="tags">
                    {s.tags.map((tag) => (
                      <li key={tag}>{tag}</li>
                    ))}
                  </ul>
                  <p className="svc-text">{s.text}</p>
                  <div className="svc-actions">
                    <Link href={t.contactHref} className="btn btn-primary btn-sm">
                      {t.quote} <Icon name="arrowUpRight" size={16} />
                    </Link>
                    <Link href={t.pricingHref} className="link-arrow">
                      {t.pricing} <Icon name="arrow" size={16} />
                    </Link>
                  </div>
                </div>
              </div>
            </li>
          );
        })}
      </ol>

      <div className="svc-visual" aria-hidden="true">
        <div className="svc-hex" key={active.id}>
          <svg viewBox="0 0 200 230" className="svc-hex-outline">
            <path d="M100 6L194 60V170L100 224L6 170V60Z" />
          </svg>
          <svg viewBox="0 0 200 230" className="svc-hex-dots">
            <defs>
              <pattern id="dots" width="10" height="10" patternUnits="userSpaceOnUse">
                <circle cx="2" cy="2" r="1.1" />
              </pattern>
              <clipPath id="hexclip">
                <path d="M100 6L194 60V170L100 224L6 170V60Z" />
              </clipPath>
            </defs>
            <rect width="200" height="230" fill="url(#dots)" clipPath="url(#hexclip)" />
          </svg>
          <span className="svc-hex-icon">
            <Icon name={active.icon} size={72} />
          </span>
          <span className="svc-hex-label mono">{String(open + 1).padStart(2, "0")} — {active.title}</span>
        </div>
      </div>
    </div>
  );
}

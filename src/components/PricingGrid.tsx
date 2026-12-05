"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { href, type Lang } from "@/i18n/config";
import type { Dict } from "@/i18n";
import type { Plan } from "@/lib/content";
import { pricingCategoryIds, type PricingCategoryId } from "@/lib/ids";
import { Icon } from "./Icons";

type Labels = Omit<Dict["pricing"], "plans" | "faq" | "units">;

export function PricingGrid({ lang, plans, t }: { lang: Lang; plans: Plan[]; t: Labels }) {
  const [cat, setCat] = useState<PricingCategoryId | "all">("all");
  const [openPlan, setOpenPlan] = useState<Plan | null>(null);
  const dialog = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const d = dialog.current;
    if (!d) return;
    if (openPlan && !d.open) d.showModal();
    if (!openPlan && d.open) d.close();
    document.documentElement.classList.toggle("modal-open", !!openPlan);
  }, [openPlan]);

  const shown = cat === "all" ? plans : plans.filter((p) => p.category === cat);
  const price = (p: Plan) => (
    <>
      {t.fromBefore && <small>{t.fromBefore}</small>} {p.price}
      {t.fromAfter && <small> {t.fromAfter}</small>}
      {p.unitLabel && <small> {p.unitLabel}</small>}
    </>
  );

  return (
    <>
      <div className="filter" role="tablist" aria-label={t.filter}>
        {(["all", ...pricingCategoryIds] as const).map((c) => (
          <button key={c} type="button" role="tab" aria-selected={cat === c} className={cat === c ? "is-on" : undefined} onClick={() => setCat(c)}>
            {c === "all" ? t.all : t.categories[c]}
          </button>
        ))}
      </div>

      <div className="price-grid">
        {shown.map((p, i) => (
          <button
            type="button"
            key={p.id}
            className={`price-card spot${p.featured ? " is-featured" : ""}`}
            onClick={() => setOpenPlan(p)}
            style={{ animationDelay: `${i * 40}ms` }}
          >
            {p.featured && <span className="price-badge">{t.popular}</span>}
            <span className="price-cat mono">{p.categoryLabel}</span>
            <span className="price-title">{p.title}</span>
            <span className="price-short">{p.short}</span>
            <span className="price-amount">{price(p)}</span>
            <span className="price-meta">
              <Icon name="clock" size={15} /> {p.timeline}
            </span>
            <span className="price-more">
              {t.more} <Icon name="arrow" size={16} />
            </span>
          </button>
        ))}
      </div>

      <div className="price-suggest">
        <div>
          <h2 className="h3">{t.suggestTitle}</h2>
          <p className="muted">{t.suggestText}</p>
        </div>
        <Link href={href(lang, "/?interest=other&sphere=1#contact")} className="btn btn-primary btn-lg">
          {t.suggestButton} <Icon name="arrow" size={18} />
        </Link>
      </div>

      <dialog
        ref={dialog}
        className="modal"
        onClose={() => setOpenPlan(null)}
        onClick={(e) => e.target === e.currentTarget && setOpenPlan(null)}
        aria-labelledby="plan-title"
      >
        {openPlan && (
          <div className="modal-body">
            <button type="button" className="modal-close round-btn" onClick={() => setOpenPlan(null)} aria-label={t.close}>
              <Icon name="close" size={18} />
            </button>
            <p className="eyebrow">{openPlan.categoryLabel}</p>
            <h2 id="plan-title" className="h3">
              {openPlan.title}
            </h2>
            <p className="muted">{openPlan.short}</p>

            <div className="modal-stats">
              <div>
                <span className="mono">{t.startPrice}</span>
                <strong>
                  {openPlan.price}
                  {t.fromAfter && <small> {t.fromAfter}</small>}
                  {openPlan.unitLabel && <small> {openPlan.unitLabel}</small>}
                </strong>
              </div>
              <div>
                <span className="mono">{t.timeline}</span>
                {openPlan.timeline.length > 16 ? <span>{openPlan.timeline}</span> : <strong>{openPlan.timeline}</strong>}
              </div>
              <div>
                <span className="mono">{t.idealFor}</span>
                <span>{openPlan.idealFor}</span>
              </div>
            </div>

            <h3 className="modal-sub">{t.included}</h3>
            <ul className="checklist">
              {openPlan.includes.map((x) => (
                <li key={x}>
                  <Icon name="check" size={17} />
                  {x}
                </li>
              ))}
            </ul>

            <h3 className="modal-sub">{t.addons}</h3>
            <ul className="tags">
              {openPlan.extras.map((x) => (
                <li key={x}>{x}</li>
              ))}
            </ul>

            <div className="modal-foot">
              <p className="muted small">{t.note}</p>
              <Link href={href(lang, `/?interest=${openPlan.interest}#contact`)} className="btn btn-primary" onClick={() => setOpenPlan(null)}>
                {t.request} <Icon name="arrow" size={18} />
              </Link>
            </div>
          </div>
        )}
      </dialog>
    </>
  );
}

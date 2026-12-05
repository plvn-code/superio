"use client";

import Link from "next/link";
import { useState } from "react";
import { href, type Lang } from "@/i18n/config";
import type { Dict } from "@/i18n";
import type { Project } from "@/lib/content";
import { projectCategoryIds, type ProjectCategoryId } from "@/lib/ids";
import { Icon } from "./Icons";
import { Mockup } from "./Mockup";

type Labels = Pick<Dict["portfolio"], "filter" | "viewCase" | "empty" | "mobile" | "categories">;

export function PortfolioGrid({ lang, projects, t }: { lang: Lang; projects: Project[]; t: Labels }) {
  const [cat, setCat] = useState<ProjectCategoryId>("all");
  const shown = cat === "all" ? projects : projects.filter((p) => p.category === cat);

  return (
    <>
      <div className="filter" role="tablist" aria-label={t.filter}>
        {projectCategoryIds.map((c) => {
          const count = c === "all" ? projects.length : projects.filter((p) => p.category === c).length;
          if (!count) return null;
          return (
            <button key={c} type="button" role="tab" aria-selected={cat === c} className={cat === c ? "is-on" : undefined} onClick={() => setCat(c)}>
              {t.categories[c]} <sup>{count}</sup>
            </button>
          );
        })}
      </div>

      <div className="work-grid" key={cat}>
        {shown.map((p, i) => (
          <Link href={href(lang, `/portfolio/${p.slug}`)} className={`project-card${i % 3 === 0 ? " is-wide" : ""}`} key={p.slug} style={{ animationDelay: `${i * 70}ms` }}>
            <div className="project-visual">
              <Mockup project={p} mobileLabel={t.mobile} />
              <span className="project-view">
                {t.viewCase} <Icon name="arrowUpRight" size={18} />
              </span>
            </div>
            <div className="project-info">
              <div>
                <h2 className="project-title">{p.title}</h2>
                <p className="muted">
                  {p.kind} · {p.year}
                </p>
              </div>
              <ul className="tags tags-sm">
                {p.tags.slice(0, 3).map((tag) => (
                  <li key={tag}>{tag}</li>
                ))}
              </ul>
            </div>
          </Link>
        ))}
        {shown.length === 0 && <p className="muted">{t.empty}</p>}
      </div>
    </>
  );
}

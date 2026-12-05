import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { CtaBand } from "@/components/CtaBand";
import { Icon } from "@/components/Icons";
import { BrowserShot, Mockup } from "@/components/Mockup";
import { getDict } from "@/i18n";
import { href, isLang } from "@/i18n/config";
import { pageMeta } from "@/i18n/meta";
import { getProjects, projectSlugList } from "@/lib/content";

type Props = { params: Promise<{ lang: string; slug: string }> };

export function generateStaticParams() {
  return projectSlugList.map((slug) => ({ slug }));
}

async function load(params: Props["params"]) {
  const { lang, slug } = await params;
  if (!isLang(lang)) notFound();
  const projects = getProjects(lang);
  const project = projects.find((p) => p.slug === slug);
  if (!project) notFound();
  return { lang, projects, project };
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { lang, project } = await load(params);
  return pageMeta(lang, `/portfolio/${project.slug}`, `${project.title} — ${project.kind}`, project.summary);
}

export default async function CasePage({ params }: Props) {
  const { lang, projects, project } = await load(params);
  const d = getDict(lang);
  const t = d.caseStudy;
  const next = projects[(projects.indexOf(project) + 1) % projects.length];

  return (
    <>
      <section className="case-hero">
        <div className="container">
          <Link href={href(lang, "/portfolio")} className="link-arrow back fade-up">
            <Icon name="arrowLeft" size={16} /> {t.back}
          </Link>
          <p className="eyebrow fade-up">{project.kind}</p>
          <h1 className="h1 fade-up" style={{ animationDelay: "90ms" }}>
            {project.title}
          </h1>
          <p className="page-hero-sub fade-up" style={{ animationDelay: "160ms" }}>
            {project.summary}
          </p>
          <dl className="case-meta fade-up" style={{ animationDelay: "230ms" }}>
            <div>
              <dt className="mono">{t.category}</dt>
              <dd>{project.categoryLabel}</dd>
            </div>
            <div>
              <dt className="mono">{t.year}</dt>
              <dd>{project.year}</dd>
            </div>
            <div>
              <dt className="mono">{t.services}</dt>
              <dd>{project.tags.join(", ")}</dd>
            </div>
            {project.url && (
              <div>
                <dt className="mono">{t.site}</dt>
                <dd>
                  <a href={project.url} target="_blank" rel="noopener noreferrer" className="link-arrow">
                    {t.visit} <Icon name="arrowUpRight" size={15} />
                  </a>
                </dd>
              </div>
            )}
          </dl>
          {project.url && (
            <a href={project.url} target="_blank" rel="noopener noreferrer" className="btn btn-primary btn-lg case-live fade-up" style={{ animationDelay: "300ms" }}>
              {t.live} <Icon name="arrowUpRight" size={18} />
            </a>
          )}
        </div>
      </section>

      <section className="section-sm">
        <div className="container">
          <div className="case-visual fade-up" style={{ animationDelay: "300ms" }}>
            <Mockup project={project} priority mobileLabel={d.portfolio.mobile} />
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container case-story">
          {[
            [t.challenge, project.challenge],
            [t.solution, project.solution],
            [t.result, project.result],
          ].map(([h, text], i) => (
            <div className="case-block" key={h} data-reveal>
              <span className="mono">0{i + 1}</span>
              <h2 className="h3">{h}</h2>
              <p className="muted">{text}</p>
            </div>
          ))}
        </div>
      </section>

      {project.gallery && (
        <section className="section-sm">
          <div className="container">
            <div className="section-head" data-reveal>
              <p className="eyebrow">{t.galleryEyebrow}</p>
              <h2 className="h2">
                {t.galleryBefore} <span className="accent">{t.galleryAccent}</span>
              </h2>
            </div>
            <div className="case-gallery">
              {project.gallery.map((g, i) => (
                <figure className="case-shot" key={g.src + i} data-reveal style={{ transitionDelay: `${(i % 2) * 90}ms` }}>
                  <BrowserShot src={g.src} alt={`${project.title}: ${g.caption}`} url={project.url} sizes="(max-width: 900px) 100vw, 50vw" />
                  <figcaption>
                    <span className="mono">{String(i + 1).padStart(2, "0")}</span>
                    {g.caption}
                  </figcaption>
                </figure>
              ))}
            </div>
          </div>
        </section>
      )}

      <section className="section-sm">
        <div className="container">
          <Link href={href(lang, `/portfolio/${next.slug}`)} className="next-case spot" data-reveal>
            <span className="mono">{t.next}</span>
            <span className="next-case-title">
              {next.title} <span className="muted">— {next.kind}</span>
            </span>
            <Icon name="arrow" size={32} />
          </Link>
        </div>
      </section>

      <CtaBand lang={lang} />
    </>
  );
}

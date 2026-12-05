import Image from "next/image";
import type { Project } from "@/lib/content";

/**
 * Project visual. Shows the real screenshots when a project has a cover (browser
 * window + phone); otherwise draws a stylized UI mockup so placeholders still look designed.
 */
export function Mockup({ project, priority = false, mobileLabel = "mobile" }: { project: Project; priority?: boolean; mobileLabel?: string }) {
  const { layout, tone } = project.mock;

  if (project.cover) {
    return (
      <div className={`mock mock-shot${project.mobile ? " has-phone" : ""}`}>
        <BrowserShot src={project.cover} alt={`${project.title} — ${project.kind}`} url={project.url} priority={priority} />
        {project.mobile && (
          <div className="shot-phone">
            <Image src={project.mobile} alt={`${project.title} — ${mobileLabel}`} fill sizes="200px" priority={priority} />
          </div>
        )}
      </div>
    );
  }

  if (layout === "app" || layout === "bot") {
    return (
      <div className={`mock mock-phones tone-${tone}`} aria-hidden="true">
        <div className="phone phone-back">
          <PhoneScreen layout={layout} alt />
        </div>
        <div className="phone phone-front">
          <PhoneScreen layout={layout} />
        </div>
      </div>
    );
  }

  return (
    <div className={`mock mock-browser tone-${tone}`} aria-hidden="true">
      <div className="mb-bar">
        <i />
        <i />
        <i />
        <span className="mb-url" />
      </div>
      <div className={`mb-page mb-${layout}`}>
        <div className="mb-nav">
          <span className="mb-logo" />
          <span className="mb-links">
            <b />
            <b />
            <b />
            <b />
          </span>
          <span className="mb-btn" />
        </div>
        {layout === "dashboard" ? (
          <div className="mb-dash">
            <div className="mb-side">
              {Array.from({ length: 6 }, (_, i) => (
                <b key={i} />
              ))}
            </div>
            <div className="mb-dash-main">
              <div className="mb-kpis">
                <b />
                <b />
                <b />
              </div>
              <div className="mb-chart">
                {[40, 65, 50, 80, 58, 92, 74, 88].map((h, i) => (
                  <i key={i} style={{ height: `${h}%` }} />
                ))}
              </div>
              <div className="mb-rows">
                <b />
                <b />
                <b />
              </div>
            </div>
          </div>
        ) : (
          <>
            <div className="mb-hero">
              <div className="mb-hero-text">
                <span className="mb-h" />
                <span className="mb-h mb-h2" />
                <span className="mb-p" />
                <span className="mb-p mb-p2" />
                <span className="mb-cta" />
              </div>
              <div className="mb-hero-img" />
            </div>
            <div className="mb-cards">
              {Array.from({ length: layout === "store" ? 4 : 3 }, (_, i) => (
                <div className="mb-card" key={i}>
                  <span className="mb-card-img" />
                  <span className="mb-p" />
                  <span className="mb-p mb-p2" />
                </div>
              ))}
            </div>
          </>
        )}
      </div>
    </div>
  );
}

/** Real screenshot inside a minimal browser window (address bar shows the project's domain). */
export function BrowserShot({
  src,
  alt,
  url,
  priority = false,
  sizes = "(max-width: 900px) 100vw, 60vw",
}: {
  src: string;
  alt: string;
  url?: string;
  priority?: boolean;
  sizes?: string;
}) {
  return (
    <div className="shot-browser">
      <div className="shot-bar" aria-hidden="true">
        <i />
        <i />
        <i />
        {url && <span className="shot-url">{new URL(url).host}</span>}
      </div>
      <div className="shot-img">
        <Image src={src} alt={alt} fill sizes={sizes} priority={priority} />
      </div>
    </div>
  );
}

function PhoneScreen({ layout, alt = false }: { layout: "app" | "bot"; alt?: boolean }) {
  if (layout === "bot") {
    return (
      <div className="ps ps-chat">
        <div className="ps-head">
          <span className="ps-avatar" />
          <span className="mb-p" />
        </div>
        <span className="bubble in" />
        <span className="bubble out" />
        <span className="bubble in short" />
        {!alt && <span className="bubble out short" />}
        <div className="ps-keys">
          <b />
          <b />
          <b />
          <b />
        </div>
      </div>
    );
  }
  return (
    <div className="ps">
      <div className="ps-map" />
      <div className="ps-sheet">
        <span className="mb-h" />
        <span className="mb-p" />
        <div className="ps-row">
          <b />
          <b />
          <b />
        </div>
        <span className="mb-cta" />
      </div>
    </div>
  );
}

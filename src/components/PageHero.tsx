import { HexField } from "./HexField";

export function PageHero({ eyebrow, title, sub, children }: { eyebrow: string; title: React.ReactNode; sub?: string; children?: React.ReactNode }) {
  return (
    <section className="page-hero">
      <HexField />
      <div className="hero-glow" aria-hidden="true" />
      <div className="container page-hero-inner">
        <p className="eyebrow fade-up">{eyebrow}</p>
        <h1 className="h1 fade-up" style={{ animationDelay: "90ms" }}>
          {title}
        </h1>
        {sub && (
          <p className="page-hero-sub fade-up" style={{ animationDelay: "180ms" }}>
            {sub}
          </p>
        )}
        {children && (
          <div className="fade-up" style={{ animationDelay: "270ms" }}>
            {children}
          </div>
        )}
      </div>
    </section>
  );
}

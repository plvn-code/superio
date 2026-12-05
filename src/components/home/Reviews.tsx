import { getDict } from "@/i18n";
import { plural, type Lang } from "@/i18n/config";
import { getReviews } from "@/lib/content";
import { Icon } from "../Icons";
import { ReviewForm } from "./ReviewForm";

function Stars({ value, label }: { value: number; label: string }) {
  return (
    <span className="stars" aria-label={`${value} ${label}`}>
      {Array.from({ length: 5 }, (_, i) => (
        <Icon key={i} name="star" size={15} className={i < value ? "on" : undefined} />
      ))}
    </span>
  );
}

export function Reviews({ lang }: { lang: Lang }) {
  const d = getDict(lang);
  const t = d.reviews;
  const reviews = getReviews(lang);
  const avg = reviews.reduce((s, r) => s + r.rating, 0) / reviews.length;
  const starLabels = [1, 2, 3, 4, 5].map((n) => plural(lang, n, d.reviewForm.stars));
  return (
    <section className="section reviews" id="reviews">
      <div className="container">
        <div className="section-head" data-reveal>
          <p className="eyebrow">{t.eyebrow}</p>
          <h2 className="h2">
            {t.titleBefore} <span className="accent">{t.titleAccent}</span>
          </h2>
        </div>

        <div className="reviews-grid">
          <aside className="reviews-side" data-reveal>
            <div className="reviews-score">
              <span className="reviews-avg">{avg.toFixed(1)}</span>
              <div>
                <Stars value={Math.round(avg)} label={t.outOf} />
                <p className="muted">{plural(lang, reviews.length, t.basedOn)}</p>
              </div>
            </div>
            <ReviewForm lang={lang} t={d.reviewForm} starLabels={starLabels} />
          </aside>

          <div className="reviews-list">
            {reviews.map((r, i) => (
              <figure className="review-card spot" key={i} data-reveal style={{ transitionDelay: `${(i % 2) * 90}ms` }}>
                <div className="review-top">
                  <Stars value={r.rating} label={t.outOf} />
                  {r.service && <span className="review-service">{r.service}</span>}
                </div>
                <blockquote>&ldquo;{r.text}&rdquo;</blockquote>
                <figcaption>
                  <span className="review-avatar">
                    {r.name
                      .split(" ")
                      .map((s) => s[0])
                      .join("")
                      .slice(0, 2)}
                  </span>
                  <span>
                    <strong>{r.name}</strong>
                    <span className="muted">{r.role}</span>
                  </span>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

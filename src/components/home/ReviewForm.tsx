"use client";

import { useState } from "react";
import type { Lang } from "@/i18n/config";
import type { Dict } from "@/i18n";
import { Icon } from "../Icons";

type State = "idle" | "sending" | "done" | "error";

export function ReviewForm({ lang, t, starLabels }: { lang: Lang; t: Dict["reviewForm"]; starLabels: string[] }) {
  const [rating, setRating] = useState(5);
  const [hover, setHover] = useState(0);
  const [state, setState] = useState<State>("idle");
  const [error, setError] = useState("");

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form));
    setState("sending");
    setError("");
    try {
      const res = await fetch("/api/reviews", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...data, rating, lang }),
      });
      const json = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(json.error || t.error);
      form.reset();
      setRating(5);
      setState("done");
    } catch (err) {
      setError(err instanceof Error ? err.message : t.error);
      setState("error");
    }
  }

  if (state === "done") {
    return (
      <div className="review-form is-done">
        <span className="done-icon">
          <Icon name="check" size={28} />
        </span>
        <h3>{t.doneTitle}</h3>
        <p className="muted">{t.doneText}</p>
        <button type="button" className="btn btn-outline btn-sm" onClick={() => setState("idle")}>
          {t.again}
        </button>
      </div>
    );
  }

  const shown = hover || rating;

  return (
    <form className="review-form" onSubmit={onSubmit}>
      <h3>{t.title}</h3>
      <p className="muted">{t.sub}</p>

      <div className="rating-input" role="radiogroup" aria-label={t.rating} onMouseLeave={() => setHover(0)}>
        {[1, 2, 3, 4, 5].map((n) => (
          <button
            key={n}
            type="button"
            role="radio"
            aria-checked={rating === n}
            aria-label={starLabels[n - 1]}
            className={n <= shown ? "on" : undefined}
            onMouseEnter={() => setHover(n)}
            onClick={() => setRating(n)}
          >
            <Icon name="star" size={26} />
          </button>
        ))}
      </div>

      <div className="field-row">
        <label className="field">
          <input name="name" required maxLength={80} placeholder=" " autoComplete="name" />
          <span>{t.name}</span>
        </label>
        <label className="field">
          <input name="company" maxLength={100} placeholder=" " autoComplete="organization" />
          <span>{t.company}</span>
        </label>
      </div>
      <label className="field">
        <textarea name="text" required minLength={10} maxLength={1200} rows={4} placeholder=" " />
        <span>{t.text}</span>
      </label>
      {/* Honeypot — bots fill it, people never see it. */}
      <input type="text" name="website" tabIndex={-1} autoComplete="off" className="hp" aria-hidden="true" />

      {state === "error" && <p className="form-error">{error}</p>}
      <button type="submit" className="btn btn-primary btn-block" disabled={state === "sending"}>
        {state === "sending" ? t.sending : t.submit}
        <Icon name="send" size={17} />
      </button>
    </form>
  );
}

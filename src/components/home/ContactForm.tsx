"use client";

import { useEffect, useRef, useState } from "react";
import type { Lang } from "@/i18n/config";
import type { Dict } from "@/i18n";
import type { BudgetId, InterestId } from "@/lib/ids";
import { Icon } from "../Icons";

type State = "idle" | "sending" | "done" | "error";

export function ContactForm({
  lang,
  t,
  interests,
  budgets,
}: {
  lang: Lang;
  t: Dict["contactForm"];
  interests: { id: InterestId; label: string }[];
  budgets: { id: BudgetId; label: string }[];
}) {
  const [picked, setPicked] = useState<InterestId[]>([]);
  const [budget, setBudget] = useState<BudgetId | "">("");
  const [state, setState] = useState<State>("idle");
  const [error, setError] = useState("");
  const message = useRef<HTMLTextAreaElement>(null);

  // Pricing → "Request this" links here as /?interest=<id>#contact; "Suggest an industry" adds &sphere=1
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const id = params.get("interest");
    if (id && interests.some((i) => i.id === id)) setPicked([id as InterestId]);
    if (params.has("sphere") && message.current) message.current.value = t.sphere;
  }, [interests, t.sphere]);

  const toggle = (id: InterestId) => setPicked((cur) => (cur.includes(id) ? cur.filter((x) => x !== id) : [...cur, id]));

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form));
    setState("sending");
    setError("");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...data, interests: picked, budget, lang }),
      });
      const json = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(json.error || t.error);
      form.reset();
      setPicked([]);
      setBudget("");
      setState("done");
    } catch (err) {
      setError(err instanceof Error ? err.message : t.error);
      setState("error");
    }
  }

  if (state === "done") {
    return (
      <div className="contact-card is-done">
        <span className="done-icon">
          <Icon name="check" size={32} />
        </span>
        <h3>{t.doneTitle}</h3>
        <p className="muted">{t.doneText}</p>
        <button type="button" className="btn btn-outline btn-sm" onClick={() => setState("idle")}>
          {t.again}
        </button>
      </div>
    );
  }

  return (
    <form className="contact-card" onSubmit={onSubmit}>
      <fieldset className="chips-set">
        <legend>{t.interested}</legend>
        <div className="chips">
          {interests.map((it) => (
            <button
              key={it.id}
              type="button"
              className={`chip${picked.includes(it.id) ? " is-on" : ""}`}
              aria-pressed={picked.includes(it.id)}
              onClick={() => toggle(it.id)}
            >
              {picked.includes(it.id) && <Icon name="check" size={14} />}
              {it.label}
            </button>
          ))}
        </div>
      </fieldset>

      <fieldset className="chips-set">
        <legend>{t.budget}</legend>
        <div className="segmented">
          {budgets.map((b) => (
            <button
              key={b.id}
              type="button"
              className={budget === b.id ? "is-on" : undefined}
              aria-pressed={budget === b.id}
              onClick={() => setBudget(budget === b.id ? "" : b.id)}
            >
              {b.label}
            </button>
          ))}
        </div>
      </fieldset>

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
      <div className="field-row">
        <label className="field">
          <input name="email" type="email" required maxLength={120} placeholder=" " autoComplete="email" />
          <span>{t.email}</span>
        </label>
        <label className="field">
          <input name="phone" maxLength={40} placeholder=" " autoComplete="tel" />
          <span>{t.phone}</span>
        </label>
      </div>
      <label className="field">
        <textarea ref={message} name="message" rows={4} maxLength={3000} placeholder=" " />
        <span>{t.message}</span>
      </label>
      <input type="text" name="website" tabIndex={-1} autoComplete="off" className="hp" aria-hidden="true" />

      {state === "error" && <p className="form-error">{error}</p>}

      <div className="contact-submit">
        <p className="muted small">{t.consent}</p>
        <button type="submit" className="btn btn-primary btn-lg" disabled={state === "sending"}>
          {state === "sending" ? t.sending : t.submit}
          <Icon name="arrow" size={18} />
        </button>
      </div>
    </form>
  );
}

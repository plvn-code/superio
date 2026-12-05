"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { href, langMeta, locales, splitPath, type Lang } from "@/i18n/config";
import { Icon } from "./Icons";

/** Language dropdown: links to the same page in every language. */
export function LangSwitch({ lang, label }: { lang: Lang; label: string }) {
  const pathname = usePathname();
  const { path } = splitPath(pathname);
  const [open, setOpen] = useState(false);
  const root = useRef<HTMLDivElement>(null);

  useEffect(() => setOpen(false), [pathname]);

  useEffect(() => {
    if (!open) return;
    const onDown = (e: PointerEvent) => !root.current?.contains(e.target as Node) && setOpen(false);
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.addEventListener("pointerdown", onDown);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("pointerdown", onDown);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <div className={`lang${open ? " is-open" : ""}`} ref={root}>
      <button type="button" className="lang-btn" aria-haspopup="true" aria-expanded={open} aria-label={label} onClick={() => setOpen((v) => !v)}>
        <Icon name="globe" size={16} />
        <span>{langMeta[lang].short}</span>
        <Icon name="chevron" size={14} className="lang-caret" />
      </button>
      <ul className="lang-menu" role="list">
        {locales.map((l) => (
          <li key={l}>
            <Link
              href={href(l, path)}
              hrefLang={langMeta[l].html}
              lang={langMeta[l].html}
              aria-current={l === lang ? "true" : undefined}
              className={l === lang ? "is-current" : undefined}
              tabIndex={open ? 0 : -1}
              onClick={() => setOpen(false)}
            >
              <span className="mono">{langMeta[l].short}</span>
              {langMeta[l].label}
              {l === lang && <Icon name="check" size={14} />}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

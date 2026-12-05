"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { href, type Lang } from "@/i18n/config";
import type { Dict } from "@/i18n";
import type { NavItem } from "@/lib/site";
import { Logo } from "./Logo";
import { Icon } from "./Icons";
import { LangSwitch } from "./LangSwitch";

export function Header({ lang, nav, t }: { lang: Lang; nav: NavItem[]; t: Dict["header"] }) {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => setOpen(false), [pathname]);

  useEffect(() => {
    document.documentElement.classList.toggle("menu-open", open);
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const isActive = (to: string) => !to.includes("#") && pathname.startsWith(to);
  const contact = href(lang, "/#contact");

  return (
    <header className={`header${scrolled ? " is-scrolled" : ""}${open ? " is-open" : ""}`}>
      <div className="header-inner container">
        <Link href={href(lang, "/")} className="header-logo" aria-label={t.home}>
          <Logo size={32} />
        </Link>

        <nav className="header-nav" aria-label={t.mainNav}>
          {nav.map((item) => (
            <Link key={item.id} href={item.href} className={isActive(item.href) ? "is-active" : undefined}>
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="header-tools">
          <LangSwitch lang={lang} label={t.language} />
          <Link href={contact} className="btn btn-primary btn-sm header-cta">
            {t.cta}
          </Link>
        </div>

        <button
          type="button"
          className="burger"
          aria-label={open ? t.close : t.open}
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
        >
          <span />
          <span />
        </button>
      </div>

      <div className="mobile-menu" aria-hidden={!open}>
        <nav className="container" aria-label={t.mobileNav}>
          {nav.map((item, i) => (
            <Link
              key={item.id}
              href={item.href}
              tabIndex={open ? 0 : -1}
              style={{ transitionDelay: open ? `${80 + i * 50}ms` : "0ms" }}
              onClick={() => setOpen(false)}
            >
              <span className="mono">0{i + 1}</span>
              {item.label}
              <Icon name="arrowUpRight" size={22} />
            </Link>
          ))}
          <Link href={contact} className="btn btn-primary" tabIndex={open ? 0 : -1} onClick={() => setOpen(false)}>
            {t.cta}
          </Link>
        </nav>
      </div>
    </header>
  );
}

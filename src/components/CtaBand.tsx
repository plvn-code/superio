import Link from "next/link";
import { getDict } from "@/i18n";
import { href, type Lang } from "@/i18n/config";
import { Icon } from "./Icons";
import { LogoMark } from "./Logo";

export function CtaBand({ lang, title, text }: { lang: Lang; title?: string; text?: string }) {
  const t = getDict(lang).cta;
  return (
    <section className="section-sm">
      <div className="container">
        <div className="cta-band spot" data-reveal>
          <LogoMark size={340} className="cta-band-mark" />
          <div>
            <h2 className="h3">{title ?? t.title}</h2>
            <p className="muted">{text ?? t.text}</p>
          </div>
          <Link href={href(lang, "/#contact")} className="btn btn-primary btn-lg">
            {t.label} <Icon name="arrow" size={18} />
          </Link>
        </div>
      </div>
    </section>
  );
}

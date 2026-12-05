import { LogoMark } from "./Logo";

/** Infinite horizontal ticker (pure CSS; the list is rendered twice for a seamless loop). */
export function Marquee({ items, reverse = false }: { items: readonly string[]; reverse?: boolean }) {
  const row = (hidden: boolean) => (
    <ul className="marquee-row" aria-hidden={hidden || undefined}>
      {items.map((t) => (
        <li key={t}>
          <LogoMark size={14} className="marquee-mark" />
          {t}
        </li>
      ))}
    </ul>
  );
  return (
    <div className={`marquee${reverse ? " is-reverse" : ""}`}>
      <div className="marquee-track">
        {row(false)}
        {row(true)}
      </div>
    </div>
  );
}

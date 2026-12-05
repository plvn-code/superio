/** Hexagon "S" mark traced from the brand logo (SUPERIO LOGO/…01_36_16.png). */
export function LogoMark({ size = 36, className }: { size?: number; className?: string }) {
  return (
    <svg
      className={className}
      width={size}
      height={size}
      viewBox="262 196 730 830"
      aria-hidden="true"
    >
      <path
        className="logo-hex"
        d="M627 238L950 415V795L627 975L304 795V415Z"
        fill="none"
        stroke="var(--orange)"
        strokeWidth="48"
        strokeLinejoin="round"
      />
      <path
        className="logo-s"
        fill="currentColor"
        d="M412 486Q412 478 420 474L598 384Q612 377 626 384L722 433V524Q722 530 716 527L608 473L510 525L823 635Q843 643 843 665V725Q843 742 828 750L640 846Q628 852 616 846L430 750Q414 742 414 725V662Q414 652 423 656L628 760L752 695L433 585Q412 577 412 555Z"
      />
      <rect className="logo-dot" x="757" y="451" width="64" height="65" fill="var(--orange)" />
    </svg>
  );
}

/** Mark + "superio" wordmark with the orange dot over the i (as in the brand logo). */
export function Logo({ size = 34 }: { size?: number }) {
  return (
    <span className="logo">
      <LogoMark size={size} />
      <span className="logo-word">
        super<span className="logo-i">ı<span className="logo-i-dot" /></span>o
      </span>
    </span>
  );
}

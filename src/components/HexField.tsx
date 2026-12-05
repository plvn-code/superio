"use client";

import { useEffect, useRef } from "react";

/**
 * Honeycomb background (the logo's hexagon as a pattern). Hexes around the
 * cursor light up orange; without a pointer the light drifts slowly by itself.
 */
export function HexField() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current?.parentElement;
    const field = ref.current;
    if (!el || !field) return;
    if (!window.matchMedia("(pointer: fine)").matches) return;
    let raf = 0;
    const onMove = (e: PointerEvent) => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        const r = field.getBoundingClientRect();
        field.classList.add("is-tracking");
        field.style.setProperty("--hx", `${e.clientX - r.left}px`);
        field.style.setProperty("--hy", `${e.clientY - r.top}px`);
      });
    };
    const onLeave = () => field.classList.remove("is-tracking");
    el.addEventListener("pointermove", onMove);
    el.addEventListener("pointerleave", onLeave);
    return () => {
      cancelAnimationFrame(raf);
      el.removeEventListener("pointermove", onMove);
      el.removeEventListener("pointerleave", onLeave);
    };
  }, []);

  return (
    <div ref={ref} className="hexfield" aria-hidden="true">
      <div className="hexfield-base" />
      <div className="hexfield-glow" />
    </div>
  );
}

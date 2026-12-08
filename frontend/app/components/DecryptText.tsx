"use client";

import { useEffect, useState } from "react";

const GLYPHS = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789#$%&*+<>";

const scramble = (s: string) =>
  s.replace(/[^\s]/g, () => GLYPHS[Math.floor(Math.random() * GLYPHS.length)]);

/**
 * Renders the real text for crawlers and screen readers, then plays one
 * left-to-right "decrypt" reveal. A hidden copy of the final text holds the
 * layout so the headline never reflows while it animates.
 */
export default function DecryptText({ text, duration = 1400 }: { text: string; duration?: number }) {
  const [revealed, setRevealed] = useState(text.length);
  const [tick, setTick] = useState(0);
  const animating = revealed < text.length;

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let raf = 0;
    let start = 0;
    const frame = (now: number) => {
      if (!start) start = now;
      const progress = Math.min((now - start) / duration, 1);
      setRevealed(Math.floor(progress * text.length));
      setTick((t) => t + 1);
      if (progress < 1) raf = requestAnimationFrame(frame);
      else setRevealed(text.length);
    };
    raf = requestAnimationFrame(frame);
    return () => cancelAnimationFrame(raf);
  }, [text, duration]);

  return (
    <span className="relative block">
      <span className={animating ? "invisible" : undefined}>{text}</span>
      {animating && (
        <span aria-hidden="true" className="absolute inset-0 block" data-tick={tick}>
          {text.slice(0, revealed)}
          <span className="text-brandPurple">{scramble(text.slice(revealed))}</span>
        </span>
      )}
    </span>
  );
}

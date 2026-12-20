"use client";
import { useEffect } from "react";
import { usePathname } from "next/navigation";

/** Smoothly scroll to an element id (offset handled by `scroll-mt-*` on targets). */
const FLASH_IDS = new Set(["mission", "vision"]);

export function scrollToId(id: string, flash = true): boolean {
  const el = document.getElementById(id);
  if (!el) return false;
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  el.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "start" });
  // Brief ring pulse so the opened Mission / Vision card is easy to spot.
  if (flash && !reduce && FLASH_IDS.has(id) && el.animate) {
    el.animate(
      [
        { boxShadow: "0 0 0 0 rgba(99,102,241,0.55)" },
        { boxShadow: "0 0 0 14px rgba(99,102,241,0)" },
      ],
      { duration: 1400, delay: 350, easing: "ease-out" },
    );
  }
  return true;
}

/**
 * Makes `/#section` links reliable: after a route change or hashchange it waits
 * for the target to exist (async-rendered sections), scrolls to it, then once
 * more shortly after to correct for late layout shifts (images, animations).
 */
export default function HashScroller() {
  const pathname = usePathname();

  useEffect(() => {
    const timers: number[] = [];
    const run = () => {
      const id = decodeURIComponent(window.location.hash.slice(1));
      if (!id) return;
      let tries = 0;
      const attempt = () => {
        if (scrollToId(id)) {
          timers.push(window.setTimeout(() => scrollToId(id, false), 500));
        } else if (tries++ < 20) {
          timers.push(window.setTimeout(attempt, 100));
        }
      };
      attempt();
    };
    run();
    window.addEventListener("hashchange", run);
    return () => {
      window.removeEventListener("hashchange", run);
      timers.forEach(clearTimeout);
    };
  }, [pathname]);

  return null;
}

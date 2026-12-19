"use client";
import { useEffect } from "react";
import { usePathname } from "next/navigation";

/** Smoothly scroll to an element id (offset handled by `scroll-mt-*` on targets). */
export function scrollToId(id: string): boolean {
  const el = document.getElementById(id);
  if (!el) return false;
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  el.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "start" });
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
          timers.push(window.setTimeout(() => scrollToId(id), 500));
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

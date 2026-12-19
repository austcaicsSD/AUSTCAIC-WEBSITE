"use client";

import { useEffect, useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { useFocusTrap } from "./useFocusTrap";

const OPEN_EVENT = "caic:palette";

const ITEMS = [
  { label: "Home", href: "/", note: "Start page" },
  { label: "Try the mini CTF", href: "/#mini-ctf", note: "30-second challenge" },
  { label: "Culture & syllabus", href: "/culture/syllabus", note: "Hands-On Weekends" },
  { label: "Executive committee", href: "/panel", note: "Meet the panel" },
  { label: "Gallery", href: "/gallery", note: "Photos by event" },
  { label: "Free resources", href: "/resources", note: "Roadmaps and guides" },
  { label: "Join as a member", href: "/register", note: "Registration" },
  { label: "Login", href: "/login", note: "Member or admin" },
];

/** Small button for the hero so touch users can open the palette too. */
export function PaletteHint() {
  return (
    <button
      type="button"
      onClick={() => window.dispatchEvent(new Event(OPEN_EVENT))}
      className="inline-flex items-center gap-2 rounded-lg border border-gray-200 bg-white/70 px-3 py-2 text-sm font-semibold text-gray-600 backdrop-blur-md transition-colors hover:border-brandPurple hover:text-brandPurple focus:outline-none focus-visible:ring-2 focus-visible:ring-brandPurple"
    >
      Jump anywhere
      <kbd className="hidden rounded border border-gray-300 bg-gray-50 px-1.5 py-0.5 font-mono text-[11px] text-gray-500 sm:inline">
        Ctrl K
      </kbd>
    </button>
  );
}

export default function CommandPalette() {
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const [q, setQ] = useState("");
  const [index, setIndex] = useState(0);
  const dialogRef = useFocusTrap<HTMLDivElement>(open);

  const results = useMemo(() => {
    const needle = q.trim().toLowerCase();
    return needle
      ? ITEMS.filter((i) => `${i.label} ${i.note}`.toLowerCase().includes(needle))
      : ITEMS;
  }, [q]);

  const active = Math.min(index, Math.max(results.length - 1, 0));

  const close = () => {
    setOpen(false);
    setQ("");
    setIndex(0);
  };

  const go = (href: string) => {
    close();
    router.push(href);
  };

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setOpen((v) => !v);
      }
    };
    const onOpen = () => setOpen(true);
    window.addEventListener("keydown", onKey);
    window.addEventListener(OPEN_EVENT, onOpen);
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener(OPEN_EVENT, onOpen);
    };
  }, []);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-[60] flex items-start justify-center bg-gray-950/50 p-4 pt-[15vh] backdrop-blur-sm"
      onClick={close}
    >
      <div
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-label="Jump to a page"
        tabIndex={-1}
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-lg overflow-hidden rounded-2xl border border-slate-700/60 bg-slate-950 shadow-2xl"
      >
        <div className="flex items-center gap-3 border-b border-slate-800 px-4 py-3 font-mono">
          <span className="text-purple-400">$</span>
          <input
            value={q}
            onChange={(e) => {
              setQ(e.target.value);
              setIndex(0);
            }}
            onKeyDown={(e) => {
              if (e.key === "Escape") close();
              if (e.key === "ArrowDown") {
                e.preventDefault();
                setIndex((active + 1) % Math.max(results.length, 1));
              }
              if (e.key === "ArrowUp") {
                e.preventDefault();
                setIndex((active - 1 + results.length) % Math.max(results.length, 1));
              }
              if (e.key === "Enter" && results[active]) go(results[active].href);
            }}
            placeholder="goto..."
            aria-label="Search pages"
            autoComplete="off"
            spellCheck={false}
            className="flex-1 bg-transparent text-sm text-slate-100 caret-purple-400 outline-none placeholder:text-slate-600"
          />
          <kbd className="rounded border border-slate-700 px-1.5 py-0.5 text-[11px] text-slate-500">Esc</kbd>
        </div>

        <ul role="listbox" aria-label="Pages" className="max-h-72 overflow-y-auto p-2">
          {results.length === 0 && <li className="px-3 py-6 text-center text-sm text-slate-500">No page matches &quot;{q}&quot;.</li>}
          {results.map((item, i) => (
            <li key={item.href} role="option" aria-selected={i === active}>
              <button
                type="button"
                onClick={() => go(item.href)}
                onMouseEnter={() => setIndex(i)}
                className={`flex w-full items-center justify-between rounded-lg px-3 py-2.5 text-left text-sm transition-colors ${
                  i === active ? "bg-slate-800 text-white" : "text-slate-300"
                }`}
              >
                <span className="font-semibold">{item.label}</span>
                <span className="text-xs text-slate-500">{item.note}</span>
              </button>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

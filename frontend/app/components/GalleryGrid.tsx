"use client";

import { useCallback, useEffect, useState } from "react";
import type { GalleryItemData } from "../data/homepage";
import { mergeGalleryItems } from "./GalleryMoments";

export default function GalleryGrid({ items }: { items: GalleryItemData[] }) {
  const list = mergeGalleryItems(items);
  const [active, setActive] = useState<number | null>(null);
  const total = list.length;

  const close = useCallback(() => setActive(null), []);
  const prev = useCallback(
    () => setActive((i) => (i === null ? i : (i - 1 + total) % total)),
    [total],
  );
  const next = useCallback(
    () => setActive((i) => (i === null ? i : (i + 1) % total)),
    [total],
  );

  useEffect(() => {
    if (active === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
      if (e.key === "ArrowLeft") prev();
      if (e.key === "ArrowRight") next();
    };
    document.addEventListener("keydown", onKey);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = prevOverflow;
    };
  }, [active, close, prev, next]);

  if (total === 0) {
    return (
      <p className="text-center text-gray-500 font-medium py-20">
        No photos yet. Check back soon.
      </p>
    );
  }

  const current = active !== null ? list[active] : null;
  const showTitle = (t?: string) => Boolean(t && !t.startsWith("IMG_"));

  return (
    <>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {list.map((item, i) => (
          <button
            key={item.id}
            type="button"
            onClick={() => setActive(i)}
            className="group relative aspect-[4/3] overflow-hidden rounded-3xl border border-gray-200/80 bg-slate-100 shadow-sm text-left transition-all duration-300 hover:-translate-y-1 hover:shadow-xl focus:outline-none focus-visible:ring-2 focus-visible:ring-brandPurple"
            aria-label={`Open photo: ${item.title || item.date}`}
          >
            {item.image ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                src={item.image}
                alt={item.title || "AUSTCAIC gallery photo"}
                loading="lazy"
                className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
              />
            ) : (
              <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-blue-950 to-purple-950 p-6 text-center text-white font-bold">
                {item.title}
              </div>
            )}
            <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/75 to-transparent p-4 pt-12 text-white">
              {showTitle(item.title) && (
                <p className="font-black leading-snug line-clamp-2">{item.title}</p>
              )}
              <p className="text-xs font-bold uppercase tracking-wider text-white/80">
                {item.date}
              </p>
            </div>
          </button>
        ))}
      </div>

      {current && (
        <div
          className="fixed inset-0 z-[60] flex items-center justify-center bg-gray-950/90 p-3 sm:p-6 backdrop-blur-md"
          role="dialog"
          aria-modal="true"
          aria-label={current.title || "Gallery photo"}
          onClick={close}
        >
          <button
            type="button"
            onClick={close}
            className="absolute right-4 top-4 z-10 rounded-full border border-white/20 bg-black/70 p-2.5 text-white hover:bg-black focus:outline-none focus-visible:ring-2 focus-visible:ring-brandPurple"
            aria-label="Close"
          >
            <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              prev();
            }}
            className="absolute left-3 top-1/2 z-10 -translate-y-1/2 rounded-full border border-white/20 bg-black/70 p-3 text-white hover:bg-black focus:outline-none focus-visible:ring-2 focus-visible:ring-brandPurple"
            aria-label="Previous photo"
          >
            <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M15 19l-7-7 7-7" />
            </svg>
          </button>
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              next();
            }}
            className="absolute right-3 top-1/2 z-10 -translate-y-1/2 rounded-full border border-white/20 bg-black/70 p-3 text-white hover:bg-black focus:outline-none focus-visible:ring-2 focus-visible:ring-brandPurple"
            aria-label="Next photo"
          >
            <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M9 5l7 7-7 7" />
            </svg>
          </button>

          <figure
            className="flex max-h-[92vh] w-full max-w-4xl flex-col items-center gap-4"
            onClick={(e) => e.stopPropagation()}
          >
            {current.image && (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                src={current.image}
                alt={current.title || "AUSTCAIC gallery photo"}
                className="max-h-[72vh] w-auto max-w-full rounded-2xl object-contain shadow-2xl"
              />
            )}
            <figcaption className="max-w-2xl text-center text-white">
              <span className="inline-block rounded-lg border border-white/20 bg-white/10 px-3 py-1 text-xs font-bold uppercase tracking-wider">
                {current.date} · {active! + 1} / {total}
              </span>
              {showTitle(current.title) && (
                <h2 className="mt-3 text-xl font-black sm:text-2xl">{current.title}</h2>
              )}
              {current.description && (
                <p className="mt-2 whitespace-pre-line text-sm text-white/80">
                  {current.description}
                </p>
              )}
            </figcaption>
          </figure>
        </div>
      )}
    </>
  );
}

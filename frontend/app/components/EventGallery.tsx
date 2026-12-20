"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import type { GalleryEvent } from "@/lib/gallery";

type Selection = { event: GalleryEvent; index: number };

export default function EventGallery({ events }: { events: GalleryEvent[] }) {
  const [selected, setSelected] = useState<Selection | null>(null);

  if (events.length === 0) {
    return (
      <p className="max-w-6xl mx-auto rounded-[1.75rem] border border-gray-200/80 bg-white p-10 text-center font-medium text-gray-500">
        No photos yet. Check back after our next event.
      </p>
    );
  }

  return (
    <div className="max-w-6xl mx-auto space-y-16">
      {events.map((event, eventIndex) => (
        <section key={event.key} aria-labelledby={`gallery-event-${eventIndex}`}>
          <div className="mb-6 flex flex-wrap items-end justify-between gap-x-6 gap-y-2 border-b border-gray-200 pb-4">
            <div className="min-w-0">
              <p className="text-sm font-bold text-brandPurple">{event.date}</p>
              <h2
                id={`gallery-event-${eventIndex}`}
                className="mt-1 text-2xl md:text-3xl font-black tracking-tight text-gray-950 break-words"
              >
                {event.title}
              </h2>
            </div>
            <p className="text-sm font-bold text-gray-500 tabular-nums">
              {event.photos.length} {event.photos.length === 1 ? "photo" : "photos"}
            </p>
          </div>

          <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {event.photos.map((photo, index) => (
              <li key={photo.id}>
                <button
                  type="button"
                  onClick={() => setSelected({ event, index })}
                  aria-label={`Open photo ${index + 1} of ${event.photos.length} from ${event.title}`}
                  className="group block w-full cursor-pointer rounded-2xl text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-brandPurple focus-visible:ring-offset-4"
                >
                  <span className="relative block aspect-[4/3] overflow-hidden rounded-2xl border border-gray-200/80 bg-gray-100 shadow-sm transition-shadow duration-300 group-hover:shadow-lg">
                    <Image
                      src={photo.src}
                      alt=""
                      fill
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                      className="object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  </span>
                  {photo.caption && (
                    <span className="mt-3 line-clamp-2 text-sm font-medium text-gray-600">
                      {photo.caption}
                    </span>
                  )}
                </button>
              </li>
            ))}
          </ul>
        </section>
      ))}

      {selected && (
        <Lightbox
          selection={selected}
          onSelect={(index) => setSelected({ ...selected, index })}
          onClose={() => setSelected(null)}
        />
      )}
    </div>
  );
}

const CONTROL =
  "flex h-11 w-11 shrink-0 cursor-pointer items-center justify-center rounded-full border border-white/20 bg-black/60 text-white transition-colors hover:bg-black focus:outline-none focus-visible:ring-2 focus-visible:ring-white";

/**
 * A native modal dialog: the browser's top layer puts it above the sticky
 * header, and focus containment, Escape and focus return come built in.
 */
function Lightbox({
  selection: { event, index },
  onSelect,
  onClose,
}: {
  selection: Selection;
  onSelect: (index: number) => void;
  onClose: () => void;
}) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const photo = event.photos[index];
  const total = event.photos.length;
  // Close natively before unmounting, or focus is not returned to the photo.
  const close = () => dialogRef.current?.close();
  const step = (by: number) => onSelect((index + by + total) % total);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (dialog && !dialog.open) dialog.showModal();
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, []);

  return (
    <dialog
      ref={dialogRef}
      aria-label={`${event.title} photos`}
      onClose={onClose}
      onKeyDown={(e) => {
        if (total < 2) return;
        if (e.key === "ArrowLeft") step(-1);
        if (e.key === "ArrowRight") step(1);
      }}
      className="m-0 h-dvh max-h-none w-screen max-w-none bg-gray-950/95 text-white"
    >
      <div className="flex h-full flex-col">
        <div className="flex items-center justify-between gap-4 p-4 sm:px-6">
          <p className="text-sm font-bold text-gray-300 tabular-nums" aria-live="polite">
            {index + 1} / {total}
          </p>
          <button type="button" onClick={close} aria-label="Close photo" className={CONTROL}>
            <Icon d="M6 18L18 6M6 6l12 12" />
          </button>
        </div>

        {/* Clicking the empty area around the photo closes the dialog. */}
        <div
          className="relative min-h-0 flex-1"
          onClick={(e) => e.target === e.currentTarget && close()}
        >
          <Image
            key={photo.id}
            src={photo.src}
            alt={photo.caption ?? `${event.title}, photo ${index + 1}`}
            fill
            sizes="100vw"
            loading="eager"
            className="pointer-events-none object-contain px-4 sm:px-20"
          />
          {total > 1 && (
            <>
              <button
                type="button"
                onClick={() => step(-1)}
                aria-label="Previous photo"
                className={`${CONTROL} absolute left-3 top-1/2 -translate-y-1/2`}
              >
                <Icon d="M15 19l-7-7 7-7" />
              </button>
              <button
                type="button"
                onClick={() => step(1)}
                aria-label="Next photo"
                className={`${CONTROL} absolute right-3 top-1/2 -translate-y-1/2`}
              >
                <Icon d="M9 5l7 7-7 7" />
              </button>
            </>
          )}
        </div>

        <div className="mx-auto max-h-[30dvh] w-full max-w-3xl overflow-y-auto p-5 text-center">
          <p className="text-lg font-black tracking-tight">{event.title}</p>
          <p className="text-sm font-medium text-gray-400">{event.date}</p>
          {photo.caption && (
            <p className="mt-2 whitespace-pre-line text-sm leading-relaxed text-gray-200">
              {photo.caption}
            </p>
          )}
        </div>
      </div>
    </dialog>
  );
}

function Icon({ d }: { d: string }) {
  return (
    <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d={d} />
    </svg>
  );
}

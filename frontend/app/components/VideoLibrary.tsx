"use client";

import { useEffect, useRef, useState } from "react";
import FadeIn from "./FadeIn";

export type SegmentKey = "CYBERSECURITY_CTF" | "AI_ML" | "ACADEMIC_RESEARCH";

export type LibraryVideo = {
  id: string;
  url: string;
  title: string;
  channelName: string | null;
  thumbnailUrl: string;
  segment: SegmentKey;
};

type SegmentMeta = {
  key: SegmentKey;
  label: string;
  tagline: string;
  /** Tailwind gradient stops for the icon tile, chip and play button. */
  gradient: string;
  /** Soft background for the segment label panel. */
  tint: string;
  /** Literal class so Tailwind can see it. */
  hoverText: string;
  ring: string;
  glow: string;
  icon: React.ReactNode;
};

const ICON = "w-6 h-6";

export const SEGMENTS: SegmentMeta[] = [
  {
    key: "CYBERSECURITY_CTF",
    label: "Cyber Security & CTF",
    tagline:
      "Exploitation, defence, forensics and walkthroughs from capture-the-flag competitions.",
    gradient: "from-brandBlue to-cyan-500",
    tint: "from-blue-50/90 via-white to-cyan-50/60",
    hoverText: "group-hover:text-brandBlue",
    ring: "hover:border-cyan-300/80",
    glow: "hover:shadow-[0_24px_50px_-16px_rgba(30,58,138,0.35)]",
    icon: (
      <svg className={ICON} fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
      </svg>
    ),
  },
  {
    key: "AI_ML",
    label: "AI & ML",
    tagline:
      "Machine learning foundations, deep learning, LLMs and hands-on model building.",
    gradient: "from-brandPurple to-fuchsia-500",
    tint: "from-purple-50/90 via-white to-fuchsia-50/60",
    hoverText: "group-hover:text-brandPurple",
    ring: "hover:border-fuchsia-300/80",
    glow: "hover:shadow-[0_24px_50px_-16px_rgba(109,40,217,0.35)]",
    icon: (
      <svg className={ICON} fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 3v2m6-2v2M9 19v2m6-2v2M5 9H3m2 6H3m18-6h-2m2 6h-2M7 19h10a2 2 0 002-2V7a2 2 0 00-2-2H7a2 2 0 00-2 2v10a2 2 0 002 2zM9 9h6v6H9V9z" />
      </svg>
    ),
  },
  {
    key: "ACADEMIC_RESEARCH",
    label: "Academic Research",
    tagline:
      "Reading papers, writing them, research methods and talks from the academic world.",
    gradient: "from-indigo-600 to-sky-500",
    tint: "from-indigo-50/90 via-white to-sky-50/60",
    hoverText: "group-hover:text-indigo-700",
    ring: "hover:border-sky-300/80",
    glow: "hover:shadow-[0_24px_50px_-16px_rgba(79,70,229,0.35)]",
    icon: (
      <svg className={ICON} fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
        <path d="M12 14l9-5-9-5-9 5 9 5z" />
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 14l6.16-3.422a12.083 12.083 0 01.665 6.479A11.952 11.952 0 0012 20.055a11.952 11.952 0 00-6.824-2.998 12.078 12.078 0 01.665-6.479L12 14zm0 0v6.5M3 9l9 5 9-5-9-5-9 5z" />
      </svg>
    ),
  },
];

type Filter = SegmentKey | "ALL";

export default function VideoLibrary({ videos }: { videos: LibraryVideo[] }) {
  const [filter, setFilter] = useState<Filter>("ALL");

  const bySegment = new Map<SegmentKey, LibraryVideo[]>(
    SEGMENTS.map((s) => [s.key, videos.filter((v) => v.segment === s.key)]),
  );
  const visible = filter === "ALL" ? SEGMENTS : SEGMENTS.filter((s) => s.key === filter);

  const tabs: { key: Filter; label: string; count: number }[] = [
    { key: "ALL", label: "All videos", count: videos.length },
    ...SEGMENTS.map((s) => ({
      key: s.key,
      label: s.label,
      count: bySegment.get(s.key)?.length ?? 0,
    })),
  ];

  return (
    <div id="videos">
      {/* ================= SEGMENT FILTER BAR ================= */}
      <div className="sticky top-16 sm:top-20 z-30 -mx-6 px-6 py-3 bg-white/75 backdrop-blur-xl border-y border-gray-200/70">
        <div
          className="max-w-6xl mx-auto flex items-center gap-2 overflow-x-auto no-scrollbar"
          role="group"
          aria-label="Filter videos by segment"
        >
          {tabs.map((tab) => {
            const active = filter === tab.key;
            return (
              <button
                key={tab.key}
                type="button"
                onClick={() => setFilter(tab.key)}
                aria-pressed={active}
                className={`shrink-0 inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm font-bold transition-all duration-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-brandPurple/50 ${
                  active
                    ? "bg-gradient-to-r from-brandBlue to-brandPurple text-white shadow-[0_8px_24px_rgba(29,78,216,0.28)]"
                    : "bg-white text-gray-600 border border-gray-200 hover:border-brandPurple/40 hover:text-brandPurple"
                }`}
              >
                {tab.label}
                <span
                  className={`min-w-6 rounded-full px-1.5 py-0.5 text-[11px] font-black tabular-nums ${
                    active ? "bg-white/20 text-white" : "bg-gray-100 text-gray-500"
                  }`}
                >
                  {tab.count}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* ================= SEGMENT SECTIONS ================= */}
      <div className="max-w-6xl mx-auto pt-10 space-y-8">
        {visible.map((segment) => (
          <SegmentSection
            key={segment.key}
            segment={segment}
            videos={bySegment.get(segment.key) ?? []}
          />
        ))}
      </div>
    </div>
  );
}

/**
 * One wide panel per segment: the segment name on the left, its videos in a
 * horizontal slider on the right. The slider is native scroll with snap
 * points, so touch swipe, trackpads and keyboard scrolling all work; the
 * arrow buttons just page it.
 */
function SegmentSection({
  segment,
  videos,
}: {
  segment: SegmentMeta;
  videos: LibraryVideo[];
}) {
  const headingId = `segment-${segment.key.toLowerCase()}`;
  const trackRef = useRef<HTMLDivElement>(null);
  const [edges, setEdges] = useState({ atStart: true, atEnd: true });

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;

    const measure = () => {
      // 2px of slack absorbs sub-pixel scroll positions at either end.
      setEdges({
        atStart: track.scrollLeft <= 2,
        atEnd: track.scrollLeft + track.clientWidth >= track.scrollWidth - 2,
      });
    };

    // Fires once on observe, then on every resize of the track.
    const observer = new ResizeObserver(measure);
    observer.observe(track);
    track.addEventListener("scroll", measure, { passive: true });
    return () => {
      observer.disconnect();
      track.removeEventListener("scroll", measure);
    };
  }, [videos.length]);

  const page = (direction: 1 | -1) => {
    const track = trackRef.current;
    if (!track) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    track.scrollBy({
      left: direction * track.clientWidth * 0.9,
      behavior: reduce ? "auto" : "smooth",
    });
  };

  const scrollable = !(edges.atStart && edges.atEnd);

  return (
    <FadeIn>
      <section
        aria-labelledby={headingId}
        className="scroll-mt-40 overflow-hidden rounded-[2rem] border border-gray-200/80 bg-white/80 backdrop-blur-xl shadow-[0_20px_50px_-30px_rgba(15,23,42,0.35)]"
      >
        <div className="flex flex-col lg:flex-row">
          {/* ---------- Segment label ---------- */}
          <div
            className={`relative shrink-0 lg:w-64 xl:w-72 p-6 sm:p-8 bg-gradient-to-br ${segment.tint} border-b lg:border-b-0 lg:border-r border-gray-200/70 flex flex-col`}
          >
            <span
              className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${segment.gradient} text-white flex items-center justify-center shadow-lg`}
            >
              {segment.icon}
            </span>
            <h2
              id={headingId}
              className="mt-5 text-2xl xl:text-3xl font-black tracking-tight text-gray-950 leading-tight"
            >
              {segment.label}
            </h2>
            <p className="mt-2 text-sm text-gray-500 font-medium leading-relaxed">
              {segment.tagline}
            </p>

            <span className="mt-6 lg:mt-auto lg:pt-8 text-xs font-black uppercase tracking-widest text-gray-400">
              {videos.length} {videos.length === 1 ? "video" : "videos"}
            </span>
          </div>

          {/* ---------- Video slider ---------- */}
          <div className="relative min-w-0 flex-1">
            {videos.length === 0 ? (
              <div className="h-full min-h-56 flex flex-col items-center justify-center px-6 py-12 text-center">
                <span
                  className={`mb-4 w-12 h-12 rounded-2xl bg-gradient-to-br ${segment.gradient} text-white/95 flex items-center justify-center opacity-80`}
                >
                  <svg className="w-5 h-5 ml-0.5" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                    <path d="M8 5v14l11-7z" />
                  </svg>
                </span>
                <p className="font-black text-gray-900 tracking-tight">Videos are on the way</p>
                <p className="mt-1 text-sm text-gray-500 font-medium">
                  We are curating the best {segment.label} content for this shelf.
                </p>
              </div>
            ) : (
              <>
                <div
                  ref={trackRef}
                  role="region"
                  aria-label={`${segment.label} videos`}
                  className="flex gap-5 overflow-x-auto no-scrollbar snap-x snap-mandatory scroll-px-6 sm:scroll-px-8 px-6 sm:px-8 py-6 sm:py-8"
                >
                  {videos.map((video, index) => (
                    <div
                      key={video.id}
                      className="snap-start shrink-0 flex w-[82%] sm:w-[calc((100%-1.25rem)/2)] xl:w-[calc((100%-2.5rem)/3)]"
                    >
                      <VideoCard video={video} segment={segment} index={index} />
                    </div>
                  ))}
                </div>

                {/* Edge fades hint that there is more to scroll to. */}
                <div
                  aria-hidden="true"
                  className={`pointer-events-none absolute inset-y-0 left-0 w-10 bg-gradient-to-r from-white/95 to-transparent transition-opacity duration-300 ${
                    edges.atStart ? "opacity-0" : "opacity-100"
                  }`}
                />
                <div
                  aria-hidden="true"
                  className={`pointer-events-none absolute inset-y-0 right-0 w-10 bg-gradient-to-l from-white/95 to-transparent transition-opacity duration-300 ${
                    edges.atEnd ? "opacity-0" : "opacity-100"
                  }`}
                />

                {/* Arrows float over the slider's edges, level with the cards. */}
                {scrollable && (
                  <>
                    <SliderButton
                      direction={-1}
                      hidden={edges.atStart}
                      onClick={() => page(-1)}
                      label={`Previous ${segment.label} videos`}
                    />
                    <SliderButton
                      direction={1}
                      hidden={edges.atEnd}
                      onClick={() => page(1)}
                      label={`Next ${segment.label} videos`}
                    />
                  </>
                )}
              </>
            )}
          </div>
        </div>
      </section>
    </FadeIn>
  );
}

function SliderButton({
  direction,
  hidden,
  onClick,
  label,
}: {
  direction: 1 | -1;
  /** At that end of the slider: fade out rather than sit there disabled. */
  hidden: boolean;
  onClick: () => void;
  label: string;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      disabled={hidden}
      aria-label={label}
      className={`absolute top-1/2 z-20 -translate-y-1/2 ${
        direction === 1 ? "right-2 sm:right-3" : "left-2 sm:left-3"
      } w-11 h-11 sm:w-12 sm:h-12 rounded-full ${
        direction === 1 ? "bg-gradient-to-r" : "bg-gradient-to-l"
      } from-brandBlue to-brandPurple text-white border-2 border-white flex items-center justify-center shadow-[0_10px_28px_rgba(76,29,149,0.45)] transition-all duration-300 hover:scale-110 hover:shadow-[0_14px_34px_rgba(76,29,149,0.6)] active:scale-95 focus:outline-none focus-visible:ring-4 focus-visible:ring-brandPurple/40 ${
        hidden ? "opacity-0 scale-90 pointer-events-none" : "opacity-100"
      }`}
    >
      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth="2.5"
          d={direction === 1 ? "M9 5l7 7-7 7" : "M15 19l-7-7 7-7"}
        />
      </svg>
    </button>
  );
}

function VideoCard({
  video,
  segment,
  index,
}: {
  video: LibraryVideo;
  segment: SegmentMeta;
  index: number;
}) {
  return (
    <a
      href={video.url}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`Watch "${video.title}" on YouTube (opens in a new tab)`}
      className={`group flex w-full flex-col rounded-[1.75rem] bg-white border border-gray-200/80 overflow-hidden shadow-[0_10px_30px_-18px_rgba(15,23,42,0.25)] transition-all duration-500 hover:-translate-y-1.5 ${segment.ring} ${segment.glow} focus:outline-none focus-visible:ring-2 focus-visible:ring-brandPurple focus-visible:ring-offset-2 animate-fade-up`}
      style={{ animationDelay: `${Math.min(index, 8) * 70}ms` }}
    >
      {/* Thumbnail */}
      <div className="relative aspect-video overflow-hidden bg-slate-900">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={video.thumbnailUrl}
          alt=""
          loading="lazy"
          decoding="async"
          className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.06]"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-gray-950/70 via-gray-950/10 to-transparent transition-opacity duration-500 group-hover:from-gray-950/80" />

        {/* Segment chip */}
        <span
          className={`absolute top-3 left-3 inline-flex items-center gap-1.5 rounded-full bg-gradient-to-r ${segment.gradient} px-3 py-1 text-[10px] font-black uppercase tracking-wider text-white shadow-md`}
        >
          {segment.label}
        </span>

        {/* Play button */}
        <span className="absolute inset-0 flex items-center justify-center">
          <span className="relative flex h-16 w-16 items-center justify-center">
            <span
              className={`absolute inset-0 rounded-full bg-gradient-to-br ${segment.gradient} opacity-0 blur-md transition-opacity duration-500 group-hover:opacity-70`}
            />
            <span className="relative flex h-14 w-14 items-center justify-center rounded-full bg-white/90 backdrop-blur-md text-gray-950 shadow-xl transition-all duration-500 group-hover:scale-110 group-hover:bg-white">
              <svg
                className={`h-6 w-6 ml-1 transition-colors duration-300 ${segment.hoverText}`}
                viewBox="0 0 24 24"
                fill="currentColor"
                aria-hidden="true"
              >
                <path d="M8 5v14l11-7z" />
              </svg>
            </span>
          </span>
        </span>
      </div>

      {/* Body */}
      <div className="flex flex-1 flex-col p-5 sm:p-6">
        <h3
          className={`line-clamp-2 text-base sm:text-lg font-black leading-snug tracking-tight text-gray-950 transition-colors duration-300 ${segment.hoverText}`}
        >
          {video.title}
        </h3>

        {video.channelName && (
          <p className="mt-3 flex items-center gap-2 text-sm font-bold text-gray-500">
            <span
              className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-gradient-to-br ${segment.gradient} text-[10px] font-black text-white`}
              aria-hidden="true"
            >
              {video.channelName.charAt(0).toUpperCase()}
            </span>
            <span className="truncate">{video.channelName}</span>
          </p>
        )}

        <div className="mt-auto pt-5">
          <span className="flex items-center justify-between border-t border-gray-100 pt-4 text-sm font-bold">
            <span className="inline-flex items-center gap-2 text-gray-900">
              <svg className="h-5 w-5 text-[#FF0000]" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                <path d="M23.5 6.2a3 3 0 00-2.1-2.1C19.5 3.6 12 3.6 12 3.6s-7.5 0-9.4.5A3 3 0 00.5 6.2 31.4 31.4 0 000 12a31.4 31.4 0 00.5 5.8 3 3 0 002.1 2.1c1.9.5 9.4.5 9.4.5s7.5 0 9.4-.5a3 3 0 002.1-2.1A31.4 31.4 0 0024 12a31.4 31.4 0 00-.5-5.8zM9.6 15.6V8.4l6.3 3.6-6.3 3.6z" />
              </svg>
              Watch on YouTube
            </span>
            <svg
              className="h-4 w-4 text-gray-400 transition-all duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-brandPurple"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
              aria-hidden="true"
            >
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M7 17L17 7M17 7H8M17 7v9" />
            </svg>
          </span>
        </div>
      </div>
    </a>
  );
}

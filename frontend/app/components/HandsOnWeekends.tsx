"use client";

import Link from "next/link";
import FadeIn from "./FadeIn";

const WEEKEND_PILLARS = [
  {
    day: "FRIDAY",
    title: "Cyber & CTF Drills",
    detail: "Live OSINT, web exploitation, and guided challenge walkthroughs.",
    dotClass: "bg-blue-400",
    borderClass: "hover:border-blue-400/50",
  },
  {
    day: "SATURDAY",
    title: "AI & ML Build Sprints",
    detail:
      "Hands-on Python, model training, and real-world notebook workshops.",
    dotClass: "bg-purple-400",
    borderClass: "hover:border-purple-400/50",
  },
  {
    day: "WEEKEND CLINIC",
    title: "Research & Mentorship",
    detail: "Paper reading circles, gap analysis, and project debugging.",
    dotClass: "bg-indigo-400",
    borderClass: "hover:border-indigo-400/50",
  },
];

const MARQUEE_ITEMS = [
  "SPRING 2026 COHORT",
  "FRIDAY & SATURDAY SESSIONS",
  "LIVE CTF DRILLS",
  "HANDS-ON AI/ML SPRINTS",
  "RESEARCH CLINICS",
  "MENTOR-LED DEBUGGING",
  "REAL-WORLD PROJECTS",
  "AUSTCAIC EXCLUSIVE",
];

export function HandsOnWeekendsBanner() {
  return (
    <div
      role="region"
      aria-label="Hands-on Weekends Announcement"
      className="relative z-30 w-full overflow-hidden border-b border-white/15 text-white shadow-[0_6px_24px_rgba(29,78,216,0.2)]"
    >
      <style>{`
        @keyframes ann-gradient-shift {
          0% { background-position: 0% 50%; }
          50% { background-position: 100% 50%; }
          100% { background-position: 0% 50%; }
        }
        @keyframes ann-sheen {
          0% { transform: translateX(-120%) skewX(-20deg); }
          55%, 100% { transform: translateX(260%) skewX(-20deg); }
        }
        .ann-bg {
          background: linear-gradient(95deg, #0f172a 0%, #1d4ed8 35%, #6d28d9 68%, #0f172a 100%);
          background-size: 220% 220%;
          animation: ann-gradient-shift 9s ease-in-out infinite;
        }
        .ann-sheen-bar {
          animation: ann-sheen 4.8s ease-in-out infinite;
        }
        @media (prefers-reduced-motion: reduce) {
          .ann-bg,
          .ann-sheen-bar {
            animation: none !important;
          }
        }
      `}</style>

      <div className="ann-bg relative w-full">
        <div
          aria-hidden="true"
          className="ann-sheen-bar pointer-events-none absolute inset-y-0 left-0 w-1/3 bg-gradient-to-r from-transparent via-white/15 to-transparent"
        />

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 py-3 flex flex-wrap items-center justify-center gap-x-3.5 gap-y-2 text-center">
          <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/15 border border-white/25 backdrop-blur-md text-[11px] font-extrabold tracking-[0.14em] uppercase text-white shrink-0">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-300 opacity-80" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-300" />
            </span>
            Coming Soon
          </span>

          <p className="text-xs sm:text-sm md:text-[15px] font-medium text-white/95 leading-snug">
            <span className="font-extrabold tracking-tight text-white">
              Hands-on Weekends
            </span>{" "}
            <span
              className="inline-block mx-1 text-white/45"
              aria-hidden="true"
            >
              &bull;
            </span>{" "}
            <span className="font-bold text-amber-300">Spring 2026</span>{" "}
            <span className="hidden md:inline text-white/85">
              &mdash; Friday &amp; Saturday Cyber, AI/ML &amp; Research Sessions
            </span>
          </p>

          <a
            href="#hands-on-weekends"
            className="group inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-white text-slate-900 text-xs font-bold shadow-sm hover:bg-amber-300 hover:text-slate-950 transition-all duration-200 shrink-0"
          >
            <span>Explore Tracks</span>
            <svg
              className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-0.5"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
              aria-hidden="true"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2.5"
                d="M14 5l7 7m0 0l-7 7m7-7H3"
              />
            </svg>
          </a>
        </div>
      </div>
    </div>
  );
}

export default function HandsOnWeekends() {
  return (
    <section
      id="hands-on-weekends"
      className="py-20 px-4 sm:px-6 relative z-20 overflow-hidden scroll-mt-20"
    >
      <style>{`
        @keyframes how-marquee {
          0% { transform: translateX(0%); }
          100% { transform: translateX(-50%); }
        }
        @keyframes how-aurora {
          0%, 100% { transform: translate(0px, 0px) scale(1); }
          33% { transform: translate(28px, -18px) scale(1.08); }
          66% { transform: translate(-20px, 16px) scale(0.95); }
        }
        @keyframes how-shimmer {
          0% { background-position: 0% 50%; }
          100% { background-position: 200% 50%; }
        }
        @keyframes how-scan {
          0% { transform: translateY(-100%); opacity: 0; }
          25% { opacity: 0.45; }
          75% { opacity: 0.45; }
          100% { transform: translateY(500%); opacity: 0; }
        }
        .how-marquee-track {
          display: flex;
          width: max-content;
          animation: how-marquee 26s linear infinite;
        }
        .how-marquee-wrap:hover .how-marquee-track {
          animation-play-state: paused;
        }
        .how-aurora-1 {
          animation: how-aurora 11s ease-in-out infinite;
        }
        .how-aurora-2 {
          animation: how-aurora 14s ease-in-out infinite reverse;
        }
        .how-shimmer-text {
          background-size: 200% auto;
          animation: how-shimmer 4.5s linear infinite;
        }
        .how-scanline {
          animation: how-scan 7s ease-in-out infinite;
        }
        @media (prefers-reduced-motion: reduce) {
          .how-marquee-track,
          .how-aurora-1,
          .how-aurora-2,
          .how-shimmer-text,
          .how-scanline {
            animation: none !important;
          }
        }
      `}</style>

      <div className="max-w-6xl mx-auto">
        <FadeIn>
          <div className="relative rounded-[2.5rem] p-[1.5px] bg-gradient-to-br from-brandBlue/60 via-brandPurple/60 to-indigo-400/50 shadow-[0_25px_80px_rgba(29,78,216,0.18)]">
            <div className="relative rounded-[calc(2.5rem-1.5px)] bg-slate-950 text-white overflow-hidden">
              {/* Subtle Cyber Grid */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_right,#ffffff0a_1px,transparent_1px),linear-gradient(to_bottom,#ffffff0a_1px,transparent_1px)] bg-[size:32px_32px]"
              />

              {/* Moving Scanline Accent */}
              <div
                aria-hidden="true"
                className="how-scanline pointer-events-none absolute inset-x-0 top-0 h-24 bg-gradient-to-b from-transparent via-indigo-400/10 to-transparent"
              />

              {/* Moving Aurora Blobs */}
              <div
                aria-hidden="true"
                className="how-aurora-1 pointer-events-none absolute -top-24 -left-16 h-80 w-80 rounded-full bg-brandBlue/35 blur-[100px]"
              />
              <div
                aria-hidden="true"
                className="how-aurora-2 pointer-events-none absolute -bottom-24 -right-16 h-80 w-80 rounded-full bg-brandPurple/35 blur-[100px]"
              />

              {/* Main Content */}
              <div className="relative z-10 px-6 sm:px-10 md:px-14 pt-12 pb-10">
                <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-10">
                  <div className="max-w-2xl">
                    {/* Live Status Pill */}
                    <div className="inline-flex flex-wrap items-center gap-2.5 px-4 py-1.5 rounded-full bg-white/10 border border-white/15 backdrop-blur-md mb-6">
                      <span className="relative flex h-2.5 w-2.5">
                        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                        <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-400" />
                      </span>
                      <span className="text-xs font-bold tracking-[0.16em] uppercase text-emerald-300">
                        Coming Soon
                      </span>
                      <span className="text-white/30" aria-hidden="true">
                        &bull;
                      </span>
                      <span className="text-xs font-bold tracking-[0.14em] uppercase text-blue-200">
                        Spring 2026
                      </span>
                    </div>

                    <h2 className="text-3xl sm:text-5xl font-black tracking-tight leading-[1.1] mb-4">
                      Hands-on{" "}
                      <span className="how-shimmer-text bg-gradient-to-r from-blue-400 via-purple-400 to-blue-400 bg-clip-text text-transparent">
                        Weekends
                      </span>
                    </h2>

                    <p className="text-slate-300 text-base sm:text-lg leading-relaxed">
                      Our signature Friday&ndash;Saturday practical session
                      series returns for{" "}
                      <span className="text-white font-semibold">
                        Spring 2026
                      </span>
                      . Skip passive theory&mdash;build real AI models, solve
                      live CTF challenges, and sharpen research skills with
                      senior mentors every weekend.
                    </p>
                  </div>

                  {/* Right CTA Block */}
                  <div className="flex flex-wrap sm:flex-nowrap items-center gap-3 shrink-0">
                    <Link
                      href="/register"
                      className="group relative inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-gradient-to-r from-brandBlue to-brandPurple text-white font-bold text-sm shadow-[0_10px_30px_rgba(109,40,217,0.35)] hover:shadow-[0_14px_36px_rgba(109,40,217,0.55)] hover:-translate-y-0.5 transition-all duration-300 overflow-hidden"
                    >
                      <span className="relative z-10">
                        Get Ready for Spring 2026
                      </span>
                      <svg
                        className="relative z-10 w-4 h-4 transition-transform duration-300 group-hover:translate-x-1"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                        aria-hidden="true"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth="2.2"
                          d="M14 5l7 7m0 0l-7 7m7-7H3"
                        />
                      </svg>
                    </Link>

                    <Link
                      href="/culture/syllabus"
                      className="inline-flex items-center justify-center px-5 py-3.5 rounded-xl bg-white/5 border border-white/15 text-slate-200 font-semibold text-sm hover:bg-white/10 hover:text-white hover:-translate-y-0.5 transition-all duration-300"
                    >
                      Explore Syllabus
                    </Link>
                  </div>
                </div>

                {/* 3 Weekend Pillar Cards */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  {WEEKEND_PILLARS.map((item) => (
                    <div
                      key={item.title}
                      className={`group rounded-2xl bg-white/[0.04] border border-white/10 p-5 backdrop-blur-md transition-all duration-300 hover:-translate-y-1 hover:bg-white/[0.07] ${item.borderClass}`}
                    >
                      <div className="flex items-center gap-2 mb-3">
                        <span
                          className={`h-2 w-2 rounded-full ${item.dotClass}`}
                        />
                        <span className="text-[11px] font-bold tracking-[0.16em] uppercase text-slate-400">
                          {item.day}
                        </span>
                      </div>
                      <h3 className="text-lg font-bold text-white mb-1.5">
                        {item.title}
                      </h3>
                      <p className="text-sm text-slate-300/90 leading-relaxed">
                        {item.detail}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Moving Bottom Marquee Ribbon */}
              <div className="how-marquee-wrap relative z-10 border-t border-white/10 bg-white/[0.03] py-3.5 overflow-hidden select-none">
                <div className="how-marquee-track">
                  {[0, 1].map((dupIndex) => (
                    <div
                      key={dupIndex}
                      className="flex items-center gap-6 pr-6"
                      aria-hidden={dupIndex === 1}
                    >
                      {MARQUEE_ITEMS.map((text) => (
                        <div
                          key={`${dupIndex}-${text}`}
                          className="flex items-center gap-6 shrink-0"
                        >
                          <span className="text-xs font-bold tracking-[0.18em] uppercase text-slate-300/90 whitespace-nowrap">
                            {text}
                          </span>
                          <span className="h-1.5 w-1.5 rounded-full bg-gradient-to-r from-blue-400 to-purple-400 shrink-0" />
                        </div>
                      ))}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </FadeIn>
      </div>
    </section>
  );
}

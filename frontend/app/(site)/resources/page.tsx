import type { Metadata } from "next";
import { prisma } from "@/lib/prisma";
import FadeIn from "@/app/components/FadeIn";
import VideoLibrary, { type LibraryVideo } from "@/app/components/VideoLibrary";

export const metadata: Metadata = {
  title: "Free Resources | AUST Cybersecurity & AI Club",
  alternates: {
    canonical: "https://www.austcaic.com/resources",
  },
  description:
    "Free cybersecurity and AI learning resources from AUSTCAIC — the AUST Cybersecurity & AI Club. Curated YouTube videos on Cyber Security & CTF, AI & ML and Academic Research, plus roadmaps and guides for AUST students and the tech community in Dhaka.",
};

export default async function LabFree() {
  const rows = await prisma.resourceVideo.findMany({
    orderBy: [{ orderIndex: "asc" }, { createdAt: "desc" }],
    select: {
      id: true,
      url: true,
      title: true,
      channelName: true,
      thumbnailUrl: true,
      imageUrl: true,
      segment: true,
    },
  });
  // An uploaded thumbnail wins over YouTube's.
  const videos: LibraryVideo[] = rows.map(({ imageUrl, thumbnailUrl, ...rest }) => ({
    ...rest,
    thumbnailUrl: imageUrl ?? thumbnailUrl,
  }));

  return (
    <main className="relative overflow-hidden bg-gray-50/60">
      {/* ================= HERO ================= */}
      <section className="relative px-6 pt-16 pb-14 sm:pt-20 sm:pb-16 text-center">
        <div className="pointer-events-none absolute inset-0" aria-hidden="true">
          <div className="absolute inset-0 bg-[url('/patterns/cubes.png')] opacity-[0.06]" />
          <div className="absolute -top-32 left-1/2 h-[28rem] w-[56rem] -translate-x-1/2 rounded-full bg-gradient-to-r from-blue-400/20 via-brandPurple/15 to-fuchsia-400/20 blur-3xl" />
        </div>

        <div className="relative max-w-3xl mx-auto">
          <div className="animate-fade-up" style={{ animationDelay: "0ms" }}>
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/80 border border-brandPurple/20 shadow-sm backdrop-blur-md">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-brandPurple opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-brandPurple" />
              </span>
              <span className="text-xs font-black uppercase tracking-widest text-transparent bg-clip-text bg-gradient-to-r from-brandBlue to-brandPurple">
                Resource Library
              </span>
            </span>
          </div>

          <div className="animate-fade-up" style={{ animationDelay: "150ms" }}>
            <h1 className="mt-6 text-4xl sm:text-5xl md:text-6xl font-black tracking-tighter text-gray-950 leading-[1.05]">
              Learn from the best,{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-brandBlue via-brandPurple to-brandBlue">
                curated for you
              </span>
            </h1>
          </div>

          <div className="animate-fade-up" style={{ animationDelay: "300ms" }}>
            <p className="mt-6 text-base sm:text-lg md:text-xl text-gray-600 font-medium leading-relaxed">
              Hand-picked videos on security, artificial intelligence and research,
              chosen by the AUSTCAIC team. Click any video to watch it on YouTube.
            </p>
          </div>

          <div className="animate-fade-up" style={{ animationDelay: "450ms" }}>
            <div className="mt-8 flex flex-wrap justify-center gap-3">
              <span className="inline-flex items-center gap-2 rounded-xl bg-white border border-gray-200 px-4 py-2 text-sm font-bold text-gray-700 shadow-sm">
                <span className="text-lg font-black text-transparent bg-clip-text bg-gradient-to-r from-brandBlue to-brandPurple tabular-nums">
                  {videos.length}
                </span>
                curated {videos.length === 1 ? "video" : "videos"}
              </span>
              <span className="inline-flex items-center gap-2 rounded-xl bg-white border border-gray-200 px-4 py-2 text-sm font-bold text-gray-700 shadow-sm">
                <span className="text-lg font-black text-transparent bg-clip-text bg-gradient-to-r from-brandBlue to-brandPurple">
                  3
                </span>
                learning tracks
              </span>
              <span className="inline-flex items-center gap-2 rounded-xl bg-white border border-gray-200 px-4 py-2 text-sm font-bold text-gray-700 shadow-sm">
                <span className="text-lg font-black text-transparent bg-clip-text bg-gradient-to-r from-brandBlue to-brandPurple">
                  100%
                </span>
                free
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* ================= VIDEO LIBRARY ================= */}
      <section className="relative px-6 pb-20">
        <VideoLibrary videos={videos} />
      </section>

      {/* ================= DOWNLOADS ================= */}
      <section className="relative px-6 pb-24">
        <div className="max-w-6xl mx-auto">
          <FadeIn>
            <div className="mb-8">
              <span className="px-4 py-1.5 rounded-full bg-brandBlue/10 border border-brandBlue/20 text-brandBlue text-xs font-black uppercase tracking-widest">
                Downloads
              </span>
              <h2 className="mt-4 text-2xl md:text-3xl font-black tracking-tight text-gray-950">
                Gift{" "}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-brandBlue to-brandPurple">
                  Resources
                </span>
              </h2>
              <p className="mt-1.5 text-sm md:text-base text-gray-500 font-medium">
                Direct download links for our exclusive resources.
              </p>
            </div>
          </FadeIn>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <FadeIn delay={100}>
              <div className="h-full rounded-[1.75rem] bg-white border border-gray-200/80 border-l-4 border-l-brandBlue p-6 shadow-[0_10px_30px_-18px_rgba(15,23,42,0.25)] text-left">
                <h3 className="text-xl font-black tracking-tight text-brandBlue mb-2">
                  Cybersecurity Roadmap 2026
                </h3>
                <button className="mt-4 px-4 py-2 rounded-xl bg-gray-100 text-brandBlue font-bold hover:bg-gray-200 transition-colors">
                  Download PDF
                </button>
              </div>
            </FadeIn>
          </div>
        </div>
      </section>
    </main>
  );
}

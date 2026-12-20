import type { Metadata } from "next";
import { prisma } from "@/lib/prisma";
import FadeIn from "@/app/components/FadeIn";
import GalleryGrid from "@/app/components/GalleryGrid";

export const metadata: Metadata = {
  title: "Gallery | AUST Cybersecurity & AI Club",
  description:
    "Photos from AUSTCAIC workshops, ceremonies, bootcamps, competitions and student sessions.",
  alternates: { canonical: "https://www.austcaic.com/gallery" },
};

export const dynamic = "force-dynamic";

const dateFormat = new Intl.DateTimeFormat("en-US", {
  month: "long",
  year: "numeric",
  timeZone: "UTC",
});

export default async function GalleryPage() {
  const moments = await prisma.galleryMoment.findMany({
    orderBy: [{ momentDate: "desc" }, { orderIndex: "asc" }],
  });

  const items = moments.map((m) => ({
    id: m.id,
    title: m.title,
    date: dateFormat.format(m.momentDate),
    description: m.description ?? undefined,
    image: m.imageUrl ?? undefined,
  }));

  return (
    <main className="relative z-20 px-6 pt-12 pb-20">
      <div className="mx-auto max-w-6xl">
        <FadeIn>
          <div className="mb-10 text-center">
            <span className="rounded-full border border-brandBlue/20 bg-brandBlue/10 px-4 py-1.5 text-xs font-black uppercase tracking-widest text-brandBlue">
              Moments
            </span>
            <h1 className="mt-4 text-4xl font-black tracking-tighter text-gray-900 md:text-5xl">
              Club{" "}
              <span className="bg-gradient-to-r from-brandBlue to-brandPurple bg-clip-text text-transparent">
                Gallery
              </span>
            </h1>
            <p className="mx-auto mt-4 max-w-xl text-base font-medium text-gray-500 sm:text-lg">
              Visual records of our workshops, ceremonies, team achievements, and
              student sessions.
            </p>
          </div>
        </FadeIn>
        <GalleryGrid items={items} />
      </div>
    </main>
  );
}

import type { Metadata } from "next";
import { prisma } from "@/lib/prisma";
import { groupByEvent, type GalleryPhotoInput } from "@/lib/gallery";
import { defaultGalleryMoments } from "@/app/data/homepage";
import EventGallery from "@/app/components/EventGallery";

export const metadata: Metadata = {
  title: "Gallery | AUST Cybersecurity & AI Club",
  alternates: {
    canonical: "https://www.austcaic.com/gallery",
  },
  description:
    "Photos from AUSTCAIC workshops, seminars, competitions and club sessions, arranged event by event.",
};

// The curated club photos the homepage carousel also shows. They live in the
// same storage bucket but have no row in the admin gallery.
const curatedPhotos: GalleryPhotoInput[] = defaultGalleryMoments.map((m) => ({
  id: m.id,
  title: m.title,
  description: m.description ?? null,
  momentDate: new Date(`1 ${m.date} UTC`),
  imageUrl: m.image ?? null,
}));

export default async function GalleryPage() {
  const moments = await prisma.galleryMoment.findMany({
    where: { imageUrl: { not: null } },
    orderBy: [{ momentDate: "desc" }, { orderIndex: "asc" }],
    select: {
      id: true,
      title: true,
      description: true,
      momentDate: true,
      imageUrl: true,
    },
  });

  const known = new Set(moments.map((m) => m.imageUrl));
  const events = groupByEvent(
    [...moments, ...curatedPhotos.filter((p) => !known.has(p.imageUrl))].sort(
      (a, b) => b.momentDate.getTime() - a.momentDate.getTime(),
    ),
  );

  return (
    <main className="relative overflow-hidden bg-gray-50/60">
      <section className="relative px-6 pt-16 pb-12 sm:pt-20 text-center">
        <div className="pointer-events-none absolute inset-0" aria-hidden="true">
          <div className="absolute inset-0 bg-[url('/patterns/cubes.png')] opacity-[0.06]" />
          <div className="absolute -top-32 left-1/2 h-[28rem] w-[56rem] -translate-x-1/2 rounded-full bg-gradient-to-r from-blue-400/20 via-brandPurple/15 to-fuchsia-400/20 blur-3xl" />
        </div>

        <div className="relative max-w-3xl mx-auto animate-fade-up">
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-black tracking-tighter text-gray-950 leading-[1.05]">
            Club{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-brandBlue to-brandPurple">
              Gallery
            </span>
          </h1>
          <p className="mt-6 text-base sm:text-lg md:text-xl text-gray-600 font-medium leading-relaxed">
            Moments from our workshops, competitions and club sessions.
          </p>
        </div>
      </section>

      <section className="relative px-6 pb-24">
        <EventGallery events={events} />
      </section>
    </main>
  );
}

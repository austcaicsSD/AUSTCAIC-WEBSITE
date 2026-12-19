import { Skeleton, SkeletonPageHero } from "@/app/components/Skeleton";

export default function Loading() {
  return (
    <main className="overflow-hidden bg-gray-50/60" aria-busy="true">
      <SkeletonPageHero />

      <div className="max-w-[75rem] mx-auto px-6 pb-24">
        <div className="mb-6 border-b border-gray-200 pb-4">
          <Skeleton className="h-4 w-28" />
          <Skeleton className="mt-2 h-8 w-72 max-w-full" />
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {Array.from({ length: 6 }).map((_, i) => (
            <Skeleton key={i} className="aspect-[4/3] w-full rounded-2xl" />
          ))}
        </div>
      </div>
    </main>
  );
}

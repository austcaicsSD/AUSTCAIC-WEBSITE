import { Skeleton, SkeletonPageHero } from "@/app/components/Skeleton";

export default function Loading() {
  return (
    <main className="overflow-hidden bg-gray-50/60" aria-busy="true">
      <SkeletonPageHero />

      <div className="border-y border-gray-200/70 bg-white/75 px-6 py-3">
        <div className="max-w-6xl mx-auto flex gap-2 overflow-hidden">
          {["w-32", "w-52", "w-28", "w-48"].map((width) => (
            <Skeleton key={width} className={`h-[38px] shrink-0 rounded-full ${width}`} />
          ))}
        </div>
      </div>

      <div className="max-w-[75rem] mx-auto px-6 pt-10 pb-20 space-y-8">
        {Array.from({ length: 3 }).map((_, i) => (
          <div
            key={i}
            className="flex flex-col lg:flex-row overflow-hidden rounded-[2rem] border border-gray-200/80 bg-white"
          >
            <div className="shrink-0 lg:w-64 xl:w-72 p-6 sm:p-8 border-b lg:border-b-0 lg:border-r border-gray-200/70">
              <Skeleton className="h-14 w-14 rounded-2xl" />
              <Skeleton className="mt-5 h-8 w-44" />
              <Skeleton className="mt-4 h-4 w-full" />
              <Skeleton className="mt-2 h-4 w-3/4" />
            </div>
            <div className="flex flex-1 gap-5 overflow-hidden p-6 sm:p-8">
              {Array.from({ length: 3 }).map((_, j) => (
                <Skeleton
                  key={j}
                  className="h-[332px] shrink-0 rounded-[1.75rem] w-[82%] sm:w-[calc((100%-1.25rem)/2)] xl:w-[calc((100%-2.5rem)/3)]"
                />
              ))}
            </div>
          </div>
        ))}
      </div>
    </main>
  );
}

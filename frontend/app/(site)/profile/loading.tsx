import ClientBackground from "./ClientBackground";
import { Skeleton } from "@/app/components/Skeleton";

export default function Loading() {
  return (
    <main className="relative min-h-[calc(100vh-5rem)] w-full bg-[#fafafa] text-gray-900 font-sans py-10 sm:py-14 px-4 sm:px-6 overflow-hidden">
      <ClientBackground />

      <div className="relative z-10 max-w-4xl mx-auto w-full">
        {/* Top Action Bar Skeleton */}
        <div className="flex items-center justify-between gap-3 mb-6">
          <Skeleton className="w-36 h-10 rounded-xl" />
          <Skeleton className="w-28 h-10 rounded-xl" />
        </div>

        {/* Main Profile Card Skeleton */}
        <div className="rounded-[2rem] bg-white/85 backdrop-blur-2xl border border-white/80 shadow-[0_20px_60px_rgba(15,23,42,0.06)] overflow-hidden">
          <Skeleton className="h-28 sm:h-32 w-full rounded-none" />

          <div className="px-6 sm:px-10 pb-8 sm:pb-10">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-5">
              <div className="flex flex-col sm:flex-row sm:items-end gap-4 sm:gap-5">
                <Skeleton className="-mt-12 sm:-mt-14 w-20 h-20 sm:w-24 sm:h-24 rounded-2xl ring-4 ring-white" />
                <div className="space-y-2.5 pt-1">
                  <Skeleton className="h-5 w-28 rounded-full" />
                  <Skeleton className="h-8 w-56 sm:w-72" />
                  <Skeleton className="h-4 w-64 sm:w-80" />
                </div>
              </div>
              <Skeleton className="h-14 w-40 rounded-2xl" />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-8">
              {[1, 2, 3, 4, 5, 6].map((i) => (
                <div
                  key={i}
                  className="flex items-start gap-4 p-4 sm:p-5 rounded-2xl bg-gray-50/80 border border-gray-200/60"
                >
                  <Skeleton className="w-10 h-10 rounded-xl shrink-0" />
                  <div className="flex-1 space-y-2">
                    <Skeleton className="h-3 w-24" />
                    <Skeleton className="h-5 w-3/4" />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Quick Access Skeleton */}
        <div className="mt-6 grid grid-cols-1 sm:grid-cols-3 gap-4">
          {[1, 2, 3].map((i) => (
            <div
              key={i}
              className="flex items-start gap-3.5 p-5 rounded-2xl bg-white/80 border border-white/80"
            >
              <Skeleton className="w-10 h-10 rounded-xl shrink-0" />
              <div className="flex-1 space-y-2">
                <Skeleton className="h-4 w-28" />
                <Skeleton className="h-3 w-full" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </main>
  );
}

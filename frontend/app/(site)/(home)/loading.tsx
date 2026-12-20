import { Skeleton } from "@/app/components/Skeleton";

// The (home) route group scopes this to "/". At the (site) root it would also
// wrap every page that has no loading.tsx of its own.
export default function Loading() {
  return (
    <main className="w-full overflow-hidden bg-[#fafafa]" aria-busy="true">
      <span className="sr-only" role="status">
        Loading
      </span>
      <div className="min-h-[85svh] flex flex-col items-center justify-center px-6 py-14 bg-white rounded-b-[3rem] border-b border-gray-100">
        <Skeleton className="h-9 w-72 max-w-full rounded-full" />
        <Skeleton className="mt-8 h-14 w-full max-w-2xl rounded-2xl" />
        <Skeleton className="mt-4 h-14 w-full max-w-sm rounded-2xl" />
        <Skeleton className="mt-8 h-6 w-full max-w-xl" />
        <Skeleton className="mt-3 h-6 w-full max-w-md" />
        <div className="mt-10 flex w-full flex-col sm:flex-row items-center justify-center gap-4">
          <Skeleton className="h-16 w-full sm:w-80 rounded-xl" />
          <Skeleton className="h-16 w-full sm:w-56 rounded-xl" />
        </div>
      </div>
    </main>
  );
}

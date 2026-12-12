import FadeIn from "./FadeIn";

const PROJECT_URL = "https://flare-sphere-real-time-hand-trackin.vercel.app";

export default function FeaturedProject() {
  return (
    <section className="relative z-10 px-6 py-20">
      <div className="mx-auto max-w-5xl">
        <FadeIn>
          <div className="mb-10 max-w-2xl">
            <h2 className="text-4xl font-black tracking-tighter text-gray-950 md:text-5xl">Built by our members</h2>
            <p className="mt-4 text-lg font-medium text-gray-500">Projects our students have shipped.</p>
          </div>
        </FadeIn>

        <FadeIn delay={150}>
          <a
            href={PROJECT_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="group block overflow-hidden rounded-[2rem] border border-gray-200 bg-white shadow-[0_12px_40px_rgba(0,0,0,0.04)] transition-all duration-300 hover:-translate-y-1 hover:border-brandPurple/30 hover:shadow-[0_24px_60px_rgba(29,78,216,0.12)] focus:outline-none focus-visible:ring-2 focus-visible:ring-brandPurple focus-visible:ring-offset-4"
          >
            <div className="flex flex-col md:flex-row">
              <div className="relative flex min-h-[240px] items-center justify-center overflow-hidden bg-gradient-to-br from-blue-50 via-white to-purple-50 md:w-5/12">
                <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808014_1px,transparent_1px),linear-gradient(to_bottom,#80808014_1px,transparent_1px)] bg-[size:28px_28px]" />
                {/* Hand-landmark skeleton, mirroring what the tracker renders */}
                <svg viewBox="2 8 52 52" fill="none" className="relative h-32 w-32" aria-hidden="true">
                  <g className="text-brandPurple" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M32 56 20 48M32 56 26 40M32 56 32 38M32 56 38 40M32 56 44 44" />
                    <path d="M26 40 32 38 38 40 44 44" />
                    <path d="M20 48 14 42 10 36 7 31" />
                    <path d="M26 40 25 30 24 23 23 17" />
                    <path d="M32 38 32 28 32 20 32 13" />
                    <path d="M38 40 39 30 40 24 41 18" />
                    <path d="M44 44 46 36 47 31 48 26" />
                  </g>
                  <g className="text-brandBlue" fill="currentColor">
                    {[
                      [32, 56, 3.4], [20, 48, 2.2], [14, 42, 2.2], [10, 36, 2.2], [7, 31, 2.8],
                      [26, 40, 2.2], [25, 30, 2.2], [24, 23, 2.2], [23, 17, 2.8],
                      [32, 38, 2.2], [32, 28, 2.2], [32, 20, 2.2], [32, 13, 2.8],
                      [38, 40, 2.2], [39, 30, 2.2], [40, 24, 2.2], [41, 18, 2.8],
                      [44, 44, 2.2], [46, 36, 2.2], [47, 31, 2.2], [48, 26, 2.8],
                    ].map(([cx, cy, r]) => (
                      <circle key={`${cx}-${cy}`} cx={cx} cy={cy} r={r} />
                    ))}
                  </g>
                </svg>
              </div>

              <div className="flex flex-col justify-center p-8 sm:p-10 md:w-7/12">
                <p className="inline-flex w-max items-center gap-2 rounded-full border border-emerald-200 bg-emerald-50 px-3 py-1 text-xs font-bold text-emerald-700">
                  <span className="h-2 w-2 rounded-full bg-emerald-500" />
                  Live project
                </p>
                <h3 className="mt-4 text-3xl font-black tracking-tight text-gray-950">Flare Sphere</h3>
                <p className="mt-3 max-w-md font-medium leading-relaxed text-gray-600">
                  Real-time hand tracking built with modern web technologies, pushing the boundaries of AI integration in
                  the browser.
                </p>
                <span className="mt-6 inline-flex w-max items-center gap-2 rounded-xl bg-gradient-to-r from-brandBlue to-brandPurple px-6 py-3 text-sm font-bold text-white shadow-[0_8px_30px_rgba(29,78,216,0.3)]">
                  Launch application
                  <svg className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M14 5l7 7m0 0l-7 7m7-7H3" />
                  </svg>
                  <span className="sr-only">(opens in a new tab)</span>
                </span>
              </div>
            </div>
          </a>
        </FadeIn>
      </div>
    </section>
  );
}

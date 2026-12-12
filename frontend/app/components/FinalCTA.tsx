import Image from "next/image";
import Link from "next/link";
import FadeIn from "./FadeIn";

export default function FinalCTA() {
  return (
    <section
      id="join-us"
      className="relative z-20 overflow-hidden bg-gradient-to-br from-brandBlue to-brandPurple px-6 py-20 text-white"
    >
      <div className="relative z-10 mx-auto flex max-w-3xl flex-col items-center text-center">
        <FadeIn>
          <div className="relative mb-6 h-24 w-24 overflow-hidden rounded-3xl bg-white p-2 shadow-2xl ring-4 ring-white/20">
            <Image src="/AUSTCAIC-logo.jpg" alt="AUSTCAIC logo" fill sizes="96px" className="object-contain" />
          </div>
        </FadeIn>

        <FadeIn delay={100}>
          <h2 className="text-4xl font-extrabold tracking-tight md:text-5xl">Ready to make an impact?</h2>
          <p className="mt-4 text-lg font-medium text-white/90">
            Join a community that builds, secures and innovates, every weekend.
          </p>
        </FadeIn>

        <FadeIn delay={200}>
          <Link
            href="/register"
            className="group mt-8 inline-flex items-center gap-3 rounded-full bg-white px-9 py-4 text-lg font-bold text-gray-900 ring-4 ring-white/30 transition-all duration-300 hover:scale-105 hover:ring-white/50 focus:outline-none focus-visible:ring-white"
          >
            Join as a general member
            <svg className="h-5 w-5 text-brandPurple transition-transform group-hover:translate-x-1" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M14 5l7 7m0 0l-7 7m7-7H3" />
            </svg>
          </Link>
        </FadeIn>
      </div>
    </section>
  );
}

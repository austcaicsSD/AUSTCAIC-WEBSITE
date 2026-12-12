import Link from "next/link";
import FadeIn from "./FadeIn";
import NetworkCanvas from "./NetworkCanvas";
import HeroTerminal from "./HeroTerminal";
import DecryptText from "./DecryptText";
import { PaletteHint } from "./CommandPalette";

export default function Hero({ memberCount }: { memberCount: number }) {
  return (
    <section className="relative z-20 flex min-h-[80vh] items-center overflow-hidden rounded-b-[3rem] border-b border-gray-100 bg-white shadow-[0_10px_40px_rgba(0,0,0,0.03)]">
      {/* Interactive network: move the cursor across it */}
      <div className="absolute inset-0 [mask-image:radial-gradient(ellipse_90%_80%_at_50%_45%,#000_55%,transparent_100%)]">
        <NetworkCanvas />
      </div>
      <div className="pointer-events-none absolute -left-24 top-1/4 h-96 w-96 rounded-full bg-brandBlue/15 blur-[110px]" />
      <div className="pointer-events-none absolute -right-24 bottom-1/4 h-96 w-96 rounded-full bg-brandPurple/15 blur-[110px]" />

      <div className="relative z-10 mx-auto grid w-full max-w-7xl items-center gap-12 px-6 pt-6 pb-8 lg:grid-cols-[1.05fr_1fr] lg:gap-16">
        <div>
          <FadeIn delay={100}>
            <p className="inline-flex items-center gap-2.5 rounded-full border border-brandPurple/20 bg-white/70 px-4 py-2 text-sm font-bold text-gray-700 backdrop-blur-md">
              <span className="relative flex h-2.5 w-2.5">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-500 opacity-75" />
                <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-emerald-500" />
              </span>
              Student-run at AUST, Dhaka
            </p>
          </FadeIn>

          <FadeIn delay={250}>
            <h1 className="mt-6 text-4xl font-black leading-[1.05] tracking-tighter text-gray-950 sm:text-5xl lg:text-6xl">
              <DecryptText text="Learn to break systems, defend them, and teach machines to think." />
            </h1>
          </FadeIn>

          <FadeIn delay={400}>
            <p className="mt-6 max-w-xl text-lg font-medium leading-relaxed text-gray-600">
              AUSTCAIC runs hands-on classes every weekend, plus CTFs, hackathons and research mentoring for students who
              want real skills in cybersecurity and AI.
            </p>
          </FadeIn>

          <FadeIn delay={550}>
            <div className="mt-9 flex flex-col gap-4 sm:flex-row">
              <Link
                href="/register"
                className="inline-flex items-center justify-center rounded-xl bg-gradient-to-r from-brandBlue to-brandPurple px-8 py-4 text-base font-bold text-white shadow-[0_8px_30px_rgba(29,78,216,0.3)] transition-all duration-300 hover:-translate-y-1 hover:shadow-brandBlue/50 focus:outline-none focus-visible:ring-2 focus-visible:ring-brandPurple focus-visible:ring-offset-2"
              >
                Become a member
              </Link>
              <a
                href="#mini-ctf"
                className="inline-flex items-center justify-center rounded-xl border-2 border-gray-200 bg-white/80 px-8 py-4 text-base font-bold text-gray-900 backdrop-blur-md transition-all duration-300 hover:-translate-y-1 hover:border-brandPurple hover:text-brandPurple focus:outline-none focus-visible:ring-2 focus-visible:ring-brandPurple focus-visible:ring-offset-2"
              >
                Try a 30-second challenge
              </a>
            </div>
          </FadeIn>

          <FadeIn delay={700}>
            <div className="mt-8">
              <PaletteHint />
            </div>
            <dl className="mt-8 flex flex-wrap gap-x-10 gap-y-4 text-sm">
              <div>
                <dt className="font-medium text-gray-500">General members</dt>
                <dd className="text-2xl font-black tracking-tight text-gray-950">{memberCount}+</dd>
              </div>
              <div>
                <dt className="font-medium text-gray-500">Classes</dt>
                <dd className="text-2xl font-black tracking-tight text-gray-950">Fri &amp; Sat</dd>
              </div>
              <div>
                <dt className="font-medium text-gray-500">Tracks</dt>
                <dd className="text-2xl font-black tracking-tight text-gray-950">Cyber, AI, Research</dd>
              </div>
            </dl>
          </FadeIn>
        </div>

        <FadeIn delay={500} direction="left">
          <HeroTerminal />
        </FadeIn>
      </div>
    </section>
  );
}

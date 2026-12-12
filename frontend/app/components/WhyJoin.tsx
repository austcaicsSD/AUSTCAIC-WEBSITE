import FadeIn from "./FadeIn";

const card =
  "rounded-[2rem] border border-gray-200 bg-white p-8 shadow-[0_12px_40px_rgba(0,0,0,0.03)] transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_20px_50px_rgba(109,40,217,0.08)]";

export default function WhyJoin() {
  return (
    <section className="relative z-20 bg-gray-50/60 px-6 pt-6 pb-8">
      <div className="mx-auto max-w-6xl">
        <FadeIn>
          <div className="mb-6 max-w-2xl">
            <h2 className="text-4xl font-black tracking-tighter text-gray-950 md:text-5xl">
              What you get from the club
            </h2>
            <p className="mt-4 text-lg font-medium text-gray-500">
              Less lecture, more doing. Here is how a semester with AUSTCAIC actually looks.
            </p>
          </div>
        </FadeIn>

        <div className="grid gap-5 lg:grid-cols-3">
          <FadeIn className="lg:col-span-2">
            <div className={`${card} h-full`}>
              <h3 className="text-2xl font-black tracking-tight text-gray-950">Labs and challenges, not just slides</h3>
              <p className="mt-3 max-w-lg font-medium leading-relaxed text-gray-600">
                Classes are built around practice: CTF platforms, enumeration labs, and notebooks you run yourself. You
                finish a class having done the thing, not just heard about it.
              </p>
              <pre className="mt-6 overflow-x-auto rounded-xl bg-slate-950 p-4 font-mono text-xs leading-relaxed text-slate-300 sm:text-sm">
                <span className="text-slate-500"># a typical Friday</span>
                {"\n"}
                <span className="text-purple-400">$</span> nmap -sV target.lab{"\n"}
                <span className="text-purple-400">$</span> searchsploit apache 2.4{"\n"}
                <span className="text-emerald-400">[ok]</span> flag captured
              </pre>
            </div>
          </FadeIn>

          <FadeIn delay={100}>
            <div className={`${card} h-full`}>
              <h3 className="text-2xl font-black tracking-tight text-gray-950">A schedule that fits your semester</h3>
              <p className="mt-3 font-medium leading-relaxed text-gray-600">
                Cyber and research classes run on Fridays. AI and ML runs on Saturdays. Weekends only, so lectures stay
                clear.
              </p>
            </div>
          </FadeIn>

          <FadeIn delay={150}>
            <div className={`${card} h-full`}>
              <h3 className="text-2xl font-black tracking-tight text-gray-950">Finish with prizes and a certificate</h3>
              <p className="mt-3 font-medium leading-relaxed text-gray-600">
                Every track ends with a finale: top performers are recognised, certificates are handed out, and there is
                a career guideline session.
              </p>
            </div>
          </FadeIn>

          <FadeIn delay={200}>
            <div className={`${card} h-full`}>
              <h3 className="text-2xl font-black tracking-tight text-gray-950">Compete as a team</h3>
              <p className="mt-3 font-medium leading-relaxed text-gray-600">
                We train for CTFs and hackathons together. Team Red_Shell placed runner-up at the university CSE Carnival
                in September 2026.
              </p>
            </div>
          </FadeIn>

          <FadeIn delay={250}>
            <div className={`${card} h-full`}>
              <h3 className="text-2xl font-black tracking-tight text-gray-950">Research mentoring</h3>
              <p className="mt-3 font-medium leading-relaxed text-gray-600">
                Learn literature review, research gaps and methodology, with guidance on publishing your first paper.
              </p>
            </div>
          </FadeIn>
        </div>
      </div>
    </section>
  );
}

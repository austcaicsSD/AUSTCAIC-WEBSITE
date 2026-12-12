import FadeIn from "./FadeIn";

const FAQS = [
  {
    q: "Do I need prior experience?",
    a: "For cybersecurity, no prior hacking experience is needed, only interest and a willingness to practise. For AI and ML, a basic understanding of Python is expected. Research needs patience for reading and a basic knowledge of your chosen area.",
  },
  {
    q: "When do classes happen?",
    a: "Weekends. Cybersecurity and research classes run on Fridays, and AI and ML classes run on Saturdays.",
  },
  {
    q: "How do I join?",
    a: "Use the registration form linked from the Join page. The syllabus page also has a registration link for each track.",
  },
  {
    q: "What do members get?",
    a: "Hands-on labs and challenges, CTF and hackathon training, research mentoring, and a finale with prizes, certificates and career guidance at the end of each track.",
  },
  {
    q: "Where can I find the full syllabus?",
    a: "On the Culture page, which lists every class, topic, learning outcome and tool for all three tracks.",
  },
];

// Mirrors the visible answers so search engines can show them as rich results.
const jsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: FAQS.map((f) => ({
    "@type": "Question",
    name: f.q,
    acceptedAnswer: { "@type": "Answer", text: f.a },
  })),
};

export default function FAQ() {
  return (
    <section className="relative z-20 border-b border-gray-100 bg-white px-6 pt-6 pb-8">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      <div className="mx-auto max-w-3xl">
        <FadeIn>
          <h2 className="text-4xl font-black tracking-tighter text-gray-950 md:text-5xl">Questions, answered</h2>
          <p className="mt-4 text-lg font-medium text-gray-500">The things new members ask us most.</p>
        </FadeIn>

        <FadeIn delay={100}>
          <div className="mt-8 divide-y divide-gray-200 rounded-[2rem] border border-gray-200 bg-white">
            {FAQS.map((f) => (
              <details key={f.q} className="group px-6 py-5 sm:px-8">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 rounded-lg text-left text-base font-bold text-gray-950 focus:outline-none focus-visible:ring-2 focus-visible:ring-brandPurple sm:text-lg [&::-webkit-details-marker]:hidden">
                  {f.q}
                  <svg
                    className="h-5 w-5 shrink-0 text-gray-400 transition-transform duration-300 group-open:rotate-180"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                    aria-hidden="true"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M19 9l-7 7-7-7" />
                  </svg>
                </summary>
                <p className="mt-3 pr-8 font-medium leading-relaxed text-gray-600">{f.a}</p>
              </details>
            ))}
          </div>
        </FadeIn>
      </div>
    </section>
  );
}

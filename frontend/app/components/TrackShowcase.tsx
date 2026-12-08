"use client";

import { useState } from "react";
import Link from "next/link";
import FadeIn from "./FadeIn";

const TRACKS = [
  {
    id: "cyber",
    name: "Cyber & CTF",
    pitch: "Train like attackers. Defend like professionals.",
    day: "Every Friday",
    classes: 9,
    modules: [
      "OSINT",
      "Recon and enumeration",
      "Cryptography",
      "Vulnerability assessment",
      "Steganography and forensics",
      "Web exploitation",
      "System hacking",
    ],
    tools: ["Kali Linux", "Nmap", "Burp Suite", "Wireshark", "Metasploit"],
    active: "border-blue-500 bg-blue-50",
    dot: "bg-blue-600",
    chip: "border-blue-200 bg-blue-50 text-blue-800",
  },
  {
    id: "aiml",
    name: "AI & ML Starter",
    pitch: "From Python basics to deep neural networks.",
    day: "Every Saturday",
    classes: 7,
    modules: [
      "Python for machine learning",
      "EDA and preprocessing",
      "Machine learning fundamentals",
      "Advanced machine learning",
      "Intro to deep learning",
      "Deep learning fundamentals",
    ],
    tools: ["Pandas", "Scikit-Learn", "XGBoost", "PyTorch", "Jupyter"],
    active: "border-purple-500 bg-purple-50",
    dot: "bg-purple-600",
    chip: "border-purple-200 bg-purple-50 text-purple-800",
  },
  {
    id: "research",
    name: "Academic Research",
    pitch: "Read, find the gap, and prepare to publish.",
    day: "Every Friday",
    classes: 5,
    modules: [
      "Foundations of research",
      "Literature review and tools",
      "Data extraction and research gaps",
      "Methodology and workflow",
    ],
    tools: ["Google Scholar", "Zotero", "Mendeley", "Kaggle"],
    active: "border-indigo-500 bg-indigo-50",
    dot: "bg-indigo-600",
    chip: "border-indigo-200 bg-indigo-50 text-indigo-800",
  },
] as const;

export default function TrackShowcase() {
  const [activeId, setActiveId] = useState<(typeof TRACKS)[number]["id"]>("cyber");
  const track = TRACKS.find((t) => t.id === activeId) ?? TRACKS[0];

  return (
    <section className="relative z-20 bg-white px-6 py-28">
      <div className="mx-auto max-w-6xl">
        <FadeIn>
          <div className="mb-14 max-w-2xl">
            <h2 className="text-4xl font-black tracking-tighter text-gray-950 md:text-5xl">
              Three tracks, one weekend routine
            </h2>
            <p className="mt-4 text-lg font-medium text-gray-500">
              Pick the track that fits you. Each one ends with a finale where top performers get prizes and certificates.
            </p>
          </div>
        </FadeIn>

        <div className="grid gap-8 lg:grid-cols-[320px_1fr]">
          <div role="tablist" aria-label="Learning tracks" className="flex gap-3 overflow-x-auto pb-2 lg:flex-col lg:overflow-visible">
            {TRACKS.map((t) => {
              const selected = t.id === activeId;
              return (
                <button
                  key={t.id}
                  role="tab"
                  type="button"
                  id={`tab-${t.id}`}
                  aria-selected={selected}
                  aria-controls={`panel-${t.id}`}
                  onClick={() => setActiveId(t.id)}
                  className={`min-w-[240px] rounded-2xl border-2 p-5 text-left transition-all duration-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-brandPurple focus-visible:ring-offset-2 lg:min-w-0 ${
                    selected ? t.active : "border-gray-200 bg-white hover:border-gray-300"
                  }`}
                >
                  <span className="flex items-center gap-2.5 text-lg font-black tracking-tight text-gray-950">
                    <span className={`h-2.5 w-2.5 rounded-full ${selected ? t.dot : "bg-gray-300"}`} />
                    {t.name}
                  </span>
                  <span className="mt-1.5 block text-sm font-medium text-gray-600">{t.pitch}</span>
                </button>
              );
            })}
          </div>

          <div
            role="tabpanel"
            id={`panel-${track.id}`}
            aria-labelledby={`tab-${track.id}`}
            key={track.id}
            className="animate-fade-in rounded-[2rem] border border-gray-200 bg-gray-50/60 p-8 sm:p-10"
          >
            <div className="flex flex-wrap items-baseline justify-between gap-3">
              <h3 className="text-2xl font-black tracking-tight text-gray-950">{track.name}</h3>
              <p className="text-sm font-bold text-gray-600">
                {track.day}, {track.classes} classes
              </p>
            </div>

            <h4 className="mb-4 mt-8 text-sm font-bold text-gray-500">What you will cover</h4>
            <ul className="grid gap-3 sm:grid-cols-2">
              {track.modules.map((m) => (
                <li key={m} className="flex items-start gap-3 rounded-xl border border-gray-200 bg-white px-4 py-3 text-sm font-semibold text-gray-800">
                  <span className={`mt-1.5 h-2 w-2 shrink-0 rounded-full ${track.dot}`} />
                  {m}
                </li>
              ))}
            </ul>

            <h4 className="mb-3 mt-8 text-sm font-bold text-gray-500">Tools you will use</h4>
            <ul className="flex flex-wrap gap-2">
              {track.tools.map((tool) => (
                <li key={tool} className={`rounded-lg border px-3 py-1.5 font-mono text-xs font-bold ${track.chip}`}>
                  {tool}
                </li>
              ))}
            </ul>

            <Link
              href="/culture/syllabus"
              className="mt-10 inline-flex items-center rounded-xl bg-gray-950 px-6 py-3 text-sm font-bold text-white transition-colors hover:bg-gray-800 focus:outline-none focus-visible:ring-2 focus-visible:ring-brandPurple focus-visible:ring-offset-2"
            >
              See the full syllabus
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}

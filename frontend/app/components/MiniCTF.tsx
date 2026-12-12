"use client";

import { useState } from "react";
import Link from "next/link";
import FadeIn from "./FadeIn";

const PLAIN = "AUSTCAIC{hands_on_weekends}";
const KEY = 11;

const shift = (text: string, n: number) =>
  text.replace(/[a-z]/gi, (c) => {
    const base = c <= "Z" ? 65 : 97;
    return String.fromCharCode((((c.charCodeAt(0) - base + n) % 26) + 26) % 26 + base);
  });

const CIPHER = shift(PLAIN, KEY);

export default function MiniCTF() {
  const [s, setS] = useState(0);
  const [hint, setHint] = useState(false);
  const decoded = shift(CIPHER, -s);
  const solved = decoded === PLAIN;

  return (
    <section id="mini-ctf" className="relative z-20 scroll-mt-24 border-y border-gray-100 bg-gray-50/60 px-6 pt-6 pb-8">
      <div className="mx-auto grid max-w-6xl items-center gap-12 lg:grid-cols-[1fr_1.1fr]">
        <FadeIn>
          <div>
            <h2 className="text-4xl font-black tracking-tighter text-gray-950 md:text-5xl">
              Your first flag is one slider away
            </h2>
            <p className="mt-5 max-w-md text-lg font-medium leading-relaxed text-gray-600">
              This message is hidden with a Caesar cipher, one of the first things we cover in our cryptography class.
              Move the slider until the text turns into a flag.
            </p>
            <p className="mt-4 max-w-md text-sm font-medium text-gray-500">
              Real CTFs work the same way: spot the pattern, test an idea, capture the flag.
            </p>
          </div>
        </FadeIn>

        <FadeIn delay={150}>
          <div className="overflow-hidden rounded-2xl border border-slate-700/60 bg-slate-950 shadow-[0_30px_80px_-25px_rgba(109,40,217,0.5)]">
            <div className="border-b border-slate-800 bg-slate-900 px-5 py-3 font-mono text-xs text-slate-400">
              challenge: caesar-101
            </div>

            <div className="space-y-5 p-6 font-mono">
              <div>
                <p className="text-xs text-slate-500">ciphertext</p>
                <p className="mt-1 break-all text-base text-slate-300 sm:text-lg">{CIPHER}</p>
              </div>

              <div>
                <label htmlFor="shift" className="flex justify-between text-xs text-slate-500">
                  <span>shift</span>
                  <span className="font-bold text-slate-200">{s}</span>
                </label>
                <input
                  id="shift"
                  type="range"
                  min={0}
                  max={25}
                  value={s}
                  onChange={(e) => setS(Number(e.target.value))}
                  className="mt-2 h-2 w-full cursor-pointer accent-purple-500"
                />
              </div>

              <div aria-live="polite">
                <p className="text-xs text-slate-500">decoded</p>
                <p
                  className={`mt-1 break-all text-base font-bold transition-colors duration-300 sm:text-lg ${
                    solved ? "text-emerald-400" : "text-slate-100"
                  }`}
                >
                  {decoded}
                </p>
              </div>

              {solved ? (
                <div className="rounded-xl border border-emerald-500/30 bg-emerald-500/10 p-4 font-sans">
                  <p className="font-bold text-emerald-300">Flag captured. Nice work.</p>
                  <p className="mt-1 text-sm text-slate-300">
                    Every Friday we go from this to real web exploitation and forensics.
                  </p>
                  <Link
                    href="/register"
                    className="mt-3 inline-flex rounded-lg bg-white px-4 py-2 text-sm font-bold text-gray-950 transition-colors hover:bg-gray-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-brandPurple"
                  >
                    Join the club
                  </Link>
                </div>
              ) : (
                <div className="font-sans">
                  <button
                    type="button"
                    onClick={() => setHint((v) => !v)}
                    className="text-sm font-bold text-slate-400 underline-offset-4 hover:text-white hover:underline focus:outline-none focus-visible:ring-2 focus-visible:ring-brandPurple"
                  >
                    {hint ? "Hide hint" : "Need a hint?"}
                  </button>
                  {hint && (
                    <p className="mt-2 text-sm text-slate-300">
                      Flags in this club start with our name. Look for the first 8 letters to spell AUSTCAIC.
                    </p>
                  )}
                </div>
              )}
            </div>
          </div>
        </FadeIn>
      </div>
    </section>
  );
}

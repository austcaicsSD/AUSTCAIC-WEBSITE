"use client";

import { useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";

type Step = { cmd: string; out: string[] };
type Entry = { cmd: string; out: string[] };
type State = { step: number; chars: number; showOut: boolean };

const STEPS: Step[] = [
  { cmd: "whoami", out: ["austcaic: AUST Cybersecurity & AI Club, Dhaka"] },
  { cmd: "ls tracks/", out: ["cyber-ctf/   ai-ml/   research/"] },
  {
    cmd: "nmap -sV austcaic.com",
    out: ["22/tcp   weekly   Friday classes (cyber, research)", "80/tcp   weekly   Saturday classes (AI & ML)"],
  },
  { cmd: "./join.sh", out: ["[ok] Access granted. Your turn: type help"] },
];

const HELP = [
  "commands:",
  "  tracks     the three tracks",
  "  schedule   when classes run",
  "  ctf        jump to the mini challenge",
  "  syllabus   open the full syllabus",
  "  join       become a member",
  "  clear      wipe the screen",
];

/** Returns output lines, or null to clear the screen. */
function run(raw: string, go: (href: string) => void): string[] | null {
  const input = raw.trim().toLowerCase();
  if (!input) return [];
  if (input.startsWith("sudo")) return ["guest is not in the sudoers file. This incident will be reported."];

  switch (input) {
    case "help":
      return HELP;
    case "whoami":
      return ["guest (promote yourself: type join)"];
    case "ls":
    case "ls tracks/":
      return ["cyber-ctf/   ai-ml/   research/   flag.txt"];
    case "tracks":
      return [
        "cyber-ctf   Fridays    OSINT, crypto, web exploitation",
        "ai-ml       Saturdays  Python to deep learning",
        "research    Fridays    papers, gaps, publishing",
      ];
    case "schedule":
      return ["Fri: Cyber & CTF, Academic Research", "Sat: AI & ML Starter"];
    case "cat flag.txt":
      return ["Permission denied. Earn it: type ctf"];
    case "ctf":
      go("/#mini-ctf");
      return ["[ok] opening the challenge..."];
    case "syllabus":
      go("/culture/syllabus");
      return ["[ok] opening the syllabus..."];
    case "join":
      go("/register");
      return ["[ok] opening registration..."];
    case "clear":
      return null;
    default:
      return [`command not found: ${input.slice(0, 40)}. Type help.`];
  }
}

function Line({ text }: { text: string }) {
  return <p className={`whitespace-pre-wrap ${text.startsWith("[ok]") ? "text-emerald-400" : "text-slate-300"}`}>{text}</p>;
}

const Prompt = () => <span className="text-purple-400">$</span>;

export default function HeroTerminal() {
  const router = useRouter();
  const [s, setS] = useState<State>({ step: 0, chars: 0, showOut: false });
  const [history, setHistory] = useState<Entry[]>([]);
  const [value, setValue] = useState("");
  const scrollRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const finished = s.step >= STEPS.length;

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      const t = setTimeout(() => setS({ step: STEPS.length, chars: 0, showOut: false }), 0);
      return () => clearTimeout(t);
    }
    if (s.step >= STEPS.length) return;

    const cmd = STEPS[s.step].cmd;
    let t: ReturnType<typeof setTimeout>;
    if (s.chars < cmd.length) {
      t = setTimeout(() => setS((p) => ({ ...p, chars: p.chars + 1 })), s.step === 0 && s.chars === 0 ? 700 : 50);
    } else if (!s.showOut) {
      t = setTimeout(() => setS((p) => ({ ...p, showOut: true })), 300);
    } else {
      t = setTimeout(() => setS((p) => ({ step: p.step + 1, chars: 0, showOut: false })), 600);
    }
    return () => clearTimeout(t);
  }, [s]);

  useEffect(() => {
    const el = scrollRef.current;
    if (el) el.scrollTop = el.scrollHeight;
  }, [history, s]);

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    const out = run(value, (href) => router.push(href));
    if (out === null) setHistory([]);
    else setHistory((h) => [...h, { cmd: value.trim().slice(0, 60), out }].slice(-30));
    setValue("");
  };

  const replay = () => {
    setHistory([]);
    setValue("");
    setS({ step: 0, chars: 0, showOut: false });
  };

  return (
    <div className="w-full overflow-hidden rounded-2xl border border-slate-700/60 bg-slate-950 shadow-[0_30px_80px_-20px_rgba(30,58,138,0.55)]">
      <div className="flex items-center gap-2 border-b border-slate-800 bg-slate-900 px-4 py-3">
        <span className="h-3 w-3 rounded-full bg-red-400/80" />
        <span className="h-3 w-3 rounded-full bg-amber-400/80" />
        <span className="h-3 w-3 rounded-full bg-emerald-400/80" />
        <span className="ml-3 font-mono text-xs text-slate-400">guest@austcaic: ~</span>
        {finished && (
          <button
            type="button"
            onClick={replay}
            className="ml-auto rounded-md px-2 py-1 font-mono text-xs text-slate-400 transition-colors hover:bg-slate-800 hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-brandPurple"
          >
            replay
          </button>
        )}
      </div>

      {/* Clicking anywhere in the terminal focuses the prompt, like a real one. */}
      <div
        ref={scrollRef}
        onClick={() => inputRef.current?.focus()}
        className="h-[320px] cursor-text space-y-3 overflow-y-auto p-5 font-mono text-[13px] leading-relaxed sm:text-sm"
      >
        <div className="space-y-3" aria-hidden="true">
          {STEPS.map((step, i) => {
            if (i > s.step) return null;
            const active = i === s.step;
            const cmd = active ? step.cmd.slice(0, s.chars) : step.cmd;
            const showOut = !active || s.showOut;
            return (
              <div key={step.cmd}>
                <p className="text-slate-100">
                  <Prompt /> {cmd}
                  {active && <span className="ml-0.5 inline-block h-4 w-2 translate-y-0.5 animate-pulse bg-slate-200" />}
                </p>
                {showOut && step.out.map((line) => <Line key={line} text={line} />)}
              </div>
            );
          })}
        </div>

        {history.map((h, i) => (
          <div key={i}>
            <p className="text-slate-100">
              <Prompt /> {h.cmd}
            </p>
            {h.out.map((line, j) => (
              <Line key={j} text={line} />
            ))}
          </div>
        ))}

        {finished && (
          <form onSubmit={submit} className="flex items-center gap-2 text-slate-100">
            <Prompt />
            <input
              ref={inputRef}
              value={value}
              onChange={(e) => setValue(e.target.value)}
              maxLength={60}
              autoComplete="off"
              autoCapitalize="off"
              spellCheck={false}
              aria-label="Terminal command. Type help for options."
              placeholder='type "help"'
              className="min-w-0 flex-1 bg-transparent text-slate-100 caret-purple-400 outline-none placeholder:text-slate-600"
            />
          </form>
        )}
      </div>

      <p className="sr-only">
        AUSTCAIC is the AUST Cybersecurity and AI Club in Dhaka, with three tracks: cybersecurity and CTF, AI and machine
        learning, and research. Classes run every Friday and Saturday. This terminal accepts commands such as help,
        tracks, schedule and join.
      </p>
    </div>
  );
}
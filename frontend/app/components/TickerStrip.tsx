const ITEMS = [
  "Capture The Flag",
  "Ethical Hacking",
  "OSINT",
  "Cryptography",
  "Web Exploitation",
  "Digital Forensics",
  "Machine Learning",
  "Deep Learning",
  "Research Papers",
  "Hackathons",
];

function Row({ hidden = false }: { hidden?: boolean }) {
  return (
    <ul className="flex shrink-0 items-center gap-10 pr-10" aria-hidden={hidden || undefined}>
      {ITEMS.map((item) => (
        <li key={item} className="flex items-center gap-10 whitespace-nowrap text-sm font-bold text-slate-200">
          {item}
          <span className="h-1.5 w-1.5 rotate-45 bg-brandPurple brightness-150" />
        </li>
      ))}
    </ul>
  );
}

export default function TickerStrip() {
  return (
    <div className="relative z-10 -mt-8 overflow-hidden bg-gray-950 pb-4 pt-12" aria-label="What we cover">
      <div className="flex w-max animate-marquee">
        <Row />
        <Row hidden />
      </div>
    </div>
  );
}

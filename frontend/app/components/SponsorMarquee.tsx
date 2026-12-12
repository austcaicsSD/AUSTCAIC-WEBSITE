import Image from "next/image";
import type { SponsorData } from "../data/homepage";

function Logo({ sponsor, decorative }: { sponsor: SponsorData; decorative: boolean }) {
  const content = sponsor.imageUrl ? (
    <Image
      src={sponsor.imageUrl}
      alt={decorative ? "" : sponsor.name}
      width={160}
      height={48}
      className="h-10 w-auto max-w-[9rem] object-contain opacity-70 grayscale transition-all duration-300 group-hover:opacity-100 group-hover:grayscale-0"
    />
  ) : (
    <span className="whitespace-nowrap text-sm font-black text-gray-500 transition-colors group-hover:text-brandPurple">
      {sponsor.name}
    </span>
  );

  const shared = "group flex h-14 shrink-0 items-center px-2";

  return sponsor.websiteUrl ? (
    <a
      href={sponsor.websiteUrl}
      target="_blank"
      rel="noopener noreferrer"
      tabIndex={decorative ? -1 : undefined}
      aria-label={decorative ? undefined : `${sponsor.name} (opens in a new tab)`}
      className={`${shared} rounded-lg focus:outline-none focus-visible:ring-2 focus-visible:ring-brandPurple`}
    >
      {content}
    </a>
  ) : (
    <div className={shared}>{content}</div>
  );
}

function Row({ items, decorative }: { items: SponsorData[]; decorative: boolean }) {
  return (
    <ul className="flex shrink-0 items-center gap-12 pr-12" aria-hidden={decorative || undefined}>
      {items.map((s, i) => (
        <li key={`${s.id}-${i}`}>
          <Logo sponsor={s} decorative={decorative} />
        </li>
      ))}
    </ul>
  );
}

export default function SponsorMarquee({ sponsors }: { sponsors: SponsorData[] }) {
  if (sponsors.length === 0) return null;

  // Repeat short lists so one row always spans a wide screen and the loop has no gap.
  const repeats = Math.max(1, Math.ceil(8 / sponsors.length));
  const items = Array.from({ length: repeats }, () => sponsors).flat();

  return (
    <section aria-label="Our sponsors and partners" className="relative z-10 bg-white pb-2 pt-2">
      <p className="mb-2 px-6 text-center text-sm font-bold text-gray-500">Supported by our sponsors and partners</p>
      <div className="overflow-hidden [mask-image:linear-gradient(to_right,transparent,#000_8%,#000_92%,transparent)]">
        {/* Pauses while hovered so a logo can be read and clicked */}
        <div className="flex w-max animate-marquee hover:[animation-play-state:paused]">
          <Row items={items} decorative={false} />
          <Row items={items} decorative />
        </div>
      </div>
    </section>
  );
}

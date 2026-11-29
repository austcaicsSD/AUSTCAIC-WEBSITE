type FloatingIconKind = "shield" | "cube";

export type FloatingSectionVariant =
  | "stats"
  | "upcoming-events"
  | "recent-activities"
  | "journey"
  | "vision-mission"
  | "beyond-tech"
  | "featured-projects"
  | "gallery"
  | "sponsors";

interface FloatingIconSpec {
  kind: FloatingIconKind;
  wrapperClass: string;
  svgClass: string;
  delay?: string;
}

const SECTION_VARIANTS: Record<FloatingSectionVariant, FloatingIconSpec[]> = {
  stats: [
    {
      kind: "cube",
      wrapperClass:
        "top-3 left-3 sm:left-[4%] opacity-[0.12] animate-[bounce_7s_infinite]",
      svgClass: "w-14 h-14 sm:w-20 sm:h-20 text-brandPurple",
    },
    {
      kind: "shield",
      wrapperClass:
        "bottom-3 right-3 sm:right-[4%] opacity-[0.12] animate-[bounce_8s_infinite]",
      svgClass: "w-12 h-12 sm:w-20 sm:h-20 text-brandBlue",
      delay: "1.5s",
    },
  ],
  "upcoming-events": [
    {
      kind: "shield",
      wrapperClass:
        "top-8 right-4 sm:right-[6%] opacity-[0.14] animate-[bounce_7s_infinite]",
      svgClass: "w-16 h-16 sm:w-24 sm:h-24 text-brandBlue",
      delay: "0.5s",
    },
    {
      kind: "cube",
      wrapperClass:
        "bottom-8 left-4 sm:left-[5%] opacity-[0.14] animate-[bounce_8s_infinite]",
      svgClass: "w-16 h-16 sm:w-28 sm:h-28 text-brandPurple",
      delay: "1.8s",
    },
  ],
  "recent-activities": [
    {
      kind: "cube",
      wrapperClass:
        "top-6 left-4 sm:left-[5%] opacity-[0.13] animate-[bounce_8s_infinite]",
      svgClass: "w-14 h-14 sm:w-20 sm:h-20 text-brandPurple",
      delay: "0.4s",
    },
    {
      kind: "shield",
      wrapperClass:
        "bottom-8 right-4 sm:right-[6%] opacity-[0.14] animate-[bounce_6s_infinite]",
      svgClass: "w-16 h-16 sm:w-24 sm:h-24 text-brandBlue",
      delay: "1.4s",
    },
  ],
  journey: [
    {
      kind: "shield",
      wrapperClass:
        "top-10 left-4 sm:left-[6%] opacity-[0.15] animate-[bounce_6s_infinite]",
      svgClass: "w-16 h-16 sm:w-24 sm:h-24 text-brandBlue",
      delay: "0.8s",
    },
    {
      kind: "cube",
      wrapperClass:
        "top-1/2 right-4 sm:right-[5%] hidden md:block opacity-[0.15] animate-[bounce_8s_infinite]",
      svgClass: "w-24 h-24 lg:w-28 lg:h-28 text-brandPurple",
      delay: "1.5s",
    },
    {
      kind: "shield",
      wrapperClass:
        "bottom-10 left-6 sm:left-[8%] opacity-[0.13] animate-[bounce_7s_infinite]",
      svgClass: "w-14 h-14 sm:w-20 sm:h-20 text-brandBlue",
      delay: "2.2s",
    },
  ],
  "vision-mission": [
    {
      kind: "cube",
      wrapperClass:
        "top-10 left-4 sm:left-[6%] opacity-[0.15] animate-[bounce_7s_infinite]",
      svgClass: "w-16 h-16 sm:w-28 sm:h-28 text-brandPurple",
      delay: "0.4s",
    },
    {
      kind: "shield",
      wrapperClass:
        "bottom-10 right-4 sm:right-[6%] opacity-[0.15] animate-[bounce_8s_infinite]",
      svgClass: "w-16 h-16 sm:w-24 sm:h-24 text-brandBlue",
      delay: "1.6s",
    },
  ],
  "beyond-tech": [
    {
      kind: "shield",
      wrapperClass:
        "top-8 left-4 sm:left-[6%] opacity-[0.14] animate-[bounce_6s_infinite]",
      svgClass: "w-16 h-16 sm:w-24 sm:h-24 text-brandBlue",
      delay: "0.6s",
    },
    {
      kind: "cube",
      wrapperClass:
        "bottom-8 right-4 sm:right-[6%] opacity-[0.14] animate-[bounce_8s_infinite]",
      svgClass: "w-16 h-16 sm:w-24 sm:h-24 text-brandPurple",
      delay: "1.4s",
    },
  ],
  "featured-projects": [
    {
      kind: "cube",
      wrapperClass:
        "top-8 right-4 sm:right-[7%] opacity-[0.15] animate-[bounce_7s_infinite]",
      svgClass: "w-16 h-16 sm:w-24 sm:h-24 text-brandPurple",
      delay: "0.7s",
    },
    {
      kind: "shield",
      wrapperClass:
        "bottom-8 left-4 sm:left-[7%] opacity-[0.15] animate-[bounce_8s_infinite]",
      svgClass: "w-16 h-16 sm:w-24 sm:h-24 text-brandBlue",
      delay: "1.9s",
    },
  ],
  gallery: [
    {
      kind: "shield",
      wrapperClass:
        "top-6 left-4 sm:left-[5%] opacity-[0.13] animate-[bounce_7s_infinite]",
      svgClass: "w-14 h-14 sm:w-20 sm:h-20 text-brandBlue",
      delay: "0.3s",
    },
    {
      kind: "cube",
      wrapperClass:
        "bottom-6 right-4 sm:right-[5%] opacity-[0.14] animate-[bounce_8s_infinite]",
      svgClass: "w-16 h-16 sm:w-28 sm:h-28 text-brandPurple",
      delay: "1.7s",
    },
  ],
  sponsors: [
    {
      kind: "cube",
      wrapperClass:
        "top-8 right-4 sm:right-[6%] opacity-[0.14] animate-[bounce_7s_infinite]",
      svgClass: "w-16 h-16 sm:w-24 sm:h-24 text-brandPurple",
      delay: "0.9s",
    },
    {
      kind: "shield",
      wrapperClass:
        "bottom-8 left-4 sm:left-[6%] opacity-[0.14] animate-[bounce_6s_infinite]",
      svgClass: "w-16 h-16 sm:w-24 sm:h-24 text-brandBlue",
      delay: "2.1s",
    },
  ],
};

function DecorativeIcon({ kind, className }: { kind: FloatingIconKind; className: string }) {
  return (
    <svg
      className={className}
      fill="none"
      stroke="currentColor"
      viewBox="0 0 24 24"
      aria-hidden="true"
    >
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="1"
        d={
          kind === "shield"
            ? "M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"
            : "M14 10l-2 1m0 0l-2-1m2 1v2.5M20 7l-2 1m2-1l-2-1m2 1v2.5M14 4l-2-1-2 1M4 7l2-1M4 7l2 1M4 7v2.5M12 21l-2-1m2 1l2-1m-2 1v-2.5M6 18l-2-1v-2.5M18 18l2-1v-2.5"
        }
      />
    </svg>
  );
}

/**
 * Renders subtle, non-interactive decorative shield and AI cube SVGs behind a homepage section.
 */
export default function FloatingTechIcons({
  variant,
}: {
  variant: FloatingSectionVariant;
}) {
  const icons = SECTION_VARIANTS[variant];

  return (
    <div
      className="absolute inset-0 overflow-hidden pointer-events-none select-none z-0"
      aria-hidden="true"
    >
      {icons.map((icon, idx) => (
        <div
          key={`${variant}-${icon.kind}-${idx}`}
          className={`absolute pointer-events-none ${icon.wrapperClass}`}
          style={icon.delay ? { animationDelay: icon.delay } : undefined}
        >
          <DecorativeIcon kind={icon.kind} className={icon.svgClass} />
        </div>
      ))}
    </div>
  );
}

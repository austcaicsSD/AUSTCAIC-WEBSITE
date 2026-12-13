"use client";
import Link from "next/link";
import Socialdropdown from "./Socialdropdown";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { ADMIN_HINT_COOKIE_NAME } from "@/lib/auth/cookie-name";

// Read on the client so public pages without a member session stay clean;
// reading the admin hint cookie here avoids touching admin auth cookies.
const subscribeToNothing = () => () => {};
const readAdminHint = () =>
  document.cookie
    .split("; ")
    .some((c) => c.startsWith(`${ADMIN_HINT_COOKIE_NAME}=1`));

export type PanelSemester = { id: string; label: string };
export type NavMember = { fullName: string };

function getInitials(name: string): string {
  const words = name.trim().split(/\s+/).filter(Boolean);
  if (words.length === 0) return "M";
  if (words.length === 1) return words[0].slice(0, 2).toUpperCase();
  return `${words[0][0]}${words[words.length - 1][0]}`.toUpperCase();
}

// =====================================================================
// NAV LINKS — the ONE place to change a label or a route.
// If a page lives at a different URL, edit only the `href` here.
// =====================================================================
const NAV = {
  home: { label: "Home", href: "/" },
  // "Panel" is a dropdown; its items come from the `panelSemesters` prop
  // and link to /panel/<semester id>. `base` is used for the active highlight.
  panel: { label: "Panel", base: "/panel" },
  // These scroll to a section of the homepage (the section's id="..." is in
  // app/(site)/page.tsx or the component named beside it). "/#" makes them
  // work from any page, not just the homepage.
  activities: { label: "Our Activities", href: "/#activities" }, // RecentActivities.tsx
  about: { label: "About", href: "/#about" }, // Vision & Mission section, (site)/page.tsx
  gallery: { label: "Gallery", href: "/#gallery" }, // GalleryMoments.tsx
  news: { label: "News", href: "/#upcoming-events" }, // UpcomingEvents.tsx
  contact: { label: "Contact Us", href: "/#contact" }, // <footer id="contact"> in Footer.tsx
  join: { label: "Join Us", href: "/#join-us" }, // call-to-action section, (site)/page.tsx
};

// Plain links shown in the main bar (Panel dropdown sits after Home).
const MAIN_LINKS = [
  NAV.activities,
  NAV.about,
  NAV.gallery,
  NAV.news,
  NAV.contact,
];

// Pre-existing pages, kept in a "More" menu so the bar doesn't overflow.
const MORE_LINKS = [
  { label: "Culture", href: "/culture/syllabus", base: "/culture" },
  { label: "Resources", href: "/lab-free", base: "/lab-free" },
];

function Chevron({ className = "" }: { className?: string }) {
  return (
    <svg
      className={className}
      fill="none"
      viewBox="0 0 24 24"
      stroke="currentColor"
      aria-hidden="true"
    >
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="2"
        d="M19 9l-7 7-7-7"
      />
    </svg>
  );
}

function Arrow() {
  return (
    <svg
      className="w-4 h-4 text-gray-400"
      fill="none"
      stroke="currentColor"
      viewBox="0 0 24 24"
      aria-hidden="true"
    >
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="2"
        d="M9 5l7 7-7 7"
      />
    </svg>
  );
}

/** Hover/click dropdown used by "Panel" and "More" on desktop. */
function DesktopDropdown({
  label,
  active,
  linkClass,
  items,
}: {
  label: string;
  active: boolean;
  linkClass: (active: boolean) => string;
  items: { key: string; label: string; href: string; active: boolean }[];
}) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (!open) return;
    const onPointer = (e: MouseEvent | TouchEvent) => {
      if (ref.current?.contains(e.target as Node)) return;
      setOpen(false);
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    document.addEventListener("mousedown", onPointer);
    document.addEventListener("touchstart", onPointer);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onPointer);
      document.removeEventListener("touchstart", onPointer);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <div
      ref={ref}
      className="relative"
      onMouseEnter={() => setOpen(true)}
      onMouseLeave={() => setOpen(false)}
    >
      <button
        type="button"
        aria-haspopup="menu"
        aria-expanded={open}
        onClick={() => setOpen((v) => !v)}
        className={`${linkClass(active)} flex items-center gap-1 cursor-pointer`}
      >
        {label}
        <Chevron
          className={`w-4 h-4 transition-transform duration-200 ${
            open ? "rotate-180" : ""
          }`}
        />
      </button>
      <div
        role="menu"
        className={`absolute top-full left-0 pt-2 w-52 z-50 transition-all duration-200 ${
          open
            ? "opacity-100 visible translate-y-0"
            : "opacity-0 invisible -translate-y-1 pointer-events-none"
        }`}
      >
        <div className="bg-white/95 backdrop-blur-2xl backdrop-saturate-150 border border-gray-200/80 rounded-2xl shadow-[0_20px_50px_-15px_rgba(15,23,42,0.22)] flex flex-col p-1.5 gap-0.5">
          {items.map((item) => (
            <Link
              key={item.key}
              href={item.href}
              role="menuitem"
              onClick={() => setOpen(false)}
              className={`px-3.5 py-2.5 text-sm font-bold rounded-xl transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brandPurple/40 ${
                item.active
                  ? "bg-blue-50 text-brandBlue"
                  : "text-gray-600 hover:text-brandBlue hover:bg-blue-50/70"
              }`}
            >
              {item.label}
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}

export default function Navigation({
  panelSemesters,
  currentMember,
}: {
  panelSemesters: PanelSemester[];
  currentMember: NavMember | null;
}) {
  const [open, setOpen] = useState(false);
  // ===== MOBILE "EXECUTIVE COMMITTEE" ACCORDION (closed by default) =====
  const [panelOpen, setPanelOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement | null>(null);
  const buttonRef = useRef<HTMLButtonElement | null>(null);
  const pathname = usePathname();

  // Server snapshot is false, so the markup matches until hydration.
  const isAdmin = useSyncExternalStore(
    subscribeToNothing,
    readAdminHint,
    () => false,
  );

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname.startsWith(href);

  const deskLink = (active: boolean) =>
    `px-2.5 2xl:px-4 py-2 rounded-xl transition-all duration-200 whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brandPurple/40 focus-visible:ring-offset-1 ${
      active
        ? "bg-white text-brandBlue shadow-[0_2px_10px_rgba(30,58,138,0.10)] ring-1 ring-brandBlue/15"
        : "text-gray-600 hover:text-gray-950 hover:bg-white/70"
    }`;

  const mobileLink = (active: boolean) =>
    `font-bold p-3 rounded-xl border transition-all flex items-center justify-between focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brandPurple/40 ${
      active
        ? "bg-blue-50 border-blue-200/80 text-brandBlue"
        : "text-gray-600 hover:text-gray-950 hover:bg-gray-50 border-transparent hover:border-gray-100"
    }`;

  // ===== CLOSE MOBILE MENU ON OUTSIDE CLICK / ESC =====
  useEffect(() => {
    if (!open) return;

    const handlePointerDown = (e: MouseEvent | TouchEvent) => {
      const target = e.target as Node;
      if (menuRef.current?.contains(target)) return; // click inside the dropdown
      if (buttonRef.current?.contains(target)) return; // let the button toggle itself
      setOpen(false);
    };

    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };

    document.addEventListener("mousedown", handlePointerDown);
    document.addEventListener("touchstart", handlePointerDown);
    document.addEventListener("keydown", handleKey);
    return () => {
      document.removeEventListener("mousedown", handlePointerDown);
      document.removeEventListener("touchstart", handlePointerDown);
      document.removeEventListener("keydown", handleKey);
    };
  }, [open]);

  // reset the accordion whenever the mobile menu closes
  const closeMenu = () => {
    setOpen(false);
    setPanelOpen(false);
  };

  const showLogin = !currentMember && !isAdmin;
  const initials = currentMember ? getInitials(currentMember.fullName) : "";

  return (
    <nav className="relative w-full bg-white/80 backdrop-blur-xl backdrop-saturate-150 border-b border-gray-200/70 shadow-[0_4px_24px_-8px_rgba(15,23,42,0.08)] transition-all duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16 sm:h-20 gap-3">
          {/* BRAND LOGO */}
          <Link
            href={NAV.home.href}
            onClick={closeMenu}
            className={mobileLink(isActive("/"))}
          >
            {NAV.home.label}
            <Arrow />
          </Link>

          {/* PANEL — COLLAPSIBLE, CLOSED BY DEFAULT */}
          <button
            type="button"
            aria-expanded={panelOpen}
            aria-controls="mobile-panel-semesters"
            onClick={() => setPanelOpen((v) => !v)}
            className={`w-full text-left cursor-pointer ${mobileLink(
              isActive(NAV.panel.base),
            )}`}
          >
            {NAV.panel.label}
            <svg
              className={`w-4 h-4 text-gray-400 transition-transform duration-300 ${
                panelOpen ? "rotate-90" : ""
              }`}
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
              aria-hidden="true"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M9 5l7 7-7 7"
              />
            </svg>
          </button>
          <div
            id="mobile-panel-semesters"
            className={`flex flex-col gap-1 overflow-hidden transition-all duration-300 ease-in-out ${
              panelOpen ? "max-h-96 mt-1" : "max-h-0"
            }`}
          >
            {panelSemesters.map((semester) => {
              const semesterHref = `/panel/${semester.id}`;
              const semesterActive = pathname === semesterHref;
              return (
                <Link
                  key={semester.id}
                  href={semesterHref}
                  onClick={closeMenu}
                  className={`font-bold pl-6 pr-3 py-2 rounded-xl transition-all ${
                    semesterActive
                      ? "text-brandBlue bg-blue-50"
                      : "text-gray-600 hover:text-blue-600 hover:bg-blue-50"
                  }`}
                >
                  {semester.label}
                </Link>
              );
            })}
          </div>

          {MAIN_LINKS.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              onClick={closeMenu}
              className={mobileLink(isActive(l.href))}
            >
              {l.label}
              <Arrow />
            </Link>
          ))}

          {MORE_LINKS.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              onClick={closeMenu}
              className={mobileLink(isActive(l.base))}
            >
              {l.label}
              <Arrow />
            </Link>
          ))}

          <Link
            href={NAV.join.href}
            onClick={closeMenu}
            className="mt-1 text-center font-bold p-3 rounded-xl bg-gradient-to-r from-blue-600 to-purple-600 text-white shadow-sm"
          >
            {NAV.join.label}
          </Link>

          {isAdmin && (
            <Link
              href="/admin"
              onClick={closeMenu}
              className={mobileLink(isActive("/admin"))}
            >
              Admin Dashboard
              <svg
                className="w-4 h-4 text-gray-400"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
                aria-hidden="true"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M9 5l7 7-7 7"
                />
              </svg>
            </Link>
          )}

          {showLogin && (
            <Link
              href="/login"
              onClick={closeMenu}
              className={mobileLink(isActive("/login"))}
            >
              Login
              <svg
                className="w-4 h-4 text-gray-400"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
                aria-hidden="true"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M9 5l7 7-7 7"
                />
              </svg>
            </Link>
          )}

          <div className="mt-4 flex justify-center items-center">
            <Socialdropdown />
          </div>
        </div>
      </div>
    </nav>
  );
}

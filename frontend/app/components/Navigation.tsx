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

// ===== "EXPLORE" DROPDOWN LINKS =====
const EXPLORE_LINKS: { label: string; href: string }[] = [
  { label: "Our Activities", href: "/#activities" },
  { label: "About", href: "/#about" },
  { label: "Contact Us", href: "/#contact" },
  { label: "News", href: "/#upcoming-events" },
];

export type PanelSemester = { id: string; label: string };
export type NavMember = { fullName: string };

function getInitials(name: string): string {
  const words = name.trim().split(/\s+/).filter(Boolean);
  if (words.length === 0) return "M";
  if (words.length === 1) return words[0].slice(0, 2).toUpperCase();
  return `${words[0][0]}${words[words.length - 1][0]}`.toUpperCase();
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
  const [desktopPanelOpen, setDesktopPanelOpen] = useState(false);
  const [exploreOpen, setExploreOpen] = useState(false);
  const [mobileExploreOpen, setMobileExploreOpen] = useState(false);
  const exploreRef = useRef<HTMLDivElement | null>(null);
  const menuRef = useRef<HTMLDivElement | null>(null);
  const buttonRef = useRef<HTMLButtonElement | null>(null);
  const desktopDropdownRef = useRef<HTMLDivElement | null>(null);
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
    `px-3 lg:px-4 py-2 rounded-xl transition-all duration-200 whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brandPurple/40 focus-visible:ring-offset-1 ${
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

  // ===== CLOSE DESKTOP PANEL DROPDOWN ON OUTSIDE CLICK / ESC =====
  useEffect(() => {
    if (!desktopPanelOpen) return;

    const handlePointerDown = (e: MouseEvent | TouchEvent) => {
      if (desktopDropdownRef.current?.contains(e.target as Node)) return;
      setDesktopPanelOpen(false);
    };

    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setDesktopPanelOpen(false);
    };

    document.addEventListener("mousedown", handlePointerDown);
    document.addEventListener("touchstart", handlePointerDown);
    document.addEventListener("keydown", handleKey);
    return () => {
      document.removeEventListener("mousedown", handlePointerDown);
      document.removeEventListener("touchstart", handlePointerDown);
      document.removeEventListener("keydown", handleKey);
    };
  }, [desktopPanelOpen]);

  // ===== CLOSE EXPLORE DROPDOWN ON OUTSIDE CLICK / ESC =====
  useEffect(() => {
    if (!exploreOpen) return;
    const handlePointerDown = (e: MouseEvent | TouchEvent) => {
      if (exploreRef.current?.contains(e.target as Node)) return;
      setExploreOpen(false);
    };
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setExploreOpen(false);
    };
    document.addEventListener("mousedown", handlePointerDown);
    document.addEventListener("touchstart", handlePointerDown);
    document.addEventListener("keydown", handleKey);
    return () => {
      document.removeEventListener("mousedown", handlePointerDown);
      document.removeEventListener("touchstart", handlePointerDown);
      document.removeEventListener("keydown", handleKey);
    };
  }, [exploreOpen]);

  // reset the accordions whenever the mobile menu closes
  const closeMenu = () => {
    setOpen(false);
    setPanelOpen(false);
    setMobileExploreOpen(false);
  };

  const showLogin = !currentMember && !isAdmin;
  const initials = currentMember ? getInitials(currentMember.fullName) : "";

  return (
    <nav className="relative w-full bg-white/80 backdrop-blur-xl backdrop-saturate-150 border-b border-gray-200/70 shadow-[0_4px_24px_-8px_rgba(15,23,42,0.08)] transition-all duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16 sm:h-20 gap-3">
          {/* BRAND LOGO */}
          <Link
            href="/"
            onClick={closeMenu}
            className="flex items-center gap-3 group z-50 shrink-0 rounded-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brandPurple/40 focus-visible:ring-offset-2"
          >
            <div className="relative w-10 h-10 sm:w-12 sm:h-12 rounded-[0.8rem] bg-white border border-gray-200 flex items-center justify-center overflow-hidden shadow-sm group-hover:shadow-blue-500/30 transition-all duration-500 group-hover:scale-105">
              <Image
                src="/AUSTCAIC-logo.jpg"
                alt="AUSTCAIC Logo"
                fill
                sizes="48px"
                className="object-cover"
              />
            </div>
            <div className="flex flex-col">
              <span className="text-lg sm:text-2xl font-black tracking-tight text-gray-950 leading-none">
                AUST
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-purple-600">
                  CAIC
                </span>
              </span>
              <span className="text-[9px] sm:text-[10px] font-bold text-gray-500 tracking-widest uppercase mt-0.5 group-hover:text-blue-600 transition-colors">
                Cyber &amp; AI
              </span>
            </div>
          </Link>

          {/* DESKTOP NAVIGATION */}
          <div className="hidden md:flex items-center md:gap-3 lg:gap-5">
            <div className="flex items-center gap-1 font-bold text-sm text-gray-600 bg-gray-100/80 border border-gray-200/70 p-1 rounded-2xl shadow-[inset_0_1px_2px_rgba(15,23,42,0.04)]">
              <Link href="/" className={deskLink(isActive("/"))}>
                Home
              </Link>

              {/* EXECUTIVE COMMITTEE DROPDOWN */}
              <div
                ref={desktopDropdownRef}
                className="relative"
                onMouseEnter={() => setDesktopPanelOpen(true)}
                onMouseLeave={() => setDesktopPanelOpen(false)}
              >
                <button
                  type="button"
                  aria-haspopup="menu"
                  aria-expanded={desktopPanelOpen}
                  onClick={() => setDesktopPanelOpen((v) => !v)}
                  className={`${deskLink(
                    isActive("/panel"),
                  )} flex items-center gap-1 cursor-pointer`}
                >
                  Executive Committee
                  <svg
                    className={`w-4 h-4 transition-transform duration-200 ${
                      desktopPanelOpen ? "rotate-180" : ""
                    }`}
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
                </button>
                <div
                  role="menu"
                  className={`absolute top-full left-0 pt-2 w-52 z-50 transition-all duration-200 ${
                    desktopPanelOpen
                      ? "opacity-100 visible translate-y-0"
                      : "opacity-0 invisible -translate-y-1 pointer-events-none"
                  }`}
                >
                  <div className="bg-white/95 backdrop-blur-2xl backdrop-saturate-150 border border-gray-200/80 rounded-2xl shadow-[0_20px_50px_-15px_rgba(15,23,42,0.22)] flex flex-col p-1.5 gap-0.5">
                    {panelSemesters.map((semester) => {
                      const semesterHref = `/panel/${semester.id}`;
                      const semesterActive = pathname === semesterHref;
                      return (
                        <Link
                          key={semester.id}
                          href={semesterHref}
                          role="menuitem"
                          onClick={() => setDesktopPanelOpen(false)}
                          className={`px-3.5 py-2.5 text-sm font-bold rounded-xl transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brandPurple/40 ${
                            semesterActive
                              ? "bg-blue-50 text-brandBlue"
                              : "text-gray-600 hover:text-brandBlue hover:bg-blue-50/70"
                          }`}
                        >
                          {semester.label}
                        </Link>
                      );
                    })}
                  </div>
                </div>
              </div>

              <Link
                href="/culture/syllabus"
                className={deskLink(isActive("/culture"))}
              >
                Culture
              </Link>
              <Link
                href="/resources"
                className={`${deskLink(
                  isActive("/resources"),
                )} flex items-center gap-1.5`}
              >
                <span className="w-1.5 h-1.5 rounded-full bg-purple-500 animate-pulse"></span>
                Resources
              </Link>
              <Link href="/#gallery" className={deskLink(false)}>
                Gallery
              </Link>

              {/* EXPLORE DROPDOWN */}
              <div
                ref={exploreRef}
                className="relative"
                onMouseEnter={() => setExploreOpen(true)}
                onMouseLeave={() => setExploreOpen(false)}
              >
                <button
                  type="button"
                  aria-haspopup="menu"
                  aria-expanded={exploreOpen}
                  onClick={() => setExploreOpen((v) => !v)}
                  className={`${deskLink(false)} flex items-center gap-1 cursor-pointer`}
                >
                  Explore
                  <svg
                    className={`w-4 h-4 transition-transform duration-200 ${
                      exploreOpen ? "rotate-180" : ""
                    }`}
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
                </button>
                <div
                  role="menu"
                  className={`absolute top-full right-0 pt-2 w-52 z-50 transition-all duration-200 ${
                    exploreOpen
                      ? "opacity-100 visible translate-y-0"
                      : "opacity-0 invisible -translate-y-1 pointer-events-none"
                  }`}
                >
                  <div className="bg-white/95 backdrop-blur-2xl backdrop-saturate-150 border border-gray-200/80 rounded-2xl shadow-[0_20px_50px_-15px_rgba(15,23,42,0.22)] flex flex-col p-1.5 gap-0.5">
                    {EXPLORE_LINKS.map((item) => (
                      <Link
                        key={item.label}
                        href={item.href}
                        role="menuitem"
                        onClick={() => setExploreOpen(false)}
                        className="px-3.5 py-2.5 text-sm font-bold rounded-xl transition-colors text-gray-600 hover:text-brandBlue hover:bg-blue-50/70 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brandPurple/40"
                      >
                        {item.label}
                      </Link>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* RIGHT ACTIONS: AUTH STATE + COMMUNITY DROPDOWN */}
            <div className="flex items-center gap-2 lg:gap-3">
              {currentMember && (
                <Link
                  href="/profile"
                  aria-label={`View profile for ${currentMember.fullName}`}
                  className={`inline-flex items-center gap-2 rounded-xl border px-3 py-1.5 text-sm font-bold transition-all duration-200 whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brandPurple/40 focus-visible:ring-offset-1 ${
                    isActive("/profile")
                      ? "border-brandBlue/25 bg-blue-50/80 text-brandBlue shadow-sm"
                      : "border-gray-200/80 bg-white/90 text-gray-800 hover:border-brandPurple/30 hover:bg-white hover:text-brandBlue shadow-sm"
                  }`}
                >
                  <span
                    className="w-7 h-7 rounded-full bg-gradient-to-br from-brandBlue to-brandPurple text-white text-xs font-black flex items-center justify-center shrink-0 shadow-sm"
                    aria-hidden="true"
                  >
                    {initials}
                  </span>
                  <span>Profile</span>
                </Link>
              )}

              {isAdmin && (
                <Link
                  href="/admin"
                  className={`inline-flex items-center gap-1.5 rounded-xl border px-3.5 py-2 text-sm font-bold transition-all duration-200 whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brandPurple/40 focus-visible:ring-offset-1 ${
                    isActive("/admin")
                      ? "border-brandPurple/30 bg-purple-50/80 text-brandPurple shadow-sm"
                      : "border-gray-200/80 bg-white/90 text-gray-800 hover:border-brandPurple/30 hover:bg-white hover:text-brandPurple shadow-sm"
                  }`}
                >
                  Dashboard
                </Link>
              )}

              {showLogin && (
                <Link
                  href="/login"
                  className={`inline-flex items-center justify-center rounded-xl border px-4 py-2 text-sm font-bold transition-all duration-200 whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brandPurple/40 focus-visible:ring-offset-1 ${
                    isActive("/login")
                      ? "border-brandBlue/25 bg-blue-50/80 text-brandBlue shadow-sm"
                      : "border-gray-200/90 bg-white text-gray-700 shadow-sm hover:border-brandBlue/30 hover:text-brandBlue"
                  }`}
                >
                  Login
                </Link>
              )}

              <Socialdropdown />
            </div>
          </div>

          {/* MOBILE HAMBURGER BUTTON */}
          <button
            ref={buttonRef}
            type="button"
            aria-label="Toggle navigation menu"
            aria-expanded={open}
            aria-controls="mobile-nav"
            onClick={() => setOpen((v) => !v)}
            className="md:hidden relative z-50 flex flex-col justify-center items-center w-10 h-10 bg-gray-100 rounded-xl cursor-pointer hover:bg-gray-200 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brandPurple/40"
          >
            <span
              className={`w-5 h-0.5 bg-gray-800 rounded-full mb-1.5 transition-all duration-300 origin-center ${
                open ? "translate-y-[8px] rotate-45" : ""
              }`}
            ></span>
            <span
              className={`w-5 h-0.5 bg-gray-800 rounded-full mb-1.5 transition-all duration-300 ${
                open ? "opacity-0" : ""
              }`}
            ></span>
            <span
              className={`w-5 h-0.5 bg-gray-800 rounded-full transition-all duration-300 origin-center ${
                open ? "-translate-y-[8px] -rotate-45" : ""
              }`}
            ></span>
          </button>
        </div>
      </div>

      {/* MOBILE NAVIGATION DROPDOWN */}
      <div
        id="mobile-nav"
        ref={menuRef}
        className={`md:hidden absolute top-full left-0 w-full bg-white/95 backdrop-blur-2xl backdrop-saturate-150 border-b border-gray-200/70 overflow-hidden transition-all duration-500 ease-in-out shadow-[0_24px_60px_-15px_rgba(15,23,42,0.28)] z-40 ${
          open ? "max-h-[900px]" : "max-h-0"
        }`}
      >
        <div className="flex flex-col px-5 py-6 gap-2">
          {currentMember && (
            <Link
              href="/profile"
              onClick={closeMenu}
              className={`mb-2 p-3.5 rounded-2xl border transition-all flex items-center justify-between gap-3 ${
                isActive("/profile")
                  ? "bg-blue-50/90 border-blue-200 text-brandBlue"
                  : "bg-gray-50/80 border-gray-200/80 text-gray-900 hover:bg-blue-50/60 hover:border-blue-200/70"
              }`}
            >
              <div className="flex items-center gap-3 min-w-0">
                <span
                  className="w-10 h-10 rounded-xl bg-gradient-to-br from-brandBlue to-brandPurple text-white text-sm font-black flex items-center justify-center shrink-0 shadow-sm"
                  aria-hidden="true"
                >
                  {initials}
                </span>
                <div className="min-w-0">
                  <p className="text-sm font-black tracking-tight text-gray-950 truncate">
                    {currentMember.fullName}
                  </p>
                  <p className="text-xs font-bold text-brandBlue">
                    View Profile
                  </p>
                </div>
              </div>
              <svg
                className="w-4 h-4 text-gray-400 shrink-0"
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

          <Link
            href="/"
            onClick={closeMenu}
            className={mobileLink(isActive("/"))}
          >
            Home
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

          {/* EXECUTIVE COMMITTEE — COLLAPSIBLE, CLOSED BY DEFAULT */}
          <button
            type="button"
            aria-expanded={panelOpen}
            aria-controls="mobile-panel-semesters"
            onClick={() => setPanelOpen((v) => !v)}
            className={`w-full text-left cursor-pointer ${mobileLink(
              isActive("/panel"),
            )}`}
          >
            Executive Committee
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

          <Link
            href="/culture/syllabus"
            onClick={closeMenu}
            className={mobileLink(isActive("/culture"))}
          >
            Culture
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
          <Link
            href="/resources"
            onClick={closeMenu}
            className={mobileLink(isActive("/resources"))}
          >
            <span className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-purple-500 animate-pulse"></span>
              Resources
            </span>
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

          <Link
            href="/#gallery"
            onClick={closeMenu}
            className={mobileLink(false)}
          >
            Gallery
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

          {/* EXPLORE — COLLAPSIBLE, CLOSED BY DEFAULT */}
          <button
            type="button"
            aria-expanded={mobileExploreOpen}
            aria-controls="mobile-explore-links"
            onClick={() => setMobileExploreOpen((v) => !v)}
            className={`w-full text-left cursor-pointer ${mobileLink(false)}`}
          >
            Explore
            <svg
              className={`w-4 h-4 text-gray-400 transition-transform duration-300 ${
                mobileExploreOpen ? "rotate-90" : ""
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
            id="mobile-explore-links"
            className={`flex flex-col gap-1 overflow-hidden transition-all duration-300 ease-in-out ${
              mobileExploreOpen ? "max-h-96 mt-1" : "max-h-0"
            }`}
          >
            {EXPLORE_LINKS.map((item) => (
              <Link
                key={item.label}
                href={item.href}
                onClick={closeMenu}
                className="font-bold pl-6 pr-3 py-2 rounded-xl transition-all text-gray-600 hover:text-blue-600 hover:bg-blue-50"
              >
                {item.label}
              </Link>
            ))}
          </div>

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

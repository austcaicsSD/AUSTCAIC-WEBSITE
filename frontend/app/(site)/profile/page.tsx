import Link from "next/link";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import type { Metadata } from "next";
import { prisma } from "@/lib/prisma";
import { logoutMember } from "@/app/actions";

import ClientBackground from "./ClientBackground";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "My Profile",
  description: "Your AUSTCAIC member profile.",
  robots: { index: false, follow: false },
};

const memberSinceFormat = new Intl.DateTimeFormat("en-US", {
  month: "long",
  year: "numeric",
  timeZone: "Asia/Dhaka",
});

function getInitials(name: string): string {
  const words = name.trim().split(/\s+/).filter(Boolean);
  if (words.length === 0) return "M";
  if (words.length === 1) return words[0].slice(0, 2).toUpperCase();
  return `${words[0][0]}${words[words.length - 1][0]}`.toUpperCase();
}

export default async function DashboardPage() {
  const cookieStore = await cookies();
  const sessionId = cookieStore.get("austcaic_session")?.value;

  if (!sessionId) {
    redirect("/login");
  }

  const member = await prisma.member.findUnique({
    where: { id: sessionId },
  });

  if (!member) {
    redirect("/login");
  }

  const initials = getInitials(member.fullName);
  const memberSince = memberSinceFormat.format(member.createdAt);

  const detailItems = [
    {
      label: "Student ID",
      value: member.studentId,
      valueClass: "font-mono tabular-nums",
      icon: (
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth="1.8"
          d="M15 9h3.75M15 12h3.75M15 15h3.75M4.5 19.5h15a2.25 2.25 0 002.25-2.25V6.75A2.25 2.25 0 0019.5 4.5h-15a2.25 2.25 0 00-2.25 2.25v10.5A2.25 2.25 0 004.5 19.5zm6-10.125a1.875 1.875 0 11-3.75 0 1.875 1.875 0 013.75 0zm1.294 6.336a6.721 6.721 0 01-3.17.789 6.721 6.721 0 01-3.168-.789 3.376 3.376 0 016.338 0z"
        />
      ),
    },
    {
      label: "Member ID",
      value: member.memberId ?? "Not assigned yet",
      valueClass: member.memberId ? "font-mono" : "text-gray-400 italic",
      icon: (
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth="1.8"
          d="M9 12.75L11.25 15 15 9.75m-3-7.036A11.959 11.959 0 013.598 6 11.99 11.99 0 003 9.749c0 5.592 3.824 10.29 9 11.623 5.176-1.332 9-6.03 9-11.622 0-1.31-.21-2.571-.598-3.751h-.152c-3.196 0-6.1-1.248-8.25-3.285z"
        />
      ),
    },
    {
      label: "Email Address",
      value: member.email,
      valueClass: "break-all",
      icon: (
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth="1.8"
          d="M21.75 6.75v10.5a2.25 2.25 0 01-2.25 2.25h-15a2.25 2.25 0 01-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0019.5 4.5h-15a2.25 2.25 0 00-2.25 2.25m19.5 0v.243a2.25 2.25 0 01-1.07 1.916l-7.5 4.615a2.25 2.25 0 01-2.36 0L3.32 8.91a2.25 2.25 0 01-1.07-1.916V6.75"
        />
      ),
    },
    {
      label: "Department & Semester",
      value: `${member.department} · Semester ${member.semester}`,
      valueClass: "",
      icon: (
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth="1.8"
          d="M4.26 10.147a60.436 60.436 0 00-.491 6.347A48.627 48.627 0 0112 20.904a48.627 48.627 0 018.232-4.41 60.46 60.46 0 00-.491-6.347m-15.482 0a50.57 50.57 0 00-2.658-.813A59.905 59.905 0 0112 3.493a59.902 59.902 0 0110.399 5.84c-.896.248-1.783.52-2.658.814m-15.482 0A50.697 50.697 0 0112 13.489a50.702 50.702 0 017.74-3.342"
        />
      ),
    },
    {
      label: "Phone Number",
      value: member.phone,
      valueClass: "tabular-nums",
      icon: (
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth="1.8"
          d="M2.25 6.75c0 8.284 6.716 15 15 15h2.25a2.25 2.25 0 002.25-2.25v-1.372c0-.516-.351-.966-.852-1.091l-4.423-1.106c-.44-.11-.902.055-1.173.417l-.97 1.293c-.282.376-.769.542-1.21.38a12.035 12.035 0 01-7.143-7.143c-.162-.441.004-.928.38-1.21l1.293-.97c.363-.271.527-.734.417-1.173L6.963 3.102a1.125 1.125 0 00-1.091-.852H4.5A2.25 2.25 0 002.25 4.5v2.25z"
        />
      ),
    },
    {
      label: "Member Since",
      value: memberSince,
      valueClass: "",
      icon: (
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth="1.8"
          d="M6.75 3v2.25M17.25 3v2.25M3 18.75V7.5a2.25 2.25 0 012.25-2.25h13.5A2.25 2.25 0 0121 7.5v11.25m-18 0A2.25 2.25 0 005.25 21h13.5A2.25 2.25 0 0021 18.75m-18 0v-7.5A2.25 2.25 0 015.25 9h13.5A2.25 2.25 0 0121 11.25v7.5"
        />
      ),
    },
  ];

  const shortcuts = [
    {
      href: "/culture/syllabus",
      title: "Weekend Syllabus",
      subtitle: "Explore Cyber, AI/ML & Research tracks",
      accent: "text-brandBlue bg-blue-50 border-blue-100",
      icon: (
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth="1.8"
          d="M12 6.042A8.967 8.967 0 006 3.75c-1.052 0-2.062.18-3 .512v14.25A8.987 8.987 0 016 18c2.305 0 4.408.867 6 2.292m0-14.25a8.966 8.966 0 016-2.292c1.052 0 2.062.18 3 .512v14.25A8.987 8.987 0 0018 18a8.967 8.967 0 00-6 2.292m0-14.25v14.25"
        />
      ),
    },
    {
      href: "/lab-free",
      title: "Resources",
      subtitle: "Roadmaps, guides & learning materials",
      accent: "text-brandPurple bg-purple-50 border-purple-100",
      icon: (
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth="1.8"
          d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z"
        />
      ),
    },
    {
      href: "/panel",
      title: "Executive Committee",
      subtitle: "Meet the AUSTCAIC leadership team",
      accent: "text-indigo-600 bg-indigo-50 border-indigo-100",
      icon: (
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth="1.8"
          d="M18 18.72a9.094 9.094 0 003.741-.479 3 3 0 00-4.682-2.72m.94 3.198l.001.031c0 .225-.012.447-.037.666A11.944 11.944 0 0112 21c-2.17 0-4.207-.576-5.963-1.584A6.062 6.062 0 016 18.719m12 0a5.971 5.971 0 00-.941-3.197m0 0A5.995 5.995 0 0012 12.75a5.995 5.995 0 00-5.058 2.772m0 0a3 3 0 00-4.681 2.72 8.986 8.986 0 003.74.477m.94-3.197a5.971 5.971 0 00-.94 3.197M15 6.75a3 3 0 11-6 0 3 3 0 016 0zm6 3a2.25 2.25 0 11-4.5 0 2.25 2.25 0 014.5 0zm-13.5 0a2.25 2.25 0 11-4.5 0 2.25 2.25 0 014.5 0z"
        />
      ),
    },
  ];

  return (
    <main className="relative min-h-[calc(100vh-5rem)] w-full bg-[#fafafa] text-gray-900 font-sans py-10 sm:py-14 px-4 sm:px-6 overflow-hidden">
      <ClientBackground />

      <div className="relative z-10 max-w-4xl mx-auto w-full">
        {/* Top Action Bar */}
        <div className="flex flex-wrap items-center justify-between gap-3 mb-6">
          <Link
            href="/"
            className="inline-flex items-center gap-2 bg-white/85 backdrop-blur-md border border-gray-200/80 text-gray-700 hover:text-brandBlue hover:border-brandBlue/30 hover:bg-white shadow-sm hover:shadow-md hover:-translate-y-0.5 rounded-xl px-4 py-2.5 text-sm font-bold transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brandPurple/40"
          >
            <svg
              className="w-4 h-4"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
              aria-hidden="true"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2.2"
                d="M15 19l-7-7 7-7"
              />
            </svg>
            Back to Home
          </Link>

          <form action={logoutMember}>
            <button
              type="submit"
              className="inline-flex items-center gap-2 bg-white/85 backdrop-blur-md border border-gray-200/80 text-gray-700 hover:bg-red-50 hover:text-red-600 hover:border-red-200 rounded-xl px-4 py-2.5 text-sm font-bold shadow-sm transition-all cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-400/40"
            >
              <svg
                className="w-4 h-4"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
                aria-hidden="true"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M15.75 9V5.25A2.25 2.25 0 0013.5 3h-6a2.25 2.25 0 00-2.25 2.25v13.5A2.25 2.25 0 007.5 21h6a2.25 2.25 0 002.25-2.25V15m3 0l3-3m0 0l-3-3m3 3H9"
                />
              </svg>
              Log Out
            </button>
          </form>
        </div>

        {/* Main Profile Identity Card */}
        <section className="rounded-[2rem] bg-white/85 backdrop-blur-2xl border border-white/80 shadow-[0_20px_60px_rgba(15,23,42,0.06)] overflow-hidden">
          {/* Gradient Cover Header */}
          <div className="relative h-28 sm:h-32 bg-gradient-to-r from-brandBlue via-indigo-700 to-brandPurple overflow-hidden">
            <div
              className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff14_1px,transparent_1px),linear-gradient(to_bottom,#ffffff14_1px,transparent_1px)] bg-[size:24px_24px]"
              aria-hidden="true"
            />
            <div
              className="absolute -right-12 -top-12 w-48 h-48 rounded-full bg-white/15 blur-2xl"
              aria-hidden="true"
            />
            <div className="relative z-10 h-full px-6 sm:px-10 pt-5 flex items-start justify-end">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-white/15 backdrop-blur-md border border-white/25 px-3.5 py-1 text-[11px] font-black uppercase tracking-widest text-white/95">
                AUSTCAIC Member Portal
              </span>
            </div>
          </div>

          <div className="px-6 sm:px-10 pb-8 sm:pb-10">
            {/* Overlapping Avatar + Identity Row */}
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-5">
              <div className="flex flex-col sm:flex-row sm:items-end gap-4 sm:gap-5 min-w-0">
                <div
                  className="-mt-12 sm:-mt-14 w-20 h-20 sm:w-24 sm:h-24 rounded-2xl bg-gradient-to-br from-brandBlue to-brandPurple text-white ring-4 ring-white shadow-xl flex items-center justify-center text-2xl sm:text-3xl font-black tracking-tight shrink-0 relative z-10 select-none"
                  aria-hidden="true"
                >
                  {initials}
                </div>

                <div className="min-w-0 pt-1">
                  <div className="inline-flex items-center gap-2 rounded-full bg-emerald-50 border border-emerald-200 px-3 py-0.5 text-[11px] font-extrabold uppercase tracking-wider text-emerald-700 mb-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                    Active Member
                  </div>
                  <h1 className="text-2xl sm:text-3xl font-black tracking-tight text-gray-950 break-words">
                    {member.fullName}
                  </h1>
                  <p className="text-sm font-medium text-gray-500 mt-0.5">
                    Welcome back to your AUST Cybersecurity &amp; AI Club profile.
                  </p>
                </div>
              </div>

              <div className="shrink-0 self-start sm:self-end rounded-2xl border border-gray-200/80 bg-gray-50/90 px-4 py-2.5">
                <p className="text-[10px] font-black uppercase tracking-widest text-gray-400">
                  Member ID
                </p>
                <p className="text-sm font-extrabold font-mono text-gray-900 mt-0.5">
                  {member.memberId ?? "Pending"}
                </p>
              </div>
            </div>

            {/* Member Details Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-8">
              {detailItems.map((item) => (
                <div
                  key={item.label}
                  className="group flex items-start gap-4 p-4 sm:p-5 rounded-2xl bg-gray-50/80 border border-gray-200/60 hover:bg-white hover:border-brandPurple/25 hover:shadow-[0_10px_30px_rgba(109,40,217,0.06)] transition-all duration-300 min-w-0"
                >
                  <div className="w-10 h-10 rounded-xl bg-white border border-gray-200/80 text-brandBlue group-hover:text-brandPurple group-hover:border-brandPurple/25 flex items-center justify-center shrink-0 shadow-xs transition-colors">
                    <svg
                      className="w-5 h-5"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                      aria-hidden="true"
                    >
                      {item.icon}
                    </svg>
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="text-[11px] font-black uppercase tracking-widest text-gray-400 mb-1">
                      {item.label}
                    </p>
                    <p
                      className={`text-sm sm:text-base font-bold text-gray-900 leading-snug ${item.valueClass}`}
                    >
                      {item.value}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Quick Access Section */}
        <section className="mt-6 grid grid-cols-1 sm:grid-cols-3 gap-4">
          {shortcuts.map((shortcut) => (
            <Link
              key={shortcut.href}
              href={shortcut.href}
              className="group flex items-start gap-3.5 p-5 rounded-2xl bg-white/80 backdrop-blur-xl border border-white/80 shadow-[0_10px_30px_rgba(15,23,42,0.04)] hover:shadow-[0_16px_40px_rgba(29,78,216,0.10)] hover:border-brandBlue/25 hover:-translate-y-0.5 transition-all duration-300 min-w-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brandPurple/40"
            >
              <div
                className={`w-10 h-10 rounded-xl border flex items-center justify-center shrink-0 ${shortcut.accent}`}
              >
                <svg
                  className="w-5 h-5"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                  aria-hidden="true"
                >
                  {shortcut.icon}
                </svg>
              </div>
              <div className="min-w-0 flex-1">
                <div className="flex items-center justify-between gap-2">
                  <h2 className="text-sm font-black tracking-tight text-gray-950 group-hover:text-brandBlue transition-colors">
                    {shortcut.title}
                  </h2>
                  <svg
                    className="w-4 h-4 text-gray-400 group-hover:text-brandBlue group-hover:translate-x-0.5 transition-all shrink-0"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                    aria-hidden="true"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="2.2"
                      d="M9 5l7 7-7 7"
                    />
                  </svg>
                </div>
                <p className="text-xs font-medium text-gray-500 mt-1 leading-relaxed">
                  {shortcut.subtitle}
                </p>
              </div>
            </Link>
          ))}
        </section>
      </div>
    </main>
  );
}

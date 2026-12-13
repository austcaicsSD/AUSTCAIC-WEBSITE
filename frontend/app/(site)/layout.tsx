import Footer from "@/app/components/Footer";
import Navigation from "@/app/components/Navigation";
import ScrollProgress from "@/app/components/ScrollProgress";
import BackToTop from "@/app/components/BackToTop";
import { semesterLabel } from "@/lib/semester";
import CommandPalette from "@/app/components/CommandPalette";

// Nav semester list is read from the DB on every request so it is always
// up-to-date. force-dynamic also prevents Next.js from statically prerendering
// child pages at build time, which would fire this layout's DB query for each
// page concurrently and exhaust the limited session-mode connection pool.
export const dynamic = "force-dynamic";


export default async function SiteLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  

  // PREVIEW ONLY: no database. Restore the original layout.tsx to reconnect.
  const rows = [{ semester: "demo" }];
  const member = null as { fullName: string } | null;


  const panelSemesters = rows.map((r) => ({
    id: r.semester,
    label: semesterLabel(r.semester),
  }));

  const currentMember = member ? { fullName: member.fullName } : null;

  return (
    <div className="flex min-h-screen flex-col">
      <header className="sticky top-0 z-50 w-full group/nav">
        <Navigation
          panelSemesters={panelSemesters}
          currentMember={currentMember}
        />
        <ScrollProgress />
      </header>

      <div className="flex-grow z-10">{children}</div>

      <Footer />
      <BackToTop />
      <CommandPalette />
    </div>
  );
}

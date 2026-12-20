import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { prisma } from "@/lib/prisma";
import PanelView from "./PanelView";
import { semesterLabel } from "@/lib/semester";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ semester: string }>;
}): Promise<Metadata> {
  const { semester: raw } = await params;
  let semester = raw;
  try {
    semester = decodeURIComponent(raw);
  } catch {}
  const label = semesterLabel(semester);
  return {
    title: `Executive Panel — ${label}`,
    description: `Meet the AUSTCAIC executive committee for ${label}.`,
  };
}

export default async function SemesterPanelPage({
  params,
}: {
  params: Promise<{ semester: string }>;
}) {
  const { semester: rawSemester } = await params;
  // Params can arrive percent-encoded (spaces, etc.) and URLs are often typed
  // in a different case, so decode and match case-insensitively.
  let semester = rawSemester;
  try {
    semester = decodeURIComponent(rawSemester);
  } catch {}
  semester = semester.trim();

  const rows = await prisma.panelMember.findMany({
    where: { semester: { equals: semester, mode: "insensitive" } },
    orderBy: [{ orderIndex: "asc" }, { name: "asc" }],
  });

  if (rows.length === 0) notFound();

  const members = rows.map((m) => ({
    id: m.id,
    name: m.name,
    role: m.role,
    wing: m.wing,
    semester: m.semester,
    image: m.imageUrl ?? "/placeholder-user.svg",
  }));

  return <PanelView semesterSlug={rows[0].semester} members={members} />;
}

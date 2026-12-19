import { PrismaClient } from "@prisma/client";

// Cached on globalThis so dev hot-reloads don't open a new pool on every reload.
const globalForPrisma = globalThis as unknown as { prisma?: PrismaClient };

/**
 * UI-preview mode: when DATABASE_URL is not set (and we are NOT in production),
 * return a stub client whose reads yield empty data so every page still renders.
 * Production always uses the real client.
 */
const usePreviewStub =
  !process.env.DATABASE_URL && process.env.NODE_ENV !== "production";

function createPreviewStub(): PrismaClient {
  console.warn(
    "[preview] DATABASE_URL not found - using the EMPTY preview database. Real data will NOT load. Check that .env is in the frontend folder, named exactly .env, then restart npm run dev.",
  );
  // Sample committee so /panel pages render in UI-preview mode.
  const SEMESTERS = ["fall-25", "spring-25"];
  const WINGS = [
    "Software Development",
    "AI & ML Wing",
    "Cybersecurity Wing",
    "CTF & AI Hackathon Wing",
  ];
  const sampleMembers = (semester: string) =>
    Array.from({ length: 8 }, (_, i) => ({
      id: `preview-${semester}-${i}`,
      name: `Sample Member ${i + 1}`,
      role: i === 0 ? "President" : i === 1 ? "Vice President" : "Associate Director",
      wing: i < 2 ? "Executive" : WINGS[i % WINGS.length],
      semester,
      imageUrl: null,
      orderIndex: i,
    }));

  const method =
    (model: string, name: string) =>
    async (args?: { where?: { semester?: string } }) => {
      if (model === "panelMember" && name === "findMany") {
        const sem = args?.where?.semester;
        if (sem) return SEMESTERS.includes(sem) ? sampleMembers(sem) : [];
        return SEMESTERS.map((semester) => ({ semester }));
      }
      if (model === "panelMember" && name === "findFirst")
        return { semester: SEMESTERS[0] };
      if (name === "count") return 0;
      if (name === "findMany" || name === "aggregate" || name === "groupBy")
        return [];
      return null; // findUnique / create / update / delete ...
    };
  const modelProxy = (model: string) =>
    new Proxy({}, { get: (_t, name) => method(model, String(name)) });
  return new Proxy({}, {
    get: (_t, model) => {
      if (model === "$transaction")
        return async (arg: unknown) => (Array.isArray(arg) ? [] : null);
      if (model === "$disconnect" || model === "$connect") return async () => {};
      if (model === "then") return undefined; // not a thenable
      return modelProxy(String(model));
    },
  }) as unknown as PrismaClient;
}

export const prisma =
  globalForPrisma.prisma ??
  (usePreviewStub
    ? createPreviewStub()
    : new PrismaClient({
        log:
          process.env.NODE_ENV === "development" ? ["warn", "error"] : ["error"],
      }));

if (process.env.NODE_ENV !== "production") globalForPrisma.prisma = prisma;

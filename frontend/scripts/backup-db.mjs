// Docker-free logical backup: dumps every table to JSON and to replayable SQL INSERTs.
// Pair with `prisma migrate diff` output for the schema half.
//
// Tables are read from the Prisma schema itself, so a newly added model is
// backed up without anyone remembering to list it here.
import { PrismaClient, Prisma } from "@prisma/client";
import { mkdirSync, writeFileSync } from "node:fs";
import { resolve } from "node:path";

const prisma = new PrismaClient();
const stamp = new Date().toISOString().replace(/[:.]/g, "-").slice(0, 19);
const outDir = resolve(process.cwd(), "..", "backups");
mkdirSync(outDir, { recursive: true });

const TABLES = Prisma.dmmf.datamodel.models.map((m) => ({
  model: m.name.charAt(0).toLowerCase() + m.name.slice(1),
  sqlTable: `"${m.dbName ?? m.name}"`,
}));

function sqlLiteral(v) {
  if (v === null || v === undefined) return "NULL";
  if (typeof v === "number") return String(v);
  if (typeof v === "boolean") return v ? "TRUE" : "FALSE";
  if (v instanceof Date) return `'${v.toISOString()}'`;
  // Json columns (audit before/after) - String() would write "[object Object]".
  if (typeof v === "object") return `'${JSON.stringify(v).replace(/'/g, "''")}'::jsonb`;
  return `'${String(v).replace(/'/g, "''")}'`;
}

const dump = {};
const sqlParts = [
  "-- AUSTCAIC logical backup",
  `-- generated ${new Date().toISOString()}`,
  "BEGIN;",
];
const counts = {};

for (const { model, sqlTable } of TABLES) {
  let rows;
  try {
    rows = await prisma[model].findMany();
  } catch (error) {
    // A model whose migration has not been deployed yet has no table.
    if (error?.code === "P2021") {
      console.warn(`skipped ${sqlTable}: table does not exist yet`);
      continue;
    }
    throw error;
  }
  dump[model] = rows;
  counts[sqlTable] = rows.length;

  sqlParts.push(`\n-- ${sqlTable} (${rows.length} rows)`);
  for (const row of rows) {
    const cols = Object.keys(row);
    sqlParts.push(
      `INSERT INTO ${sqlTable} (${cols.map((c) => `"${c}"`).join(", ")}) VALUES (${cols
        .map((c) => sqlLiteral(row[c]))
        .join(", ")});`
    );
  }
}

sqlParts.push("\nCOMMIT;");

const jsonPath = resolve(outDir, `data-${stamp}.json`);
const sqlPath = resolve(outDir, `data-${stamp}.sql`);
writeFileSync(jsonPath, JSON.stringify({ generatedAt: new Date().toISOString(), counts, data: dump }, null, 2), "utf8");
writeFileSync(sqlPath, sqlParts.join("\n"), "utf8");

console.log("ROW COUNTS:", counts);
console.log("wrote", jsonPath);
console.log("wrote", sqlPath);

await prisma.$disconnect();

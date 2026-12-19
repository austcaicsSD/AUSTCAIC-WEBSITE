import type { VideoSegment } from "@prisma/client";
import { z } from "zod";
import { parseYouTubeId } from "@/lib/youtube";

const trimmed = (v: unknown) => (typeof v === "string" ? v.trim() : v);

const blankToNull = (v: unknown) => {
  const t = trimmed(v);
  return t === "" || t === undefined ? null : t;
};

/** Display order on the public page. */
export const VIDEO_SEGMENTS = [
  "CYBERSECURITY_CTF",
  "AI_ML",
  "ACADEMIC_RESEARCH",
] as const satisfies readonly VideoSegment[];

export const VIDEO_SEGMENT_LABELS: Record<VideoSegment, string> = {
  CYBERSECURITY_CTF: "Cyber Security & CTF",
  AI_ML: "AI & ML",
  ACADEMIC_RESEARCH: "Academic Research",
};

export const videoSchema = z.object({
  url: z.preprocess(
    trimmed,
    z
      .string()
      .min(1, "Paste a YouTube link")
      .max(2048, "Link is too long")
      .refine(
        (v) => parseYouTubeId(v) !== null,
        "That is not a YouTube video link. Playlists and channels are not supported.",
      ),
  ),
  segment: z.enum(VIDEO_SEGMENTS, { message: "Pick a segment" }),
  /** Optional override. Blank means "use the title YouTube reports". */
  title: z.preprocess(
    blankToNull,
    z.string().max(300, "Title is too long").nullable(),
  ),
  orderIndex: z.coerce
    .number()
    .int("Order must be a whole number")
    .min(0, "Order cannot be negative")
    .max(9999),
});

export type VideoInput = z.infer<typeof videoSchema>;

export const VIDEO_FIELDS = ["url", "segment", "title", "orderIndex"] as const;

export type VideoField = (typeof VIDEO_FIELDS)[number];

export type VideoFormValues = Partial<Record<VideoField, string>>;

export type VideoFormState = {
  formError?: string;
  fieldErrors?: Partial<Record<VideoField | "photo", string[]>>;
  /** React resets the form after an action, so failures must repopulate it. */
  values?: VideoFormValues;
};

export function readVideoForm(formData: FormData): VideoFormValues {
  return Object.fromEntries(
    VIDEO_FIELDS.map((field) => {
      const value = formData.get(field);
      return [field, typeof value === "string" ? value : ""];
    }),
  );
}

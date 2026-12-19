import { test } from "node:test";
import assert from "node:assert/strict";
import { groupByEvent } from "./gallery.ts";

const moment = (id: string, title: string, day: string, imageUrl: string | null = `/${id}.webp`) => ({
  id,
  title,
  description: null,
  momentDate: new Date(day),
  imageUrl,
});

test("photos sharing a title in one month form one event, in input order", () => {
  const events = groupByEvent([
    moment("a", "AI Bootcamp", "2026-09-12"),
    moment("b", "Seminar", "2026-09-11"),
    moment("c", " ai  bootcamp ", "2026-09-10"),
  ]);
  assert.deepEqual(
    events.map((e) => [e.title, e.date, e.photos.map((p) => p.id)]),
    [
      ["AI Bootcamp", "September 2026", ["a", "c"]],
      ["Seminar", "September 2026", ["b"]],
    ],
  );
});

test("a recurring title stays separate across months", () => {
  const events = groupByEvent([
    moment("a", "CSE Carnival", "2026-09-01"),
    moment("b", "CSE Carnival", "2025-09-01"),
  ]);
  assert.equal(events.length, 2);
  assert.notEqual(events[0].key, events[1].key);
});

test("moments without a photo are skipped and untitled ones get a heading", () => {
  const events = groupByEvent([
    moment("a", "No photo", "2026-09-01", null),
    moment("b", "", "2026-09-01"),
  ]);
  assert.deepEqual(events.map((e) => e.title), ["Club Moments"]);
});

"use client";

import { useActionState, useEffect, useRef, useState } from "react";
import { Field, Input, Select } from "@/app/admin/_components/Field";
import { LinkButton } from "@/app/admin/_components/Button";
import { SubmitButton } from "@/app/admin/_components/SubmitButton";
import { Card } from "@/app/admin/_components/Card";
import {
  VIDEO_SEGMENTS,
  VIDEO_SEGMENT_LABELS,
  type VideoField,
  type VideoFormState,
} from "@/lib/validation/videos";
import { parseYouTubeId } from "@/lib/youtube";
import { previewVideo, type VideoPreview } from "../actions";
import { ThumbnailField } from "./ThumbnailField";

export type VideoFormValues = {
  url: string;
  segment: string;
  title: string;
  orderIndex: number;
  /** Shown as the preview until the link is changed. */
  thumbnailUrl: string | null;
  channelName: string | null;
  /** Uploaded custom thumbnail, if any. */
  imageUrl: string | null;
};

const EMPTY: VideoFormValues = {
  url: "",
  segment: "",
  title: "",
  orderIndex: 0,
  thumbnailUrl: null,
  channelName: null,
  imageUrl: null,
};

type AttemptState = VideoFormState & { attempt?: number };

type PreviewState =
  | { status: "idle" }
  | { status: "loading" }
  | { status: "done"; result: VideoPreview };

export function VideoForm({
  action,
  initial = EMPTY,
  submitLabel,
  editing = false,
}: {
  action: (state: VideoFormState, formData: FormData) => Promise<VideoFormState>;
  initial?: VideoFormValues;
  submitLabel: string;
  editing?: boolean;
}) {
  // Counting attempts lets the file picker remount after a rejected submit:
  // React clears the file input then, so its "chosen file" state must go too.
  const [state, formAction] = useActionState(
    async (prev: AttemptState, formData: FormData): Promise<AttemptState> => ({
      ...(await action(prev, formData)),
      attempt: (prev.attempt ?? 0) + 1,
    }),
    {} as AttemptState,
  );
  const attempt = state.attempt ?? 0;
  const [customThumb, setCustomThumb] = useState<{ attempt: number; url: string | null }>({
    attempt: 0,
    url: initial.imageUrl,
  });
  const shownCustom =
    customThumb.attempt === attempt ? customThumb.url : initial.imageUrl;
  const err = (field: VideoField) => state.fieldErrors?.[field]?.[0];
  // React resets the form once the action resolves, so a rejected submit has to
  // be repopulated from what the server echoed back.
  const val = (field: VideoField) =>
    state.values?.[field] ?? String(initial[field] ?? "");

  const initialId = initial.url ? parseYouTubeId(initial.url) : null;
  const [preview, setPreview] = useState<PreviewState>(
    initialId && initial.thumbnailUrl
      ? {
          status: "done",
          result: {
            ok: true,
            youtubeId: initialId,
            title: initial.title,
            channelName: initial.channelName,
            thumbnailUrl: initial.thumbnailUrl,
          },
        }
      : { status: "idle" },
  );

  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const latest = useRef(0);
  useEffect(() => () => {
    if (timer.current) clearTimeout(timer.current);
  }, []);

  function onUrlChange(value: string) {
    if (timer.current) clearTimeout(timer.current);
    const request = ++latest.current;

    if (!value.trim()) {
      setPreview({ status: "idle" });
      return;
    }
    if (!parseYouTubeId(value)) {
      setPreview({
        status: "done",
        result: { ok: false, reason: "That is not a YouTube video link yet." },
      });
      return;
    }

    setPreview({ status: "loading" });
    timer.current = setTimeout(async () => {
      let result: VideoPreview;
      try {
        result = await previewVideo(value);
      } catch {
        result = { ok: false, reason: "Preview failed. You can still save." };
      }
      // Ignore answers to links that have since been replaced.
      if (request === latest.current) setPreview({ status: "done", result });
    }, 500);
  }

  return (
    <form action={formAction} className="space-y-6">
      {state.formError && (
        <p
          role="alert"
          className="rounded-xl border border-red-100 bg-red-50 px-5 py-4 text-sm font-bold text-red-600"
        >
          {state.formError}
        </p>
      )}

      <Card className="p-6 sm:p-8">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-[1fr_20rem]">
          <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
            <div className="md:col-span-2">
              <Field
                label="YouTube link"
                htmlFor="url"
                required
                hint="Any video link works: youtube.com/watch, youtu.be, Shorts or Live."
                error={err("url")}
              >
                <Input
                  id="url"
                  name="url"
                  type="text"
                  inputMode="url"
                  autoComplete="off"
                  placeholder="https://www.youtube.com/watch?v=…"
                  defaultValue={val("url")}
                  onChange={(e) => onUrlChange(e.target.value)}
                  aria-invalid={Boolean(err("url"))}
                  aria-describedby={err("url") ? "url-error" : undefined}
                />
              </Field>
            </div>

            <Field label="Segment" htmlFor="segment" required error={err("segment")}>
              <Select
                id="segment"
                name="segment"
                defaultValue={val("segment")}
                aria-invalid={Boolean(err("segment"))}
                aria-describedby={err("segment") ? "segment-error" : undefined}
              >
                <option value="" disabled>
                  Select a segment
                </option>
                {VIDEO_SEGMENTS.map((s) => (
                  <option key={s} value={s}>
                    {VIDEO_SEGMENT_LABELS[s]}
                  </option>
                ))}
              </Select>
            </Field>

            <Field
              label="Display order"
              htmlFor="orderIndex"
              hint="Lower numbers appear first"
              error={err("orderIndex")}
            >
              <Input
                id="orderIndex"
                name="orderIndex"
                type="number"
                min={0}
                defaultValue={val("orderIndex")}
                aria-invalid={Boolean(err("orderIndex"))}
              />
            </Field>

            <div className="md:col-span-2">
              <Field
                label={editing ? "Title" : "Custom title (optional)"}
                htmlFor="title"
                hint={
                  editing
                    ? "Clear this field to re-fetch the title from YouTube."
                    : "Leave blank to use the title from YouTube."
                }
                error={err("title")}
              >
                <Input
                  id="title"
                  name="title"
                  maxLength={300}
                  defaultValue={val("title")}
                  aria-invalid={Boolean(err("title"))}
                  aria-describedby={err("title") ? "title-error" : undefined}
                />
              </Field>
            </div>
          </div>

          <PreviewPanel preview={preview} customUrl={shownCustom} />
        </div>

        <ThumbnailField
          key={attempt}
          currentUrl={initial.imageUrl}
          error={state.fieldErrors?.photo?.[0]}
          onChange={(url) => setCustomThumb({ attempt, url })}
        />
      </Card>

      <div className="flex justify-end gap-3">
        <LinkButton href="/admin/videos" variant="secondary">
          Cancel
        </LinkButton>
        <SubmitButton pendingLabel="Fetching from YouTube…">{submitLabel}</SubmitButton>
      </div>
    </form>
  );
}

function PreviewPanel({
  preview,
  customUrl,
}: {
  preview: PreviewState;
  customUrl: string | null;
}) {
  return (
    <div aria-live="polite">
      <p className="mb-1.5 text-sm font-bold text-gray-900">Preview</p>
      <div className="overflow-hidden rounded-2xl border border-gray-200 bg-white/60">
        <div className="relative aspect-video bg-gradient-to-br from-slate-900 to-indigo-950">
          {customUrl ? (
            <>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={customUrl}
                alt=""
                className="absolute inset-0 h-full w-full object-cover"
              />
              <span className="absolute left-2 top-2 rounded-full bg-gray-950/70 px-2 py-0.5 text-[10px] font-black uppercase tracking-wider text-white">
                Custom
              </span>
            </>
          ) : preview.status === "loading" ? (
            <div className="skeleton absolute inset-0 !bg-slate-800" />
          ) : null}
          {!customUrl && preview.status === "done" && preview.result.ok && (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={preview.result.thumbnailUrl}
              alt=""
              className="absolute inset-0 h-full w-full object-cover"
            />
          )}
          {!customUrl &&
            (preview.status === "idle" ||
              (preview.status === "done" && !preview.result.ok)) && (
            <div className="absolute inset-0 flex items-center justify-center">
              <span className="flex h-12 w-12 items-center justify-center rounded-full bg-white/10 text-white/60">
                <svg className="ml-0.5 h-5 w-5" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path d="M8 5v14l11-7z" />
                </svg>
              </span>
            </div>
          )}
        </div>
        <div className="min-h-[5.5rem] p-4">
          {preview.status === "idle" && (
            <p className="text-xs font-medium text-gray-500">
              Paste a link to see the thumbnail and title that will appear on the site.
            </p>
          )}
          {preview.status === "loading" && (
            <div className="space-y-2">
              <div className="skeleton h-4 w-full rounded" />
              <div className="skeleton h-3 w-1/2 rounded" />
            </div>
          )}
          {preview.status === "done" &&
            (preview.result.ok ? (
              <>
                <p className="line-clamp-2 text-sm font-black leading-snug tracking-tight text-gray-950">
                  {preview.result.title}
                </p>
                {preview.result.channelName && (
                  <p className="mt-1 text-xs font-bold text-gray-500">
                    {preview.result.channelName}
                  </p>
                )}
              </>
            ) : (
              <p className="text-xs font-bold text-amber-700">{preview.result.reason}</p>
            ))}
        </div>
      </div>
    </div>
  );
}

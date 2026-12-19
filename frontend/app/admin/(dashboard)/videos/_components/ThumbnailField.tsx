"use client";

import { useEffect, useRef, useState } from "react";
import { Button } from "@/app/admin/_components/Button";
import { MAX_UPLOAD_BYTES } from "@/lib/storage/image-validation";

/**
 * Optional custom thumbnail. Reports what should be shown to the parent so the
 * form's live preview can use it: an object URL for a newly picked file, the
 * stored upload, or null to fall back to YouTube's own thumbnail.
 */
export function ThumbnailField({
  currentUrl,
  error,
  onChange,
}: {
  currentUrl: string | null;
  error?: string;
  onChange: (shownUrl: string | null) => void;
}) {
  const inputRef = useRef<HTMLInputElement>(null);
  const [preview, setPreview] = useState<string | null>(null);
  const [fileName, setFileName] = useState<string | null>(null);
  const [removing, setRemoving] = useState(false);

  useEffect(() => () => {
    if (preview) URL.revokeObjectURL(preview);
  }, [preview]);

  const pick = (file: File | null) => {
    const next = file ? URL.createObjectURL(file) : null;
    setPreview(next);
    setFileName(file?.name ?? null);
    if (file) setRemoving(false);
    onChange(next ?? currentUrl);
  };

  const clearChoice = () => {
    if (inputRef.current) inputRef.current.value = "";
    pick(null);
  };

  return (
    <div className="mt-8 border-t border-gray-200/70 pt-8">
      <p className="text-sm font-black tracking-tight text-gray-950">
        Custom thumbnail <span className="font-bold text-gray-400">(optional)</span>
      </p>
      <p className="mb-4 mt-1 text-xs text-gray-500">
        Leave empty to use YouTube&apos;s thumbnail. A 16:9 image (e.g. 1280×720)
        fits the cards best.
      </p>

      <div className="space-y-2">
        <input
          ref={inputRef}
          id="photo"
          name="photo"
          type="file"
          accept="image/jpeg,image/png,image/webp"
          aria-invalid={Boolean(error)}
          aria-describedby={error ? "photo-error" : undefined}
          onChange={(e) => pick(e.target.files?.[0] ?? null)}
          className="block w-full text-sm font-medium text-gray-600 file:mr-3 file:rounded-xl file:border-0 file:bg-gradient-to-r file:from-brandBlue file:to-brandPurple file:px-5 file:py-2.5 file:text-sm file:font-bold file:text-white hover:file:opacity-90"
        />

        <p className="text-xs text-gray-500">
          JPEG, PNG or WebP, up to {Math.round(MAX_UPLOAD_BYTES / 1024 / 1024)} MB.
          Resized and converted to WebP on upload.
        </p>

        <div className="flex flex-wrap items-center gap-3">
          {fileName && (
            <>
              <span className="text-xs font-bold text-gray-900">{fileName}</span>
              <Button type="button" variant="ghost" size="sm" onClick={clearChoice}>
                Undo
              </Button>
            </>
          )}

          {currentUrl && !fileName && (
            <label className="flex items-center gap-2 text-sm font-bold text-gray-700">
              <input
                type="checkbox"
                name="removePhoto"
                checked={removing}
                onChange={(e) => {
                  setRemoving(e.target.checked);
                  onChange(e.target.checked ? null : currentUrl);
                }}
                className="h-4 w-4 rounded border-gray-300"
              />
              Remove custom thumbnail (use YouTube&apos;s)
            </label>
          )}
        </div>
      </div>

      {error && (
        <p id="photo-error" className="mt-3 text-xs font-bold text-red-600">
          {error}
        </p>
      )}
    </div>
  );
}

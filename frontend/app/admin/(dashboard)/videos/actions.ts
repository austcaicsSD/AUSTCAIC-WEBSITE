"use server";

import { z } from "zod";
import { randomUUID } from "node:crypto";
import { Prisma } from "@prisma/client";
import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";
import { prisma } from "@/lib/prisma";
import { requireAdmin } from "@/lib/auth/require-admin";
import { writeAuditLog } from "@/lib/audit";
import { fetchYouTubeMetadata } from "@/lib/youtube-oembed";
import { uploadVideoImage, deleteVideoImage } from "@/lib/storage/video-images";
import {
  parseYouTubeId,
  youTubeThumbnailUrl,
  youTubeWatchUrl,
} from "@/lib/youtube";
import {
  videoSchema,
  readVideoForm,
  VIDEO_SEGMENT_LABELS,
  type VideoFormState,
} from "@/lib/validation/videos";
import type { VideoSegment } from "@prisma/client";

// /resources renders dynamically under the (site) layout; revalidating it as
// well costs nothing and keeps it correct if that ever changes.
function revalidateVideos() {
  revalidatePath("/admin/videos");
  revalidatePath("/resources");
}

function selectedPhoto(formData: FormData): File | null {
  const photo = formData.get("photo");
  return photo instanceof File && photo.size > 0 ? photo : null;
}

function duplicateMessage(segment: VideoSegment) {
  return `This video is already listed under ${VIDEO_SEGMENT_LABELS[segment]}.`;
}

function isUniqueViolation(error: unknown) {
  return (
    error instanceof Prisma.PrismaClientKnownRequestError &&
    error.code === "P2002"
  );
}

export type VideoPreview =
  | {
      ok: true;
      youtubeId: string;
      title: string;
      channelName: string | null;
      thumbnailUrl: string;
    }
  | { ok: false; reason: string };

/** Live preview for the admin form. Read-only, but still admin-gated. */
export async function previewVideo(url: string): Promise<VideoPreview> {
  await requireAdmin();

  const youtubeId = parseYouTubeId(String(url ?? "").slice(0, 2048));
  if (!youtubeId) {
    return { ok: false, reason: "That is not a YouTube video link." };
  }

  const lookup = await fetchYouTubeMetadata(youtubeId);
  if (!lookup.ok) return { ok: false, reason: lookup.reason };

  return { ok: true, youtubeId, ...lookup.data };
}

export async function createVideo(
  _prev: VideoFormState,
  formData: FormData,
): Promise<VideoFormState> {
  const admin = await requireAdmin();

  const values = readVideoForm(formData);
  const parsed = videoSchema.safeParse(values);
  if (!parsed.success) {
    return { fieldErrors: z.flattenError(parsed.error).fieldErrors, values };
  }

  const youtubeId = parseYouTubeId(parsed.data.url)!;
  const { segment } = parsed.data;

  const existing = await prisma.resourceVideo.findUnique({
    where: { segment_youtubeId: { segment, youtubeId } },
    select: { id: true },
  });
  if (existing) {
    return { fieldErrors: { url: [duplicateMessage(segment)] }, values };
  }

  const lookup = await fetchYouTubeMetadata(youtubeId);
  // A typed title lets a video be saved even when YouTube will not describe it.
  if (!lookup.ok && !parsed.data.title) {
    return { fieldErrors: { url: [lookup.reason] }, values };
  }

  // The storage path is derived from the row id, so the id is generated up
  // front and the thumbnail stored before the row exists. A failed insert then
  // only leaves an orphan object, which is cleaned up below.
  const id = randomUUID();
  let image: { path: string; publicUrl: string } | null = null;

  const photo = selectedPhoto(formData);
  if (photo) {
    const upload = await uploadVideoImage({ file: photo, videoId: id });
    if (!upload.ok) {
      return { fieldErrors: { photo: [upload.reason] }, values };
    }
    image = { path: upload.path, publicUrl: upload.publicUrl };
  }

  try {
    await prisma.$transaction(async (tx) => {
      const video = await tx.resourceVideo.create({
        data: {
          id,
          imageUrl: image?.publicUrl ?? null,
          imagePath: image?.path ?? null,
          youtubeId,
          url: youTubeWatchUrl(youtubeId),
          title: parsed.data.title ?? (lookup.ok ? lookup.data.title : ""),
          channelName: lookup.ok ? lookup.data.channelName : null,
          thumbnailUrl: youTubeThumbnailUrl(youtubeId),
          segment,
          orderIndex: parsed.data.orderIndex,
        },
      });
      await writeAuditLog(tx, {
        actor: admin,
        action: "video.create",
        entityType: "ResourceVideo",
        entityId: video.id,
        after: video,
      });
    });
  } catch (error) {
    await deleteVideoImage(image?.path ?? null);
    // Two admins adding the same link at once: the unique index decides.
    if (isUniqueViolation(error)) {
      return { fieldErrors: { url: [duplicateMessage(segment)] }, values };
    }
    throw error;
  }

  revalidateVideos();
  redirect("/admin/videos");
}

export async function updateVideo(
  id: string,
  _prev: VideoFormState,
  formData: FormData,
): Promise<VideoFormState> {
  const admin = await requireAdmin();

  const values = readVideoForm(formData);
  const parsed = videoSchema.safeParse(values);
  if (!parsed.success) {
    return { fieldErrors: z.flattenError(parsed.error).fieldErrors, values };
  }

  const before = await prisma.resourceVideo.findUnique({ where: { id } });
  if (!before) return { formError: "That video no longer exists.", values };

  const youtubeId = parseYouTubeId(parsed.data.url)!;
  const { segment } = parsed.data;
  const videoChanged = youtubeId !== before.youtubeId;

  if (videoChanged || segment !== before.segment) {
    const clash = await prisma.resourceVideo.findUnique({
      where: { segment_youtubeId: { segment, youtubeId } },
      select: { id: true },
    });
    if (clash && clash.id !== id) {
      return { fieldErrors: { url: [duplicateMessage(segment)] }, values };
    }
  }

  // The form is prefilled with the stored title. If the link now points at a
  // different video and that title was left untouched, it belongs to the old
  // video - fetch the new one's instead. A blank title also means "refetch".
  const typedTitle =
    parsed.data.title && !(videoChanged && parsed.data.title === before.title)
      ? parsed.data.title
      : null;

  let title = typedTitle ?? before.title;
  let channelName = before.channelName;

  if (videoChanged || !typedTitle) {
    const lookup = await fetchYouTubeMetadata(youtubeId);
    if (lookup.ok) {
      title = typedTitle ?? lookup.data.title;
      channelName = lookup.data.channelName;
    } else if (!typedTitle) {
      return { fieldErrors: { url: [lookup.reason] }, values };
    } else {
      channelName = null;
    }
  }

  // Upload first, write second, delete the old object last: a failure at any
  // step leaves the video with a thumbnail that still resolves.
  let image: { path: string | null; publicUrl: string | null } = {
    path: before.imagePath,
    publicUrl: before.imageUrl,
  };
  let uploadedPath: string | null = null;

  const photo = selectedPhoto(formData);
  if (photo) {
    const upload = await uploadVideoImage({ file: photo, videoId: id });
    if (!upload.ok) {
      return { fieldErrors: { photo: [upload.reason] }, values };
    }
    uploadedPath = upload.path;
    image = { path: upload.path, publicUrl: upload.publicUrl };
  } else if (formData.get("removePhoto") === "on") {
    image = { path: null, publicUrl: null };
  }

  try {
    await prisma.$transaction(async (tx) => {
      const video = await tx.resourceVideo.update({
        where: { id },
        data: {
          youtubeId,
          url: youTubeWatchUrl(youtubeId),
          title,
          channelName,
          thumbnailUrl: youTubeThumbnailUrl(youtubeId),
          imageUrl: image.publicUrl,
          imagePath: image.path,
          segment,
          orderIndex: parsed.data.orderIndex,
        },
      });
      await writeAuditLog(tx, {
        actor: admin,
        action: "video.update",
        entityType: "ResourceVideo",
        entityId: id,
        before,
        after: video,
      });
    });
  } catch (error) {
    await deleteVideoImage(uploadedPath);
    if (isUniqueViolation(error)) {
      return { fieldErrors: { url: [duplicateMessage(segment)] }, values };
    }
    throw error;
  }

  if (before.imagePath && before.imagePath !== image.path) {
    await deleteVideoImage(before.imagePath);
  }

  revalidateVideos();
  redirect("/admin/videos");
}

export async function deleteVideo(id: string): Promise<void> {
  const admin = await requireAdmin();

  const before = await prisma.resourceVideo.findUnique({ where: { id } });
  if (!before) return;

  await prisma.$transaction(async (tx) => {
    await tx.resourceVideo.delete({ where: { id } });
    await writeAuditLog(tx, {
      actor: admin,
      action: "video.delete",
      entityType: "ResourceVideo",
      entityId: id,
      before,
    });
  });

  // After the row is gone: a failure here leaves an unreferenced object, not a
  // video whose thumbnail has vanished.
  await deleteVideoImage(before.imagePath);

  revalidateVideos();
}

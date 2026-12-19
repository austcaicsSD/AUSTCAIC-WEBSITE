import "server-only";
import { youTubeThumbnailUrl, youTubeWatchUrl } from "@/lib/youtube";

export type YouTubeMetadata = {
  title: string;
  channelName: string | null;
  thumbnailUrl: string;
};

export type YouTubeLookup =
  | { ok: true; data: YouTubeMetadata }
  | { ok: false; reason: string };

/**
 * Title and channel via YouTube's public oEmbed endpoint - no API key needed.
 * The thumbnail is always built from the id rather than trusted from the
 * response, so only i.ytimg.com URLs are ever stored and rendered.
 */
export async function fetchYouTubeMetadata(id: string): Promise<YouTubeLookup> {
  const endpoint = new URL("https://www.youtube.com/oembed");
  endpoint.searchParams.set("url", youTubeWatchUrl(id));
  endpoint.searchParams.set("format", "json");

  let response: Response;
  try {
    response = await fetch(endpoint, {
      cache: "no-store",
      signal: AbortSignal.timeout(8000),
    });
  } catch {
    return {
      ok: false,
      reason: "Could not reach YouTube. Try again, or type the title yourself.",
    };
  }

  if (response.status === 404 || response.status === 400) {
    return {
      ok: false,
      reason: "YouTube says this video does not exist or is private.",
    };
  }
  if (response.status === 401 || response.status === 403) {
    return {
      ok: false,
      reason:
        "YouTube will not share this video's details (embedding is disabled). Type the title yourself.",
    };
  }
  if (!response.ok) {
    return {
      ok: false,
      reason: `YouTube returned an error (${response.status}). Try again, or type the title yourself.`,
    };
  }

  let body: unknown;
  try {
    body = await response.json();
  } catch {
    return { ok: false, reason: "YouTube sent an unreadable response." };
  }

  const record = (body ?? {}) as Record<string, unknown>;
  const title = typeof record.title === "string" ? record.title.trim() : "";
  const author =
    typeof record.author_name === "string" ? record.author_name.trim() : "";

  if (!title) {
    return { ok: false, reason: "YouTube did not return a title. Type it yourself." };
  }

  return {
    ok: true,
    data: {
      title: title.slice(0, 300),
      channelName: author ? author.slice(0, 160) : null,
      thumbnailUrl: youTubeThumbnailUrl(id),
    },
  };
}

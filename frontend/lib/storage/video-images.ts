import "server-only";
import { createImageStore } from "./image-store";

// Cards render 16:9 at up to ~400px wide; 1280 keeps retina screens sharp.
const store = createImageStore({
  bucket: "video-thumbnails",
  maxEdge: 1280,
  purpose: "video thumbnail",
});

export const uploadVideoImage = (input: { file: File; videoId: string }) =>
  store.upload({ file: input.file, id: input.videoId });

export const deleteVideoImage = store.remove;

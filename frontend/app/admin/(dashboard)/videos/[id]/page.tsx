import { notFound } from "next/navigation";
import { prisma } from "@/lib/prisma";
import { PageHeader } from "../../../_components/PageHeader";
import { VideoForm } from "../_components/VideoForm";
import { updateVideo } from "../actions";

export default async function EditVideoPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;

  const video = await prisma.resourceVideo.findUnique({ where: { id } });
  if (!video) notFound();

  return (
    <>
      <PageHeader title="Edit video" description={video.title} />
      <VideoForm
        action={updateVideo.bind(null, video.id)}
        submitLabel="Save changes"
        editing
        initial={{
          url: video.url,
          segment: video.segment,
          title: video.title,
          orderIndex: video.orderIndex,
          thumbnailUrl: video.thumbnailUrl,
          channelName: video.channelName,
          imageUrl: video.imageUrl,
        }}
      />
    </>
  );
}

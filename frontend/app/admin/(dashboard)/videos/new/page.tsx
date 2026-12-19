import { PageHeader } from "../../../_components/PageHeader";
import { VideoForm } from "../_components/VideoForm";
import { createVideo } from "../actions";

export default async function NewVideoPage() {
  return (
    <>
      <PageHeader
        title="Add video"
        description="Paste a YouTube link. The title and thumbnail are fetched automatically."
      />
      <VideoForm action={createVideo} submitLabel="Add video" />
    </>
  );
}

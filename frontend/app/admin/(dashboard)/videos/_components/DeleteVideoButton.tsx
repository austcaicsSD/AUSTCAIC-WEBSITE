"use client";

import { useState, useTransition } from "react";
import { Button } from "@/app/admin/_components/Button";
import { ConfirmDialog } from "@/app/admin/_components/ConfirmDialog";
import { deleteVideo } from "../actions";

export function DeleteVideoButton({
  id,
  title,
}: {
  id: string;
  title: string;
}) {
  const [confirming, setConfirming] = useState(false);
  const [pending, startTransition] = useTransition();

  return (
    <>
      <Button variant="ghost" size="sm" onClick={() => setConfirming(true)}>
        Delete
      </Button>

      {confirming && (
        <ConfirmDialog
          title="Remove video"
          description={`This removes "${title}" from the Resources page. The video itself stays on YouTube.`}
          confirmWord="DELETE"
          pending={pending}
          onCancel={() => setConfirming(false)}
          onConfirm={() =>
            startTransition(async () => {
              await deleteVideo(id);
              setConfirming(false);
            })
          }
        />
      )}
    </>
  );
}

"use client";

import { useState } from "react";

import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { appToast } from "@/lib/toast";
import { useRouter } from "next/navigation";

type ApplicationNotesProps = {
  applicationId: string;
  initialNotes: string;
};

export default function ApplicationNotes({
  applicationId,
  initialNotes,
}: ApplicationNotesProps) {
  const [notes, setNotes] = useState(initialNotes);
  const [saving, setSaving] = useState(false);

  const hasChanges = notes !== initialNotes;
  const router = useRouter();

  async function handleSave() {
    try {
      setSaving(true);

      const res = await fetch(
        `/api/applications/${applicationId}/notes`,
        {
          method: "PATCH",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            notes,
          }),
        }
      );

      const data = await res.json();

      if (!res.ok) {
        throw new Error(
          data.message || "Something went wrong."
        );
      }

      appToast.success("Notes updated successfully.");

      // update baseline so Save becomes disabled again
      setNotes(data.notes);
      router.refresh();
    } catch (error) {
      appToast.error(
        error instanceof Error
          ? error.message
          : "Failed to update notes."
      );
    } finally {
      setSaving(false);
    }
  }

  return (
    <div className="space-y-4">
      <Textarea
        value={notes}
        onChange={(e) =>
          setNotes(e.target.value)
        }
        placeholder="Add your notes about this application..."
        maxLength={1000}
        rows={8}
      />

      <div className="flex items-center justify-between">
        <p className="text-sm text-muted-foreground">
          {notes.length}/1000 characters
        </p>

        <Button
          onClick={handleSave}
          disabled={!hasChanges || saving}
        >
          {saving ? "Saving..." : "Save Notes"}
        </Button>
      </div>
    </div>
  );
}
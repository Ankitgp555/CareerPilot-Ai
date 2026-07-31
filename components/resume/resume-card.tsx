import Link from "next/link";
import { Button } from "@/components/ui/button";
import type { Resume } from "./resume-list";

type ResumeCardProps = {
  resume: Resume;
  onDelete: (id: string) => Promise<void>;
  onSetActive: (id: string) => Promise<void>;
};
export default function ResumeCard({
  resume,
  onDelete,
  onSetActive,
}: ResumeCardProps) {

    async function handleDelete() {
        const confirmed = window.confirm(
            "Are you sure you want to delete this resume?"
        );

        if (!confirmed) return;

        await onDelete(resume._id);
    }

    async function handleSetActive() {
        await onSetActive(resume._id);
    }

  return (
    <div className="rounded-lg border p-5">
      <div className="flex items-center justify-between">
        <div>
          <h3 className="font-semibold">
            {resume.originalFileName}
          </h3>

          <p className="text-sm text-muted-foreground">
            Uploaded{" "}
            {new Date(
              resume.uploadedAt
            ).toLocaleDateString()}
          </p>
        </div>

        {resume.isActive && (
          <span className="rounded-full bg-green-600 px-3 py-1 text-xs text-white">
            Active
          </span>
        )}
      </div>

      <div className="mt-4 flex gap-3">
              <Link href={`/dashboard/resume/${resume._id}`}>
                  <Button variant="outline">
                      View
                  </Button>
              </Link>

        {!resume.isActive && (
          <Button
            size="sm"
            onClick={handleSetActive}
          >
            Set Active
          </Button>
        )}

              <Button
                  variant="destructive"
                  onClick={handleDelete}
              >
                  Delete
              </Button>
      </div>
    </div>
  );
}
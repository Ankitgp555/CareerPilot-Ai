"use client";

import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";

import { useState } from "react";

import ResumeSelectorDialog from "@/components/resume/resume-selector-dialog";
import { appToast } from "@/lib/toast";

type ApplyButtonProps = {
  jobId: string;
  applyUrl: string;
  hasApplied: boolean;
  isLoggedIn: boolean;
};

export default function ApplyButton({
  jobId,
  applyUrl,
  hasApplied,
  isLoggedIn,
}: ApplyButtonProps) {
  const router = useRouter();

  const [dialogOpen, setDialogOpen] = useState(false);

  async function handleApply() {
    // Public user → just open employer website
    if (!isLoggedIn) {
      window.open(applyUrl, "_blank");
      return;
    }

    // Already applied
    if (hasApplied) {
      return;
    }

    // Ask user to choose resume
    setDialogOpen(true);

  }

  async function handleResumeApply(
    resumeId: string
  ) {
    try {
      const response = await fetch(
        "/api/applications",
        {
          method: "POST",
          headers: {
            "Content-Type":
              "application/json",
          },
          body: JSON.stringify({
            jobId,
            resumeId,
          }),
        }
      );

      const data = await response.json();

      if (!response.ok) {
        appToast.success(data.message);
        return;
      }

      window.open(applyUrl, "_blank");

      router.refresh();

    } catch (error) {
      console.error(error);

      appToast.error("Something went wrong.");
    }
  }

  return (
    <>
      <Button
        onClick={handleApply}
        disabled={isLoggedIn && hasApplied}
      >
        {isLoggedIn
          ? hasApplied
            ? "Applied ✓"
            : "Apply Now"
          : "Apply Now"}
      </Button>

      <ResumeSelectorDialog
        open={dialogOpen}
        onOpenChange={setDialogOpen}
        onApply={handleResumeApply}
      />
    </>
  );
}
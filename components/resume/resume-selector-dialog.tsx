"use client";

import { useEffect, useState } from "react";

import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";

import { Button } from "@/components/ui/button";

import {
  RadioGroup,
  RadioGroupItem,
} from "@/components/ui/radio-group";

import { Label } from "@/components/ui/label";
import { appToast } from "@/lib/toast";

type Resume = {
  _id: string;
  originalFileName: string;
  isActive: boolean;
};

type ResumeSelectorDialogProps = {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onApply: (resumeId: string) => Promise<void>;
};

export default function ResumeSelectorDialog({
  open,
  onOpenChange,
  onApply,
}: ResumeSelectorDialogProps) {
  const [resumes, setResumes] = useState<Resume[]>([]);
  const [selectedResume, setSelectedResume] = useState("");
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (!open) return;

    async function loadResumes() {
      try {
        const response = await fetch("/api/resume/my", {
          cache: "no-store",
        });

        const data = await response.json();

        setResumes(data);

        const activeResume = data.find(
          (resume: Resume) => resume.isActive
        );

        if (activeResume) {
          setSelectedResume(activeResume._id);
        }
      } catch (error) {
        console.error(error);
      }
    }

    loadResumes();
  }, [open]);

  async function handleApply() {
    if (!selectedResume) {
      appToast.info("Failed to update profile.");
      return;
    }

    try {
      setLoading(true);

      await onApply(selectedResume);

      onOpenChange(false);
    } finally {
      setLoading(false);
    }
  }

  return (
    <Dialog
      open={open}
      onOpenChange={onOpenChange}
    >
      <DialogContent className="sm:max-w-lg">
        <DialogHeader>
          <DialogTitle>
            Select Resume
          </DialogTitle>

          <DialogDescription>
            Choose the resume you want to use for this application.
          </DialogDescription>
        </DialogHeader>

        <RadioGroup
          value={selectedResume}
          onValueChange={setSelectedResume}
          className="space-y-3"
        >
          {resumes.map((resume) => (
            <div
              key={resume._id}
              className="flex items-center space-x-3 rounded-lg border p-4"
            >
              <RadioGroupItem
                value={resume._id}
                id={resume._id}
              />

              <Label
                htmlFor={resume._id}
                className="flex-1 cursor-pointer"
              >
                <div className="font-medium">
                  {resume.originalFileName}
                </div>

                {resume.isActive && (
                  <div className="text-sm text-green-600">
                    Active Resume
                  </div>
                )}
              </Label>
            </div>
          ))}
        </RadioGroup>

        <DialogFooter>
          <Button
            variant="outline"
            onClick={() => onOpenChange(false)}
          >
            Cancel
          </Button>

          <Button
            onClick={handleApply}
            disabled={loading}
          >
            {loading ? "Applying..." : "Apply"}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
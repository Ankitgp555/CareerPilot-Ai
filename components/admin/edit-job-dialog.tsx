"use client";

import { useEffect, useState } from "react";

import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";

import { Button } from "@/components/ui/button";

import JobForm from "./job-form";

import {
  getJobById,
  updateJob,
} from "@/lib/services/admin-job.service";

type Props = {
  jobId: string;
  onUpdated: () => Promise<void>;
};

export default function EditJobDialog({
  jobId,
  onUpdated,
}: Props) {
  const [open, setOpen] = useState(false);

  const [job, setJob] = useState<any>(null);

  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (!open) return;

    async function fetchJob() {
      try {
        setLoading(true);

        const data = await getJobById(jobId);

        setJob(data);
      } catch (error) {
        console.error(error);
      } finally {
        setLoading(false);
      }
    }

    fetchJob();
  }, [open, jobId]);

  async function handleSubmit(data: any) {
    const payload = {
      ...data,

      requirements: data.requirements
        .split("\n")
        .map((item: string) => item.trim())
        .filter(Boolean),

      skills: data.skills
        .split("\n")
        .map((item: string) => item.trim())
        .filter(Boolean),
    };

    try {
      await updateJob(jobId, payload);

      await onUpdated();

      setOpen(false);
    } catch (error) {
      console.error(error);
    }
  }

  return (
    <Dialog
      open={open}
      onOpenChange={setOpen}
    >
      <DialogTrigger
        className="inline-flex items-center justify-center rounded-md border px-3 py-2 text-sm"
      >
        Edit
      </DialogTrigger>

      <DialogContent className="sm:max-w-2xl">
        <DialogHeader>
          <DialogTitle>Edit Job</DialogTitle>
        </DialogHeader>

        {loading ? (
          <p>Loading...</p>
        ) : (
          job && (
            <div className="max-h-[70vh] overflow-y-auto pr-2">
              <JobForm
                defaultValues={job}
                onSubmit={handleSubmit}
              />
            </div>
          )
        )}
      </DialogContent>
    </Dialog>
  );
}
"use client";

import { useState } from "react";
import { createJob } from "@/lib/services/admin-job.service";

import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";

import JobForm from "./job-form";

export default function AddJobDialog() {
  const [open, setOpen] = useState(false);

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
      await createJob(payload);

      console.log("Job created successfully");

      setOpen(false);
    } catch (error) {
      console.error(error);
    }
  }

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger className="inline-flex items-center justify-center rounded-md bg-black px-4 py-2 text-sm font-medium text-white">
        + Add Job
      </DialogTrigger>

      <DialogContent className="sm:max-w-2xl">
        <DialogHeader>
          <DialogTitle>Add New Job</DialogTitle>
        </DialogHeader>

        <div className="max-h-[70vh] overflow-y-auto pr-2">
          <JobForm onSubmit={handleSubmit} />
        </div>
      </DialogContent>
    </Dialog>
  );
}
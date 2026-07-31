import { notFound } from "next/navigation";

import { connectDB } from "@/lib/db/mongoose";
import { getCurrentUserFromCookies } from "@/lib/auth/get-current-user-server";

import JobPosting from "@/models/JobPosting";
import Application from "@/models/Application";

export async function getJobDetails(id: string) {
  await connectDB();

  const job = await JobPosting.findById(id).lean();

  if (!job) {
    notFound();
  }

  const user = await getCurrentUserFromCookies();

  let hasApplied = false;

  if (user) {
    hasApplied = !!(
      await Application.exists({
        userId: user._id,
        jobId: job._id,
      })
    );
  }

  return {
    job,
    user,
    hasApplied,
  };
}
import { JobPosting } from "@/types/job-posting";

export async function getJobs(): Promise<JobPosting[]> {
  const response = await fetch("/api/jobs");

  if (!response.ok) {
    throw new Error("Failed to fetch jobs");
  }

  const data = await response.json();

  return data.jobs;
}

export async function getJob(id: string): Promise<JobPosting> {
  const response = await fetch(`/api/jobs/${id}`);

  if (!response.ok) {
    throw new Error("Failed to fetch job");
  }

  return response.json();
}
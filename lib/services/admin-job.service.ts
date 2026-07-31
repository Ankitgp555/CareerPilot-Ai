import { JobPosting } from "@/types/job-posting";

export async function getAdminJobs(): Promise<JobPosting[]> {
  const response = await fetch("/api/jobs", {
    credentials: "include",
  });

  if (!response.ok) {
    throw new Error("Failed to fetch jobs");
  }

  const data = await response.json();

  return data.jobs;
}

export async function createJob(data: unknown) {
  const response = await fetch("/api/admin/jobs", {
    method: "POST",
    credentials: "include",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(data),
  });

  if (!response.ok) {
    const error = await response.json();
    throw new Error(error.message || "Failed to create job");
  }

  return response.json();
}

export async function deleteJob(id: string) {
  const response = await fetch(`/api/admin/jobs/${id}`, {
    method: "DELETE",
    credentials: "include",
  });

  if (!response.ok) {
    const error = await response.json();

    throw new Error(error.message || "Failed to delete job");
  }

  return response.json();
}

export async function getJobById(id: string) {
  const response = await fetch(`/api/admin/jobs/${id}`, {
    credentials: "include",
  });

  if (!response.ok) {
    throw new Error("Failed to fetch job");
  }

  return response.json();
}

export async function updateJob(id: string, data: unknown) {
  const response = await fetch(`/api/admin/jobs/${id}`, {
    method: "PUT",
    credentials: "include",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(data),
  });

  if (!response.ok) {
    const error = await response.json();

    throw new Error(error.message || "Failed to update job");
  }

  return response.json();
}
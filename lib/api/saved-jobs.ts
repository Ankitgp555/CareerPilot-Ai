export async function saveJob(jobId: string) {
  const response = await fetch("/api/saved-jobs", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      jobId,
    }),
  });

  return response.json();
}

export async function deleteSavedJob(jobId: string) {
  const response = await fetch(
    `/api/saved-jobs/${jobId}`,
    {
      method: "DELETE",
    }
  );

  return response.json();
}

export async function getSavedJobs() {
  const response = await fetch("/api/saved-jobs");

  return response.json();
}
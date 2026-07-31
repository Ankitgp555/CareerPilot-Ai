"use client";

import { useEffect, useState } from "react";
import { JobPosting } from "@/types/job-posting";
import { getAdminJobs } from "@/lib/services/admin-job.service";

export function useAdminJobs() {
  const [jobs, setJobs] = useState<JobPosting[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  async function fetchJobs() {
    try {
      setLoading(true);

      const data = await getAdminJobs();

      setJobs(data);
    } catch (error) {
      console.error(error);
      setError("Failed to load jobs.");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    fetchJobs();
  }, []);

  return {
    jobs,
    loading,
    error,
    refetch: fetchJobs,
  };
}
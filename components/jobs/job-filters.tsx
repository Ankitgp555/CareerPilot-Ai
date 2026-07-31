"use client";

import { useRouter, useSearchParams } from "next/navigation";
import { useState } from "react";

export default function JobFilters() {
  const router = useRouter();
  const searchParams = useSearchParams();

  const [search, setSearch] = useState(searchParams.get("search") ?? "");
  const [location, setLocation] = useState(searchParams.get("location") ?? "");
  const [jobType, setJobType] = useState(searchParams.get("jobType") ?? "");

  function applyFilters() {
    const params = new URLSearchParams();

    if (search) params.set("search", search);
    if (location) params.set("location", location);
    if (jobType) params.set("jobType", jobType);

    router.push(`/dashboard/jobs?${params.toString()}`);
  }

  function clearFilters() {
    setSearch("");
    setLocation("");
    setJobType("");

    router.push("/jobs");
  }

  return (
    <div className="mb-8 rounded-xl border p-6">
      <div className="grid gap-4 md:grid-cols-4">

        <input
          className="rounded-md border px-3 py-2"
          placeholder="Search..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        <input
          className="rounded-md border px-3 py-2"
          placeholder="Location"
          value={location}
          onChange={(e) => setLocation(e.target.value)}
        />

        <select
          className="rounded-md border px-3 py-2"
          value={jobType}
          onChange={(e) => setJobType(e.target.value)}
        >
          <option value="">All Types</option>
          <option value="Full-Time">Full-Time</option>
          <option value="Part-Time">Part-Time</option>
          <option value="Internship">Internship</option>
          <option value="Remote">Remote</option>
        </select>

        <div className="flex gap-2">
          <button
            onClick={applyFilters}
            className="rounded-md bg-primary px-4 py-2 text-primary-foreground"
          >
            Search
          </button>

          <button
            onClick={clearFilters}
            className="rounded-md border px-4 py-2"
          >
            Clear
          </button>
        </div>

      </div>
    </div>
  );
}
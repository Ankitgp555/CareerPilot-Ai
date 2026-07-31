"use client";

import { useEffect, useState } from "react";

import ResumeCard from "./resume-card";

import {
  deleteResume,
  setActiveResume,
} from "@/lib/services/resume.service";
import { appToast } from "@/lib/toast";
import { useRouter } from "next/navigation";

export type Resume = {
  _id: string;
  originalFileName: string;
  uploadedAt: string;
  isActive: boolean;
};


export default function ResumeList() {
  const [resumes, setResumes] = useState<Resume[]>([]);
  const [loading, setLoading] = useState(true);
  const router = useRouter();

  async function loadResumes() {
    setLoading(true);

    try {
      const response = await fetch("/api/resume/my", {
        cache: "no-store",
      });

      const data = await response.json();

      setResumes(data);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadResumes();
  }, []);

  async function handleDelete(id: string) {
    try {
      await deleteResume(id);

      await loadResumes();

      router.refresh();
    } catch (error) {
      console.error(error);

      appToast.error("Delete failed.");
    }
  }

  async function handleSetActive(id: string) {
    try {
      await setActiveResume(id);

      await loadResumes();

      router.refresh(); // Refresh Server Components
    } catch (error) {
      console.error(error);

      appToast.error("Unable to set active.");
    }
  }

  if (loading) {
    return <p>Loading resumes...</p>;
  }

  if (resumes.length === 0) {
    return (
      <p className="text-muted-foreground">
        No resumes uploaded yet.
      </p>
    );
  }

  return (
    <div className="space-y-4">
      {resumes.map((resume) => (
        <ResumeCard
          key={resume._id}
          resume={resume}
          onDelete={handleDelete}
          onSetActive={handleSetActive}
        />
      ))}
    </div>
  );
}
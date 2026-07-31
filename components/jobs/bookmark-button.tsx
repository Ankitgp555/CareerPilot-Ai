"use client";

import { useEffect, useState } from "react";
import { Bookmark, BookmarkCheck, Loader2 } from "lucide-react";
import { appToast } from "@/lib/toast";

type Props = {
  jobId: string;
  initialSaved?: boolean;
};

export default function BookmarkButton({
  jobId,
  initialSaved = false,
}: Props) {
  const [isSaved, setIsSaved] = useState(initialSaved);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    setIsSaved(initialSaved);
  }, [initialSaved]);

  async function toggleBookmark() {
    try {
      setLoading(true);

      const response = await fetch(
        isSaved
          ? `/api/saved-jobs/${jobId}`
          : "/api/saved-jobs",
        {
          method: isSaved ? "DELETE" : "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: isSaved ? undefined : JSON.stringify({ jobId }),
        }
      );

      if (!response.ok) {
        const data = await response.json();

        if (response.status === 401) {
          appToast.error("Please login to save jobs.");
          return;
        }

        throw new Error(data.message);
      }

      setIsSaved(!isSaved);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  }
  
  return (
    <button
      onClick={toggleBookmark}
      disabled={loading}
      className="rounded-full p-2 transition hover:bg-gray-100"
      aria-label="Save job"
    >
      {loading ? (
        <Loader2 className="h-5 w-5 animate-spin" />
      ) : isSaved ? (
        <BookmarkCheck className="h-5 w-5 fill-blue-600 text-blue-600" />
      ) : (
        <Bookmark className="h-5 w-5 text-gray-500" />
      )}
    </button>
  );
}
"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

import { Upload, FileText } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";

import { appToast } from "@/lib/toast";

export default function ResumeUpload() {
  const router = useRouter();

  const [file, setFile] = useState<File | null>(null);
  const [loading, setLoading] = useState(false);

  async function uploadResume() {
    if (!file) {
      appToast.info("Please select a PDF file.");
      return;
    }

    const formData = new FormData();
    formData.append("resume", file);

    setLoading(true);

    try {
      const response = await fetch("/api/resume/upload", {
        method: "POST",
        body: formData,
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Upload failed");
      }

      appToast.success(
        "Resume uploaded and analyzed successfully."
      );

      router.refresh();
      setFile(null);
    } catch (error) {
      console.error(error);

      if (error instanceof Error) {
        appToast.error(error.message);
      } else {
        appToast.error("Something went wrong.");
      }
    } finally {
      setLoading(false);
    }
  }

  return (
    <Card>
      <CardContent className="space-y-6 p-6">

        <div className="space-y-1">
          <h3 className="text-lg font-semibold">
            Upload Resume
          </h3>

          <p className="text-sm text-muted-foreground">
            Upload a PDF resume to receive an AI-powered ATS
            score and personalized suggestions.
          </p>
        </div>

        <label
          htmlFor="resume"
          className="flex cursor-pointer flex-col items-center justify-center rounded-xl border-2 border-dashed p-8 text-center transition-colors hover:border-primary"
        >
          <Upload className="mb-3 h-8 w-8 text-muted-foreground" />

          <p className="font-medium">
            Click to choose a PDF
          </p>

          <p className="mt-1 text-sm text-muted-foreground">
            PDF only • Max 5 MB
          </p>

          <input
            id="resume"
            type="file"
            accept=".pdf"
            className="hidden"
            onChange={(e) =>
              setFile(e.target.files?.[0] ?? null)
            }
          />
        </label>

        {file && (
          <div className="flex items-center gap-3 rounded-lg border bg-muted/40 p-3">
            <FileText className="h-5 w-5 text-primary" />

            <div className="flex-1 overflow-hidden">
              <p className="truncate font-medium">
                {file.name}
              </p>

              <p className="text-xs text-muted-foreground">
                {(file.size / 1024 / 1024).toFixed(2)} MB
              </p>
            </div>
          </div>
        )}

        <Button
          onClick={uploadResume}
          disabled={!file || loading}
          className="w-full"
        >
          {loading
            ? "Uploading & Analyzing..."
            : "Upload Resume"}
        </Button>

      </CardContent>
    </Card>
  );
}
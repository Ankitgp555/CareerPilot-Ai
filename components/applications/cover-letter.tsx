"use client";

import { useEffect, useState } from "react";

import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

import { Button } from "@/components/ui/button";
import { appToast } from "@/lib/toast";

interface CoverLetterData {
  content: string;
}

interface Props {
  applicationId: string;
}

export default function CoverLetter({
  applicationId,
}: Props) {
  const [coverLetter, setCoverLetter] =
    useState<CoverLetterData | null>(null);

  const [loading, setLoading] = useState(true);
  const [generating, setGenerating] = useState(false);

  useEffect(() => {
    fetchCoverLetter();
  }, []);

  async function fetchCoverLetter() {
    try {
      const res = await fetch(
        `/api/applications/${applicationId}/cover-letter`
      );

      if (!res.ok) return;

      const json = await res.json();

      setCoverLetter(json.data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  }

  async function generateCoverLetter() {
    try {
      setGenerating(true);

      const res = await fetch(
        `/api/applications/${applicationId}/cover-letter`,
        {
          method: "POST",
        }
      );

      if (!res.ok) return;

      const json = await res.json();

      setCoverLetter(json.data);
    } catch (err) {
      console.error(err);
    } finally {
      setGenerating(false);
    }
  }

  async function copyToClipboard() {
    if (!coverLetter) return;

    await navigator.clipboard.writeText(
      coverLetter.content
    );

    appToast.success("Cover letter copied!");
  }

  function downloadLetter() {
    if (!coverLetter) return;

    const blob = new Blob(
      [coverLetter.content],
      {
        type: "text/plain",
      }
    );

    const url = URL.createObjectURL(blob);

    const a = document.createElement("a");

    a.href = url;
    a.download = "cover-letter.txt";

    a.click();

    URL.revokeObjectURL(url);
  }

  if (loading) {
    return (
      <Card className="mt-6">
        <CardContent className="py-8 text-center">
          Loading cover letter...
        </CardContent>
      </Card>
    );
  }

  if (!coverLetter) {
    return (
      <Card className="mt-6">
        <CardHeader>
          <CardTitle>
            AI Cover Letter
          </CardTitle>
        </CardHeader>

        <CardContent>
          <Button
            onClick={generateCoverLetter}
            disabled={generating}
          >
            {generating
              ? "Generating..."
              : "Generate Cover Letter"}
          </Button>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card className="mt-6">
      <CardHeader className="flex flex-row items-center justify-between">
        <CardTitle>
          AI Cover Letter
        </CardTitle>

        <div className="flex gap-2">
          <Button
            variant="outline"
            onClick={copyToClipboard}
          >
            Copy
          </Button>

          <Button
            variant="outline"
            onClick={downloadLetter}
          >
            Download
          </Button>
        </div>
      </CardHeader>

      <CardContent>
        <div className="whitespace-pre-wrap rounded-lg border bg-muted p-6 leading-7">
          {coverLetter.content}
        </div>
      </CardContent>
    </Card>
  );
}
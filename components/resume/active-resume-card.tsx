import Link from "next/link";

import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

import { Badge } from "@/components/ui/badge";
import { buttonVariants } from "@/components/ui/button";

type Props = {
  resume: any;
};

export default function ActiveResumeCard({
  resume,
}: Props) {
  if (!resume) return null;

  const analysis = resume.analysis;

  return (
    <Card>
      <CardHeader className="pb-3">
        <CardTitle>Active Resume</CardTitle>
      </CardHeader>

      <CardContent className="space-y-5">
        {/* Resume Name */}
        <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
          <h2 className="text-xl font-semibold">
            {resume.originalFileName}
          </h2>

          <Link
            href={resume.fileUrl}
            target="_blank"
            className={buttonVariants()}
          >
            View Resume
          </Link>
        </div>

        {/* Stats */}
        <div className="grid gap-3 md:grid-cols-3">
          <div className="rounded-lg border p-3">
            <p className="text-xs text-muted-foreground uppercase tracking-wide">
              Uploaded
            </p>

            <p className="mt-1 font-medium">
              {new Date(
                resume.uploadedAt
              ).toLocaleDateString()}
            </p>
          </div>

          <div className="rounded-lg border p-3">
            <p className="text-xs text-muted-foreground uppercase tracking-wide">
              ATS Score
            </p>

            <p className="mt-1 text-2xl font-bold">
              {analysis?.atsScore ?? "--"}%
            </p>

            <div className="mt-2 h-2 overflow-hidden rounded-full bg-muted">
              <div
                className="h-full rounded-full bg-primary"
                style={{
                  width: `${analysis?.atsScore ?? 0}%`,
                }}
              />
            </div>
          </div>

          <div className="rounded-lg border p-3">
            <p className="text-xs text-muted-foreground uppercase tracking-wide">
              Status
            </p>

            <Badge className="mt-2">
              Active
            </Badge>
          </div>
        </div>

        {/* AI Analysis */}
        <div className="grid gap-4 lg:grid-cols-2">

          {/* Strengths */}
          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-base">
                Strengths
              </CardTitle>
            </CardHeader>

            <CardContent className="pt-0">
              {analysis?.strengths?.length ? (
                <ul className="list-disc space-y-1 pl-5 text-sm">
                  {analysis.strengths.map(
                    (item: string, index: number) => (
                      <li key={index}>{item}</li>
                    )
                  )}
                </ul>
              ) : (
                <p className="text-sm text-muted-foreground">
                  No strengths found.
                </p>
              )}
            </CardContent>
          </Card>

          {/* Weaknesses */}
          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-base">
                Weaknesses
              </CardTitle>
            </CardHeader>

            <CardContent className="pt-0">
              {analysis?.weaknesses?.length ? (
                <ul className="list-disc space-y-1 pl-5 text-sm">
                  {analysis.weaknesses.map(
                    (item: string, index: number) => (
                      <li key={index}>{item}</li>
                    )
                  )}
                </ul>
              ) : (
                <p className="text-sm text-muted-foreground">
                  No weaknesses found.
                </p>
              )}
            </CardContent>
          </Card>

          {/* Missing Skills */}
          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-base">
                Missing Skills
              </CardTitle>
            </CardHeader>

            <CardContent className="pt-0">
              {analysis?.missingSkills?.length ? (
                <ul className="list-disc space-y-1 pl-5 text-sm">
                  {analysis.missingSkills.map(
                    (item: string, index: number) => (
                      <li key={index}>{item}</li>
                    )
                  )}
                </ul>
              ) : (
                <p className="text-sm text-muted-foreground">
                  No missing skills.
                </p>
              )}
            </CardContent>
          </Card>

          {/* AI Suggestions */}
          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-base">
                AI Suggestions
              </CardTitle>
            </CardHeader>

            <CardContent className="pt-0">
              {analysis?.suggestions?.length ? (
                <ol className="list-decimal space-y-1 pl-5 text-sm">
                  {analysis.suggestions.map(
                    (item: string, index: number) => (
                      <li key={index}>{item}</li>
                    )
                  )}
                </ol>
              ) : (
                <p className="text-sm text-muted-foreground">
                  No suggestions.
                </p>
              )}
            </CardContent>
          </Card>

          {/* Resume Quality */}
          <Card className="lg:col-span-2">
            <CardHeader className="pb-2">
              <CardTitle className="text-base">
                Resume Quality
              </CardTitle>
            </CardHeader>

            <CardContent className="pt-0">
              <div className="grid gap-4 md:grid-cols-2">

                <div>
                  <p className="text-xs uppercase text-muted-foreground">
                    Grammar
                  </p>

                  <p className="mt-1 font-medium">
                    {analysis?.grammar ||
                      "Not available"}
                  </p>
                </div>

                <div>
                  <p className="text-xs uppercase text-muted-foreground">
                    Professionalism
                  </p>

                  <p className="mt-1 font-medium">
                    {analysis?.professionalism ||
                      "Not available"}
                  </p>
                </div>

              </div>
            </CardContent>
          </Card>

        </div>
      </CardContent>
    </Card>
  );
}
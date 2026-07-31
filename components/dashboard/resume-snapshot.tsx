import Link from "next/link";

import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

import { buttonVariants } from "@/components/ui/button";

type Props = {
  resume: any;
  analysis: any;
};

export default function ResumeSnapshot({
  resume,
  analysis,
}: Props) {
  if (!resume) {
    return (
      <Card>
        <CardHeader>
          <CardTitle>Resume Snapshot</CardTitle>
        </CardHeader>

        <CardContent>
          <p className="text-muted-foreground">
            No active resume found.
          </p>

          <Link
            href="/resume"
            className={buttonVariants({
              className: "mt-4",
            })}
          >
            Upload Resume
          </Link>
        </CardContent>
      </Card>
    );
  }

  const missingSkills =
    analysis?.missingSkills?.slice(0, 3) ?? [];

  const remaining =
    (analysis?.missingSkills?.length ?? 0) -
    missingSkills.length;

  return (
    <Card>
      <CardHeader>
        <CardTitle>Resume Snapshot</CardTitle>
      </CardHeader>

      <CardContent className="space-y-6">

        <div>
          <p className="text-sm text-muted-foreground">
            Active Resume
          </p>

          <p className="mt-1 text-lg font-semibold">
            {resume.originalFileName}
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-2">

          <div>
            <p className="text-sm text-muted-foreground">
              ATS Score
            </p>

            <p className="mt-1 text-2xl font-bold">
              {analysis?.atsScore ?? 0}%
            </p>
          </div>

          <div>
            <p className="text-sm text-muted-foreground">
              Last Analyzed
            </p>

            <p className="mt-1 font-medium">
              {new Date(
                resume.uploadedAt
              ).toLocaleDateString()}
            </p>
          </div>

        </div>

        <div>
          <p className="mb-2 text-sm text-muted-foreground">
            Missing Skills
          </p>

          <div className="flex flex-wrap gap-2">

            {missingSkills.map(
              (skill: string) => (
                <span
                  key={skill}
                  className="rounded-full bg-muted px-3 py-1 text-sm"
                >
                  {skill}
                </span>
              )
            )}

            {remaining > 0 && (
              <span className="rounded-full bg-muted px-3 py-1 text-sm">
                +{remaining} more
              </span>
            )}

          </div>
        </div>

        <Link
            href={resume.fileUrl}
            target="_blank"
            className={buttonVariants()}
          >
            View Resume
          </Link>

      </CardContent>
    </Card>
  );
}
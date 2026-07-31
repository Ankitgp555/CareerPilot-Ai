import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

type Props = {
  resume: any;
  analysis: any;
};

export default function ResumeOverview({
  resume,
  analysis,
}: Props) {
  return (
    <Card>
      <CardHeader>
        <CardTitle>
          Resume Overview
        </CardTitle>
      </CardHeader>

      <CardContent className="space-y-3">

        <div>
          <span className="font-medium">
            Resume:
          </span>{" "}
          {resume
            ? "Uploaded ✅"
            : "Not Uploaded"}
        </div>

        <div>
          <span className="font-medium">
            ATS Score:
          </span>{" "}
          {analysis?.atsScore ?? 0}%
        </div>

        <div>
          <span className="font-medium">
            Missing Skills:
          </span>

          <div className="mt-2 flex flex-wrap gap-2">
            {analysis?.missingSkills?.map(
              (skill: string) => (
                <span
                  key={skill}
                  className="rounded-md bg-gray-200 px-2 py-1 text-sm"
                >
                  {skill}
                </span>
              )
            )}
          </div>
        </div>

      </CardContent>
    </Card>
  );
}
import Link from "next/link";
import { JobPosting } from "@/types/job-posting";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import BookmarkButton from "@/components/jobs/bookmark-button";

type Props = {
  job: JobPosting;
  basePath?: string;
};

export default function JobCard({
  job,
  basePath = "/jobs",
}: Props) {
  return (
    <Card className="h-full">
      <CardContent className="space-y-4 p-6">
        <div className="flex items-start justify-between text-xl font-semibold">
          <div>
            <h2>{job.title}</h2>
            <p>{job.company}</p>
          </div>

          <BookmarkButton
            jobId={job._id}
            initialSaved={job.isSaved}
          />
        </div>

        <div className="space-y-1 text-sm">
          <p>📍 {job.location}</p>
          <p>💼 {job.jobType}</p>
          <p>💰 {job.salary}</p>
          <p>🧑‍💻 {job.experience}</p>
        </div>

        <Link href={`${basePath}/${job._id}`}>
          <Button className="w-full">
            View Details
          </Button>
        </Link>
      </CardContent>
    </Card>
  );
}
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

type Job = {
  _id: string;
  title: string;
  company: string;
  location: string;
  createdAt: Date;
};

type Props = {
  jobs: Job[];
};

export default function RecentJobs({
  jobs,
}: Props) {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Recent Jobs</CardTitle>
      </CardHeader>

      <CardContent>
        <div className="space-y-4">
          {jobs.map((job) => (
            <div
              key={job._id}
              className="flex items-center justify-between border-b pb-3 last:border-0"
            >
              <div>
                <p className="font-medium">
                  {job.title}
                </p>

                <p className="text-sm text-muted-foreground">
                  {job.company}
                </p>
              </div>

              <div className="text-right">
                <p className="text-sm">
                  {job.location}
                </p>

                <p className="text-xs text-muted-foreground">
                  {new Date(job.createdAt).toLocaleDateString()}
                </p>
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}
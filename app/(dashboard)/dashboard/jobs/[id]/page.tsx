import JobDetails from "@/components/jobs/job-details";
import { getJobDetails } from "@/lib/jobs/get-job-details";

type Props = {
  params: Promise<{
    id: string;
  }>;
};

export default async function DashboardJobDetailsPage({
  params,
}: Props) {
  const { id } = await params;

  const { job, user, hasApplied } =
    await getJobDetails(id);

  return (
    <JobDetails
      job={job}
      user={user}
      hasApplied={hasApplied}
    />
  );
}
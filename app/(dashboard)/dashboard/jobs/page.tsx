import { connectDB } from "@/lib/db/mongoose";
import JobPosting from "@/models/JobPosting";
import SavedJob from "@/models/SavedJob";
import JobsView from "@/components/jobs/jobs-view";
import { getCurrentUserFromCookies } from "@/lib/auth/get-current-user-server";

type Props = {
  searchParams: Promise<{
    page?: string;
    search?: string;
    location?: string;
    jobType?: string;
  }>;
};

export default async function DashboardJobsPage({
  searchParams,
}: Props) {
  await connectDB();

  const params = await searchParams;

  const page = Number(params.page ?? "1");
  const search = params.search ?? "";
  const location = params.location ?? "";
  const jobType = params.jobType ?? "";

  const limit = 9;
  const skip = (page - 1) * limit;

  const query: Record<string, unknown> = {
    isActive: true,
  };

  if (search) {
    query.$or = [
      {
        title: {
          $regex: search,
          $options: "i",
        },
      },
      {
        company: {
          $regex: search,
          $options: "i",
        },
      },
    ];
  }

  if (location) {
    query.location = {
      $regex: location,
      $options: "i",
    };
  }

  if (jobType) {
    query.jobType = jobType;
  }

  // Logged-in user
  const user = await getCurrentUserFromCookies();

  // Total jobs
  const totalJobs = await JobPosting.countDocuments(query);

  // Fetch jobs
  const jobs = await JobPosting.find(query)
    .sort({ createdAt: -1 })
    .skip(skip)
    .limit(limit);

  // Fetch saved jobs for current user
  
  const savedJobs = user
    ? await SavedJob.find({
      userId: user._id,
    }).select("jobId")
    : [];

  // Create a Set of saved job IDs
  const savedJobIds = new Set(
    savedJobs.map((savedJob) => savedJob.jobId.toString())
  );

  const totalPages = Math.ceil(totalJobs / limit);

  return (
    <JobsView
      jobs={jobs.map((job) => ({
        ...job.toObject(),
        _id: job._id.toString(),
        isSaved: savedJobIds.has(job._id.toString()),
      }))}
      currentPage={page}
      totalPages={totalPages}
      basePath="/dashboard/jobs"
    />
  );
}
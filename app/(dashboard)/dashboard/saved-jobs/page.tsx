import { connectDB } from "@/lib/db/mongoose";
import SavedJob from "@/models/SavedJob";
import JobsView from "@/components/jobs/jobs-view";
import { getCurrentUserFromCookies } from "@/lib/auth/get-current-user-server";
import "@/models/JobPosting";

export default async function SavedJobsPage() {
  await connectDB();

  const user = await getCurrentUserFromCookies();

  if (!user) {
    return <p>Unauthorized</p>;
  }

  const savedJobs = await SavedJob.find({
    userId: user._id,
  }).populate("jobId");

  const jobs = savedJobs.map((savedJob) => ({
    ...savedJob.jobId.toObject(),
    _id: savedJob.jobId._id.toString(),
    isSaved: true,
  }));
  // console.log(savedJobs);
  // console.log(jobs);

  if (jobs.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-20">
        <h2 className="text-2xl font-semibold">
          No saved jobs yet
        </h2>

        <p className="mt-2 text-muted-foreground">
          Save jobs to view them here.
        </p>
      </div>
    );
  }

  

  return (
      <JobsView
        jobs={jobs}
        currentPage={1}
        totalPages={1}
        title="Saved Jobs"
        showFilters={false}
        showPagination={false}
        basePath="/dashboard/jobs"
      />
  );
}
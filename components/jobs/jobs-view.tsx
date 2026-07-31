import JobCard from "@/components/jobs/jobs-card";
import JobFilters from "@/components/jobs/job-filters";
import Pagination from "@/components/jobs/pagination";
import { JobPosting } from "@/types/job-posting";

type JobsViewProps = {
  jobs: (JobPosting & { _id: string })[];
  currentPage: number;
  totalPages: number;

  title?: string;
  showFilters?: boolean;
  showPagination?: boolean;
  basePath?: string;
};
export default function JobsView({
  jobs,
  currentPage,
  totalPages,
  title = "Available Jobs",
  showFilters = true,
  showPagination = true,
  basePath = "/jobs",
}: JobsViewProps) {
  return (
    <div className="container mx-auto">
      <h1 className="mb-8 mt-4 text-3xl font-bold">
        {title}
      </h1>

      {showFilters && <JobFilters />}

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {jobs.map((job) => (
          <JobCard
            key={job._id}
            job={job}
            basePath={basePath}
          />
        ))}
      </div>

      {showPagination && (
        <Pagination
          currentPage={currentPage}
          totalPages={totalPages}
          basePath={basePath}
        />
      )}
    </div>
  );
}
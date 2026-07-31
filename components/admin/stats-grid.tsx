import StatsCard from "@/components/dashboard/stats-card";

type StatsGridProps = {
  totalUsers: number;
  totalJobs: number;
  totalApplications: number;
  totalResumes: number;
};

export default function StatsGrid({
  totalUsers,
  totalJobs,
  totalApplications,
  totalResumes,
}: StatsGridProps) {
  return (
    <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-4">
      <StatsCard
        title="Total Users"
        value={totalUsers}
      />

      <StatsCard
        title="Total Jobs"
        value={totalJobs}
      />

      <StatsCard
        title="Applications"
        value={totalApplications}
      />

      <StatsCard
        title="Resumes"
        value={totalResumes}
      />
    </div>
  );
}
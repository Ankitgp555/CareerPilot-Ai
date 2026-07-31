import DashboardHeader from "@/components/dashboard/dashboard-header";
import StatsCard from "@/components/dashboard/stats-card";

import { getDashboardData } from "@/lib/services/dashboard.service";
import { getCurrentUserFromCookies } from "@/lib/auth/get-current-user-server";
import ResumeSnapshot from "@/components/dashboard/resume-snapshot";
import ApplicationsSummary from "@/components/dashboard/applications-summary";

export default async function DashboardPage() {
  const user = await getCurrentUserFromCookies();

  const data = await getDashboardData(user._id);
  // console.log(data);

  return (
    <div className="space-y-8">
      <DashboardHeader userName={user.name ?? "User"} />

      <div className="grid gap-6 md:grid-cols-4">
        <StatsCard
          title="ATS Score"
          value={`${data.stats.atsScore}%`}
        />

        <StatsCard
          title="Saved Jobs"
          value={data.stats.savedJobs}
        />

        <StatsCard
          title="Applications"
          value={data.stats.applications}
        />

        <StatsCard
          title="Interviews"
          value={data.stats.interviews}
        />
      </div>

      <ResumeSnapshot
        resume={data.resume}
        analysis={data.analysis}
      />

      <ApplicationsSummary
        applied={data.applicationSummary.applied}
        interview={data.applicationSummary.interview}
        rejected={data.applicationSummary.rejected}
        offer={data.applicationSummary.offer}
      />
    </div>
  );
}
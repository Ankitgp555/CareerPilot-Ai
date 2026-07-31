import { connectDB } from "@/lib/db/mongoose";

import User from "@/models/User";
import JobPosting from "@/models/JobPosting";
import Resume from "@/models/Resume";
import Application from "@/models/Application";

import StatsGrid from "@/components/admin/stats-grid";
import RecentUsers from "@/components/admin/recent-users";
import RecentJobs from "@/components/admin/recent-jobs";

export default async function AdminDashboardPage() {
  await connectDB();

  const [
      totalUsers,
      totalJobs,
      totalApplications,
      totalResumes,
      recentUsers,
      recentJobs,
    ] = await Promise.all([
      User.countDocuments(),

      JobPosting.countDocuments(),

      Application.countDocuments(),

      Resume.countDocuments(),

      User.find()
        .select("name email createdAt")
        .sort({ createdAt: -1 })
        .limit(5)
        .lean(),

      JobPosting.find()
        .select("title company location createdAt")
        .sort({ createdAt: -1 })
        .limit(5)
        .lean(),
    ]);

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold">
          Admin Dashboard
        </h1>

        <p className="text-muted-foreground">
          Platform overview and recent activity.
        </p>
      </div>

      <StatsGrid
        totalUsers={totalUsers}
        totalJobs={totalJobs}
        totalApplications={totalApplications}
        totalResumes={totalResumes}
      />

      <div className="grid gap-6 lg:grid-cols-2">
        <RecentUsers users={recentUsers} />

        <RecentJobs jobs={recentJobs} />
      </div>
    </div>
  );
}
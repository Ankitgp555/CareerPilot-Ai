import { connectDB } from "@/lib/db/mongoose";
import Link from "next/link";
import { getCurrentUserFromCookies } from "@/lib/auth/get-current-user-server";
import StatusSelect from "@/components/applications/status-select";
import Application from "@/models/Application";
import "@/models/Resume";
// import mongoose from "mongoose";


// console.log(mongoose.modelNames());
export default async function ApplicationsPage() {
  await connectDB();

  const user = await getCurrentUserFromCookies();

  if (!user) {
    return <p>Unauthorized</p>;
  }

  const applications = await Application.find({
    userId: user._id,
  })
    .populate("resume")
    .sort({
      appliedDate: -1,
    });

  const stats = {
    total: applications.length,
    interview: applications.filter(
      (a) => a.status === "Interview"
    ).length,
    offer: applications.filter(
      (a) => a.status === "Offer"
    ).length,
    rejected: applications.filter(
      (a) => a.status === "Rejected"
    ).length,
  };

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold">
          Applications
        </h1>

        <p className="text-muted-foreground mt-2">
          Track every job you've applied to.
        </p>
      </div>

      <div className="grid gap-4 md:grid-cols-4">
        <StatCard
          title="Applications"
          value={stats.total}
        />

        <StatCard
          title="Interviews"
          value={stats.interview}
        />

        <StatCard
          title="Offers"
          value={stats.offer}
        />

        <StatCard
          title="Rejected"
          value={stats.rejected}
        />
      </div>

      <div className="rounded-lg border">
        <table className="w-full">
          <thead>
            <tr className="border-b text-left">
              <th className="p-4">Company</th>
              <th className="p-4">Role</th>
              <th className="p-4">Status</th>
              <th className="p-4">Applied</th>
              <th className="p-4">Resume</th>
              <th className="p-4">Actions</th>
            </tr>
          </thead>

          <tbody>
            {applications.length === 0 ? (
              <tr>
                <td
                  colSpan={6}
                  className="p-6 text-center text-muted-foreground"
                >
                  No applications yet.
                </td>
              </tr>
            ) : (
              applications.map((application) => (
                <tr
                  key={application._id.toString()}
                  className="border-b"
                >
                  <td className="p-4">
                    {application.company}
                  </td>

                  <td className="p-4">
                    {application.jobTitle}
                  </td>

                  <td className="p-4">
                    <StatusSelect
                      applicationId={application._id.toString()}
                      status={application.status}
                    />
                  </td>

                  <td className="p-4">
                    {new Date(
                      application.appliedDate
                    ).toLocaleDateString()}
                  </td>

                  <td className="p-4">
                      {application.resume?.originalFileName}
                    </td>

                  <td className="p-4">
                    <Link
                      href={`/dashboard/applications/${application._id}`}
                      className="text-blue-600 hover:underline"
                    >
                      View
                    </Link>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}

function StatCard({
  title,
  value,
}: {
  title: string;
  value: number;
}) {
  return (
    <div className="rounded-lg border p-6">
      <p className="text-sm text-muted-foreground">
        {title}
      </p>

      <h2 className="mt-2 text-3xl font-bold">
        {value}
      </h2>
    </div>
  );
}
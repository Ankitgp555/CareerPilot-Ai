"use client";

import { useAdminJobs } from "@/hooks/use-admin-jobs";

import AddJobDialog from "@/components/admin/add-job-dialog";
import JobsTable from "@/components/admin/jobs-table";
import { deleteJob } from "@/lib/services/admin-job.service";

export default function AdminJobsPage() {
    const {
        jobs,
        loading,
        error,
        refetch,
    } = useAdminJobs();

    async function handleDelete(id: string) {
        try {
            await deleteJob(id);

            await refetch();
        } catch (error) {
            console.error(error);
        }
    }

    if (loading) {
        return <p>Loading jobs...</p>;
    }

    if (error) {
        return <p>{error}</p>;
    }

    return (
        <div className="space-y-6">

            <div className="flex items-center justify-between">

                <h1 className="text-2xl font-bold">
                    Job Management
                </h1>

                <AddJobDialog />

            </div>


            <JobsTable
                jobs={jobs}
                onDelete={handleDelete}
                onUpdated={refetch}
            />

        </div>
    );
}


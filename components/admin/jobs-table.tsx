import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Button } from "@/components/ui/button";
import { JobPosting } from "@/types/job-posting";
import DeleteJobDialog from "./delete-job-dialog";
import EditJobDialog from "./edit-job-dialog";

type Props = {
  jobs: JobPosting[];
  onDelete: (id: string) => Promise<void>;
  onUpdated: () => Promise<void>;
};

export default function JobsTable({
  jobs,
  onDelete,
  onUpdated,
}: Props) {
  return (
    <Table>

      <TableHeader>

        <TableRow>

          <TableHead>Company</TableHead>

          <TableHead>Role</TableHead>

          <TableHead>Location</TableHead>

          <TableHead>Status</TableHead>
          
          <TableHead className="text-right">
                Actions
          </TableHead>

        </TableRow>

      </TableHeader>

      <TableBody>

        {jobs.map((job) => (

          <TableRow key={job._id}>

            <TableCell>{job.company}</TableCell>

            <TableCell>{job.title}</TableCell>

            <TableCell>{job.location}</TableCell>

                <TableCell>
                    {job.isActive ? "Active" : "Inactive"}
                </TableCell>

                <TableCell className="text-right">

              <EditJobDialog
                jobId={job._id}
                onUpdated={onUpdated}
              />

                    <DeleteJobDialog
                        onDelete={() => onDelete(job._id)}
                    />

                </TableCell>

          </TableRow>

        ))}
        

      </TableBody>

    </Table>
  );
}
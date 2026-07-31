import ApplyButton from "@/components/jobs/apply-button";
import { JobPosting } from "@/types/job-posting";

type Props = {
  job: JobPosting;
  user: {
    _id: string;
  } | null;
  hasApplied: boolean;
};

export default function JobDetails({
  job,
  user,
  hasApplied,
}: Props) {
  return (
    <div className="container mx-auto max-w-5xl py-10">
      <div className="rounded-xl border p-8 shadow-sm">

        <div className="flex items-start justify-between">
          <div>
            <h1 className="text-4xl font-bold">
              {job.title}
            </h1>

            <p className="mt-2 text-lg text-muted-foreground">
              {job.company}
            </p>
          </div>

          <ApplyButton
            jobId={job._id.toString()}
            applyUrl={job.applyUrl}
            hasApplied={hasApplied}
            isLoggedIn={!!user}
          />
        </div>

        <div className="mt-8 grid gap-4 md:grid-cols-2 lg:grid-cols-4">

          <div className="rounded-lg border p-4">
            <p className="text-sm text-muted-foreground">
              Location
            </p>

            <p className="font-semibold">
              {job.location}
            </p>
          </div>

          <div className="rounded-lg border p-4">
            <p className="text-sm text-muted-foreground">
              Job Type
            </p>

            <p className="font-semibold">
              {job.jobType}
            </p>
          </div>

          <div className="rounded-lg border p-4">
            <p className="text-sm text-muted-foreground">
              Salary
            </p>

            <p className="font-semibold">
              {job.salary}
            </p>
          </div>

          <div className="rounded-lg border p-4">
            <p className="text-sm text-muted-foreground">
              Experience
            </p>

            <p className="font-semibold">
              {job.experience}
            </p>
          </div>

        </div>

        <section className="mt-10">
          <h2 className="mb-3 text-2xl font-semibold">
            Job Description
          </h2>

          <p className="leading-7 whitespace-pre-line">
            {job.description}
          </p>
        </section>

        <section className="mt-10">
          <h2 className="mb-3 text-2xl font-semibold">
            Requirements
          </h2>

          <ul className="list-disc space-y-2 pl-6">
            {job.requirements.map((item: string) => (
              <li key={item}>
                {item}
              </li>
            ))}
          </ul>
        </section>

        <section className="mt-10">
          <h2 className="mb-3 text-2xl font-semibold">
            Skills Required
          </h2>

          <div className="flex flex-wrap gap-3">
            {job.skills.map((skill: string) => (
              <span
                key={skill}
                className="rounded-full border px-4 py-2 text-sm"
              >
                {skill}
              </span>
            ))}
          </div>
        </section>

      </div>
    </div>
  );
}
"use client";


import { useForm } from "react-hook-form";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

type JobFormData = {
  title: string;
  company: string;
  location: string;
  salary: string;
  experience: string;

  jobType: "Full-Time" | "Part-Time" | "Internship" | "Contract" | "Remote";

  description: string;

  requirements: string;

  skills: string;

  applyUrl: string;

  deadline: string;

  isActive: boolean;
};

type Props = {
  onSubmit: (data: JobFormData) => void | Promise<void>;
  defaultValues?: Partial<JobFormData>;
};

export default function JobForm({ onSubmit, defaultValues }: Props) {
    const {
        register,
        handleSubmit,
        setValue,
        watch,
        formState: { errors },
    } = useForm<JobFormData>({
      defaultValues: {
        title: defaultValues?.title ?? "",
        company: defaultValues?.company ?? "",
        location: defaultValues?.location ?? "",
        salary: defaultValues?.salary ?? "",
        experience: defaultValues?.experience ?? "",
        jobType: defaultValues?.jobType ?? "Full-Time",
        description: defaultValues?.description ?? "",
        requirements: Array.isArray(defaultValues?.requirements)
          ? defaultValues.requirements.join("\n")
          : "",
        skills: Array.isArray(defaultValues?.skills)
          ? defaultValues.skills.join("\n")
          : "",
        applyUrl: defaultValues?.applyUrl ?? "",
        deadline: defaultValues?.deadline ?? "",
        isActive: defaultValues?.isActive ?? true,
      },
    });

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className="space-y-4"
    >
      <div>
        <Input
          placeholder="Job Title"
          {...register("title", {
            required: "Title is required",
          })}
        />

        {errors.title && (
          <p className="mt-1 text-sm text-red-500">
            {errors.title.message}
          </p>
        )}
      </div>

      <div>
        <Input
          placeholder="Company"
          {...register("company", {
            required: "Company is required",
          })}
        />

        {errors.company && (
          <p className="mt-1 text-sm text-red-500">
            {errors.company.message}
          </p>
        )}
      </div>

      <div>
        <Input
          placeholder="Location"
          {...register("location", {
            required: "Location is required",
          })}
        />

        {errors.location && (
          <p className="mt-1 text-sm text-red-500">
            {errors.location.message}
          </p>
        )}
      </div>

      <div>
        <Input
          placeholder="Salary"
          {...register("salary")}
        />
      </div>

      <div>
        <Input
          placeholder="Experience"
          {...register("experience")}
        />
      </div>
          <div className="space-y-2">

              <label className="text-sm font-medium">
                  Job Type
              </label>

              <Select
                  value={watch("jobType")}
                  onValueChange={(value) =>
                      setValue("jobType", value as JobFormData["jobType"])
                  }
              >

                  <SelectTrigger className="w-full">
                      <SelectValue />
                  </SelectTrigger>

                  <SelectContent>

                      <SelectItem value="Full-Time">
                          Full-Time
                      </SelectItem>

                      <SelectItem value="Part-Time">
                          Part-Time
                      </SelectItem>

                      <SelectItem value="Internship">
                          Internship
                      </SelectItem>

                      <SelectItem value="Contract">
                          Contract
                      </SelectItem>

                      <SelectItem value="Remote">
                          Remote
                      </SelectItem>

                  </SelectContent>

              </Select>

          </div>
          <div className="space-y-2">
              <label className="text-sm font-medium">Description</label>

              <Textarea
                  placeholder="Job Description"
                  {...register("description")}
              />

              {errors.description && (
                  <p className="text-sm text-red-500">
                      {errors.description.message}
                  </p>
              )}
          </div>
          <div className="space-y-2">
              <label className="text-sm font-medium">
                  Requirements (One per line)
              </label>

              <Textarea
                  placeholder={`React
Next.js
MongoDB`}
                  {...register("requirements")}
              />
          </div>
          <div className="space-y-2">
              <label className="text-sm font-medium">
                  Skills (One per line)
              </label>

              <Textarea
                  placeholder={`JavaScript
TypeScript
Node.js`}
                  {...register("skills")}
              />
          </div>
          <div className="space-y-2">
              <label className="text-sm font-medium">
                  Apply URL
              </label>

              <Input
                  placeholder="https://company.com/jobs/123"
                  {...register("applyUrl")}
              />
          </div>
          <div className="space-y-2">
              <label className="text-sm font-medium">
                  Deadline
              </label>

              <Input
                  type="date"
                  {...register("deadline")}
              />
          </div>
          <div className="flex items-center gap-2">
              <input
                  type="checkbox"
                  {...register("isActive")}
              />

              <label>Active Job</label>
          </div>
      <Button
        type="submit"
        className="w-full"
      >
        Save Job
      </Button>
    </form>
  );
}
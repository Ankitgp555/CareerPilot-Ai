export type JobType =
  | "Full-Time"
  | "Part-Time"
  | "Internship"
  | "Contract"
  | "Remote";

export interface JobPosting {
  _id: string;

  title: string;

  company: string;

  location: string;

  salary: string;

  experience: string;

  jobType: JobType;

  description: string;

  requirements: string[];

  skills: string[];

  applyUrl: string;

  deadline: string;

  isActive: boolean;

  createdBy: string;

  createdAt: string;

  updatedAt: string;

  isSaved?: boolean;
}
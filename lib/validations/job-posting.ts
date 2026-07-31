import { z } from "zod";

export const jobPostingSchema = z.object({
  title: z.string().min(3),
  company: z.string().min(2),
  location: z.string().min(2),

  salary: z.string().optional(),

  experience: z.string().optional(),

  jobType: z.enum([
    "Full-Time",
    "Part-Time",
    "Internship",
    "Contract",
    "Remote",
  ]),

  description: z.string().min(20),

  requirements: z.array(z.string()),

  skills: z.array(z.string()),

  applyUrl: z.string().url(),

  deadline: z.string(),
});
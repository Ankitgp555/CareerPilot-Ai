import { z } from "zod";

export const createApplicationSchema = z.object({
  jobId: z.string().min(1),
  resumeId: z.string().min(1),
});
export const updateApplicationSchema = z.object({
  status: z.enum([
    "Applied",
    "Interview",
    "Offer",
    "Rejected",
  ]),

  notes: z
    .string()
    .max(1000)
    .optional(),
});
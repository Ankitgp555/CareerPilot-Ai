import { z } from "zod";

export const updateApplicationStatusSchema = z.object({
  status: z.enum([
    "Applied",
    "Interview",
    "Offer",
    "Rejected",
    "Withdrawn",
  ]),
});
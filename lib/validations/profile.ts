import { z } from "zod";

export const profileSchema = z.object({
  // =========================
  // Personal Information
  // =========================

  fullName: z
    .string()
    .trim()
    .max(100, "Full name cannot exceed 100 characters."),

  email: z
    .string()
    .trim()
    .email("Invalid email address."),

  phone: z
    .string()
    .trim()
    .max(20, "Phone number cannot exceed 20 characters."),

  dateOfBirth: z
    .string()
    .trim(),

  gender: z.enum([
    "",
    "Male",
    "Female",
    "Non-binary",
    "Prefer not to say",
  ]),

  address: z
    .string()
    .trim()
    .max(300, "Address cannot exceed 300 characters."),

  city: z
    .string()
    .trim()
    .max(100, "City cannot exceed 100 characters."),

  country: z
    .string()
    .trim()
    .max(100, "Country cannot exceed 100 characters."),

  // =========================
  // Professional Information
  // =========================

  currentRole: z
    .string()
    .trim()
    .max(100, "Current role cannot exceed 100 characters."),

  desiredRole: z
    .string()
    .trim()
    .max(100, "Desired role cannot exceed 100 characters."),

  currentCompany: z
    .string()
    .trim()
    .max(100, "Current company cannot exceed 100 characters."),

  yearsOfExperience: z
    .number()
    .min(0, "Years of experience cannot be negative.")
    .max(60, "Years of experience is invalid."),

  employmentType: z.enum([
    "",
    "Full-time",
    "Part-time",
    "Internship",
    "Contract",
    "Freelance",
    "Temporary",
    "Self-employed",
  ]),

  highestQualification: z
    .string()
    .trim()
    .max(
      100,
      "Highest qualification cannot exceed 100 characters."
    ),

  preferredLocation: z
    .string()
    .trim()
    .max(
      100,
      "Preferred location cannot exceed 100 characters."
    ),

  noticePeriod: z.enum([
    "",
    "Immediate",
    "15 Days",
    "30 Days",
    "45 Days",
    "60 Days",
    "90 Days",
  ]),

  // =========================
  // Professional Links
  // =========================

  linkedin: z
    .string()
    .trim()
    .url("Invalid LinkedIn URL.")
    .or(z.literal("")),

  github: z
    .string()
    .trim()
    .url("Invalid GitHub URL.")
    .or(z.literal("")),

  portfolio: z
    .string()
    .trim()
    .url("Invalid Portfolio URL.")
    .or(z.literal("")),

  leetcode: z
    .string()
    .trim()
    .url("Invalid LeetCode URL.")
    .or(z.literal("")),

  hackerrank: z
    .string()
    .trim()
    .url("Invalid HackerRank URL.")
    .or(z.literal("")),

  otherLink: z
    .string()
    .trim()
    .url("Invalid URL.")
    .or(z.literal("")),

  // =========================
  // Skills
  // =========================

  skills: z
    .array(
      z
        .string()
        .trim()
        .min(1, "Skill cannot be empty.")
        .max(
          50,
          "Each skill cannot exceed 50 characters."
        )
    )
    .max(100, "Maximum 100 skills allowed."),
});

export type ProfileInput = z.infer<typeof profileSchema>;
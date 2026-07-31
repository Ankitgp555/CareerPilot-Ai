import {
  Brain,
  BriefcaseBusiness,
  ClipboardList,
  FileSearch,
  FolderOpen,
  MessageSquareText,
  UserPlus,
  Upload,
  Sparkles,
  Send,
} from "lucide-react";

export const features = [
  {
    icon: FolderOpen,
    title: "Resume Management",
    description:
      "Upload, organize, and manage multiple resumes tailored for different job roles and applications.",
  },
  {
    icon: FileSearch,
    title: "ATS Resume Analysis",
    description:
      "Upload your resume and receive an ATS score with AI-powered suggestions to improve your chances.",
  },
  {
    icon: Brain,
    title: "AI Resume Insights",
    description:
      "Discover missing skills, strengths, and actionable recommendations for your resume.",
  },
  {
    icon: BriefcaseBusiness,
    title: "Smart Job Matching",
    description:
      "Browse jobs that match your skills, experience, and career interests.",
  },
  {
    icon: ClipboardList,
    title: "Job Application Management",
    description:
      "Keep all your applications organized and review their progress in one place.",
  },
  {
    icon: MessageSquareText,
    title: "AI Interview Preparation",
    description:
      "Practice interview questions generated from your resume and target job role.",
  },
] as const;

export const steps = [
  {
    icon: UserPlus,
    title: "Create Account",
    description: "Sign up and set up your CareerPilot AI profile.",
  },
  {
    icon: Upload,
    title: "Upload Resume",
    description: "Upload your resume for AI-powered analysis.",
  },
  {
    icon: Sparkles,
    title: "Get AI Insights",
    description: "Receive ATS score, resume feedback, and recommended jobs.",
  },
  {
    icon: Send,
    title: "Apply & Prepare",
    description:
      "Manage applications and prepare for interviews with AI assistance.",
  },
] as const;
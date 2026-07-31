import "@/models/Resume";
import "@/models/ResumeAnalysis";
import "@/models/Application";
import "@/models/SavedJob";

import { connectDB } from "@/lib/db/mongoose";

import Resume from "@/models/Resume";
import Application from "@/models/Application";
import SavedJob from "@/models/SavedJob";

export async function getDashboardData(userId: string) {
  await connectDB();

    // Active Resume
    const resume = await Resume.findOne({
        user: userId,
        isActive: true,
    }).populate("analysis");

    const analysis = resume?.analysis ?? null;

    // Application Statistics
    const [
        savedJobsCount,
        totalApplications,
        appliedCount,
        interviewCount,
        rejectedCount,
        offerCount,
    ] = await Promise.all([
        SavedJob.countDocuments({
            userId,
        }),

        Application.countDocuments({
            userId,
        }),

        Application.countDocuments({
            userId,
            status: "Applied",
        }),

        Application.countDocuments({
            userId,
            status: "Interview",
        }),

        Application.countDocuments({
            userId,
            status: "Rejected",
        }),

        Application.countDocuments({
            userId,
            status: "Offer",
        }),
    ]);

  return {
    resume,
    analysis,

      stats: {
          atsScore: analysis?.atsScore ?? 0,
          savedJobs: savedJobsCount,
          applications: totalApplications,
          interviews: interviewCount,
      },

    applicationSummary: {
      applied: appliedCount,
      interview: interviewCount,
      rejected: rejectedCount,
      offer: offerCount,
    },
  };
}
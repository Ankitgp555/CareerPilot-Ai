import ActiveResumeCard from "@/components/resume/active-resume-card";
import ResumeList from "@/components/resume/resume-list";
import ResumeUpload from "@/components/resume/resume-upload";

import { connectDB } from "@/lib/db/mongoose";
import { getCurrentUserFromCookies } from "@/lib/auth/get-current-user-server";

import Resume from "@/models/Resume";
import "@/models/ResumeAnalysis";

export default async function ResumePage() {
  const user = await getCurrentUserFromCookies();

  if (!user) {
    return (
      <div className="space-y-8">
        <h1 className="text-3xl font-bold">Resume</h1>

        <ResumeUpload />
      </div>
    );
  }

  await connectDB();

  const activeResume = await Resume.findOne({
    user: user._id,
    isActive: true,
  }).populate("analysis");

  return (
    <div className="space-y-8">
      <h1 className="text-3xl font-bold">
        Resume
      </h1>

      {activeResume && (
        <ActiveResumeCard
          resume={activeResume}
        />
      )}

      <ResumeUpload />

      <ResumeList />
    </div>
  );
}
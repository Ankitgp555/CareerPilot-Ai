import Resume from "@/models/Resume";
import { extractResumeText } from "@/lib/pdf/extract-text";

export async function analyzeResumeFile(resumeId: string) {
  const resume = await Resume.findById(resumeId);

  if (!resume) {
    throw new Error("Resume not found.");
  }

  const response = await fetch(resume.fileUrl);

  if (!response.ok) {
    throw new Error(
      `Unable to download resume. Status: ${response.status}`
    );
  }

  const arrayBuffer = await response.arrayBuffer();
  const buffer = Buffer.from(arrayBuffer);

  const text = await extractResumeText(buffer);

  return {
    resume,
    text,
  };
}
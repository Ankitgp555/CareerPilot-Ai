import groq from "@/lib/ai/groq";

interface JobDetails {
  title: string;
  company: string;
  description: string;
  skills: string[];
  requirements: string[];
}

interface CoverLetterInput {
  resumeText: string;
  job: JobDetails;
}

export async function generateCoverLetter({
  resumeText,
  job,
}: CoverLetterInput) {
  const prompt = `
You are an experienced career coach and professional recruiter.

Write a personalized cover letter based on the candidate's resume and the job details below.

=========================
CANDIDATE RESUME
=========================

${resumeText}

=========================
JOB TITLE
=========================

${job.title}

=========================
COMPANY
=========================

${job.company}

=========================
JOB DESCRIPTION
=========================

${job.description}

=========================
REQUIRED SKILLS
=========================

${job.skills.join(", ")}

=========================
REQUIREMENTS
=========================

${job.requirements.join(", ")}

Instructions:

- Write a professional cover letter.
- Address it as "Dear Hiring Manager,".
- Keep it between 300 and 450 words.
- Highlight the candidate's most relevant skills and experience.
- Explain why the candidate is interested in this role.
- Mention the company naturally where appropriate.
- End with a professional closing.
- Do NOT use markdown.
- Return only the cover letter text.
`;

  let lastError: any;

  for (let attempt = 1; attempt <= 3; attempt++) {
    try {
      const response = await groq.chat.completions.create({
        model: "llama-3.3-70b-versatile",
        messages: [
          {
            role: "user",
            content: prompt,
          },
        ],
        temperature: 0.7,
      });

      return response.choices[0].message.content?.trim() ?? "";
    } catch (error: any) {
      lastError = error;

      console.log(`Retry ${attempt}/3...`);

      await new Promise((resolve) =>
        setTimeout(resolve, 1000 * attempt)
      );
    }
  }

  console.error("Cover Letter Generation Error:", lastError);

  throw new Error("Failed to generate cover letter.");
}
import groq from "@/lib/ai/groq";

type JobData = {
  title: string;
  company: string;
  description: string;
  skills: string[];
  requirements: string[];
};

type AnalyzeATSParams = {
  resumeText: string;
  job: JobData;
};

export type ATSAnalysisResult = {
  atsScore: number;
  matchedKeywords: string[];
  missingKeywords: string[];
  strengths: string[];
  weaknesses: string[];
  suggestions: string[];
};

function extractJSON(text: string): string {
  return text
    .replace(/```json/gi, "")
    .replace(/```/g, "")
    .trim();
}

export async function analyzeATS({
  resumeText,
  job,
}: AnalyzeATSParams): Promise<ATSAnalysisResult> {
  const prompt = `
You are an expert Applicant Tracking System (ATS).

Compare the resume against the job posting.

Job Title:
${job.title}

Company:
${job.company}

Job Description:
${job.description}

Required Skills:
${job.skills.join(", ")}

Requirements:
${job.requirements.join(", ")}

Resume:
${resumeText}

Analyze and return ONLY valid JSON.

Expected format:

{
  "atsScore": 0,
  "matchedKeywords": [],
  "missingKeywords": [],
  "strengths": [],
  "weaknesses": [],
  "suggestions": []
}

Rules:

- atsScore must be between 0 and 100.
- Arrays should contain concise strings.
- Return ONLY JSON.
- Do NOT wrap the JSON in markdown.
- Do NOT include any explanation before or after the JSON.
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
        temperature: 0.2,
        response_format: {
          type: "json_object",
        },
      });

      const output = response.choices[0].message.content ?? "";

      const cleaned = extractJSON(output);

      const result = JSON.parse(cleaned);

      return {
        atsScore: result.atsScore ?? 0,
        matchedKeywords: result.matchedKeywords ?? [],
        missingKeywords: result.missingKeywords ?? [],
        strengths: result.strengths ?? [],
        weaknesses: result.weaknesses ?? [],
        suggestions: result.suggestions ?? [],
      };
    } catch (error: any) {
      lastError = error;

      console.log(`Retry ${attempt}/3...`);

      await new Promise((resolve) =>
        setTimeout(resolve, 1000 * attempt)
      );
    }
  }

  console.error("ATS Analysis Error:", lastError);

  throw new Error("Failed to analyze ATS match.");
}
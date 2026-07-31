import groq from "@/lib/ai/groq";

interface JobDetails {
  title: string;
  company: string;
  description: string;
  skills: string[];
  requirements: string[];
}

interface GenerateMoreInput {
  category: "technical" | "behavioral" | "hr";
  resumeText: string;
  job: JobDetails;
}

function extractJSON(text: string) {
  const cleaned = text
    .replace(/```json/gi, "")
    .replace(/```/g, "")
    .trim();

  return JSON.parse(cleaned);
}

export async function generateMoreQuestions({
  category,
  resumeText,
  job,
}: GenerateMoreInput) {
  const prompt = `
You are an experienced interviewer.

Generate ONLY 5 NEW ${category} interview questions.

Resume:

${resumeText}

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

Rules:

- Questions must be different from common interview questions.
- Tailor them to this job.
- Include detailed answers.
- Include difficulty.
- Return JSON only.
- Do NOT wrap the JSON in markdown.
- Do NOT include any explanation before or after the JSON.

Return:

{
  "questions": [
    {
      "question": "",
      "answer": "",
      "difficulty": "Easy | Medium | Hard"
    }
  ]
}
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
        temperature: 0.5,
        response_format: {
          type: "json_object",
        },
      });

      return extractJSON(
        response.choices[0].message.content ?? ""
      );
    } catch (error: any) {
      lastError = error;

      console.log(`Retry ${attempt}/3...`);

      await new Promise((resolve) =>
        setTimeout(resolve, 1000 * attempt)
      );
    }
  }

  console.error("Interview Question Generation Error:", lastError);

  throw new Error("Failed to generate interview questions.");
}
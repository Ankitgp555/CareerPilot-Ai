import groq from "@/lib/ai/groq";

interface JobDetails {
  title: string;
  company: string;
  description: string;
  skills: string[];
  requirements: string[];
}

interface InterviewInput {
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

export async function generateInterviewQuestions({
  resumeText,
  job,
}: InterviewInput) {
  const prompt = `
You are an experienced Senior Technical Interviewer.

Your task is to generate interview questions based on BOTH:

1. Candidate Resume
2. Job Description

==========================
RESUME
==========================

${resumeText}

==========================
JOB TITLE
==========================

${job.title}

==========================
COMPANY
==========================

${job.company}

==========================
JOB DESCRIPTION
==========================

${job.description}

==========================
REQUIRED SKILLS
==========================

${job.skills.join(", ")}

==========================
REQUIREMENTS
==========================

${job.requirements.join(", ")}

Generate ONLY JSON.

Return exactly this format:

{
  "technicalQuestions":[
    {
      "question":"",
      "answer":"",
      "difficulty":"Easy | Medium | Hard"
    }
  ],

  "behavioralQuestions":[
    {
      "question":"",
      "answer":"",
      "difficulty":"Easy | Medium | Hard"
    }
  ],

  "hrQuestions":[
    {
      "question":"",
      "answer":"",
      "difficulty":"Easy | Medium | Hard"
    }
  ],

  "interviewTips":[
    ""
  ]
}

Rules:

Generate:

- 8 technical questions
- 5 behavioral questions
- 5 HR questions
- 8 interview tips

Answers should be detailed enough for interview preparation.

Do NOT use markdown.
Return JSON only.
Do NOT wrap the JSON in markdown.
Do NOT include any explanation before or after the JSON.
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
import groq from "./groq";
export async function analyzeResume(text: string) {
    const prompt = `
You are an ATS Resume Analyzer.

Return ONLY valid JSON.

{
  "atsScore": number,
  "strengths": string[],
  "weaknesses": string[],
  "missingSkills": string[],
  "grammar": string,
  "professionalism": string,
  "suggestions": string[]
}

Rules:
- ATS score must be between 0 and 100.
- Return 3-5 strengths.
- Return 3-5 weaknesses.
- Return 3-5 missing skills.
- Return 3-5 suggestions.
- Grammar: Excellent, Good, Average, or Poor.
- Professionalism: Excellent, Good, Average, or Poor.
- Do NOT return markdown.
- Do NOT explain anything.

Resume:

${text}
`;

    let lastError;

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
            });

            const output = response.choices[0].message.content ?? "";

            const cleaned = output
                .replace(/```json/g, "")
                .replace(/```/g, "")
                .trim();

            return JSON.parse(cleaned);
        } catch (error: any) {
            lastError = error;

            const status = error?.status;

            if (status !== 429 && status !== 503) {
                throw error;
            }

            console.log(`Retry ${attempt}/3...`);

            await new Promise((resolve) =>
                setTimeout(resolve, 2000 * attempt)
            );
        }
    }

    throw lastError;
}
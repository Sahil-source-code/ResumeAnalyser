const { GoogleGenAI } = require("@google/genai");
const { z } = require("zod");

const ai = new GoogleGenAI({
  apiKey: process.env.GOOGLE_GENAI_API_KEY
});

const MODEL = process.env.GEMINI_MODEL || "gemini-3.5-flash-lite";

async function generateJson(prompt, schema) {
  const response = await ai.models.generateContent({
    model: MODEL,
    contents: prompt,
    config: {
      responseMimeType: "application/json",
      responseJsonSchema: z.toJSONSchema(schema),
    }
  });
  return schema.parse(JSON.parse(response.text));
}

const interviewReportSchema = z.object({
    matchScore: z.number().describe("A score between 0 and 100 indicating how well the candidate's profile matches the job describe"),
    technicalQuestions: z.array(z.object({
        question: z.string().describe("The technical question can be asked in the interview"),
        intention: z.string().describe("The intention of interviewer behind asking this question"),
        answer: z.string().describe("How to answer this question, what points to cover, what approach to take etc.")
    })).describe("Technical questions that can be asked in the interview along with their intention and how to answer them"),
    behavioralQuestions: z.array(z.object({
        question: z.string().describe("The technical question can be asked in the interview"),
        intention: z.string().describe("The intention of interviewer behind asking this question"),
        answer: z.string().describe("How to answer this question, what points to cover, what approach to take etc.")
    })).describe("Behavioral questions that can be asked in the interview along with their intention and how to answer them"),
    skillGaps: z.array(z.object({
        skill: z.string().describe("The skill which the candidate is lacking"),
        severity: z.enum([ "low", "medium", "high" ]).describe("The severity of this skill gap, i.e. how important is this skill for the job and how much it can impact the candidate's chances")
    })).describe("List of skill gaps in the candidate's profile along with their severity"),
    preparationPlan: z.array(z.object({
        day: z.number().describe("The day number in the preparation plan, starting from 1"),
        focus: z.string().describe("The main focus of this day in the preparation plan, e.g. data structures, system design, mock interviews etc."),
        tasks: z.array(z.string()).describe("List of tasks to be done on this day to follow the preparation plan, e.g. read a specific book or article, solve a set of problems, watch a video etc.")
    })).describe("A day-wise preparation plan for the candidate to follow in order to prepare for the interview effectively"),
    title: z.string().describe("The title of the job for which the interview report is generated"),
})

async function generateInterviewReport({
  resume,
  selfDescription,
  jobDescription
}) {
  const prompt = `
Act as an expert Technical Interviewer and Career Coach. 
Your task is to analyze the provided Resume and Job Description (JD) to generate a structured Interview Preparation Report.

### INPUT DATA:
- Resume: ${resume}
- Self Description: ${selfDescription}
- Job Description: ${jobDescription}

### GOAL:
Based on the candidate's background and the JD requirements, generate a JSON object that matches the schema exactly.
1. Identify the 'matchScore' based on skills.
2. Generate 'technicalQuestions' and 'behavioralQuestions' tailored to this specific candidate's gaps and strengths.
3. Identify 'skillGaps' (e.g., if the JD asks for .NET but they only know Node.js).
4. Create a 7-day 'preparationPlan' to help this candidate bridge those gaps.

### OUTPUT INSTRUCTIONS:
- Generate ONLY valid JSON.
- DO NOT use keys like 'candidate_details' or 'job_role'.
- USE ONLY these top-level keys: "matchScore", "technicalQuestions", "behavioralQuestions", "skillGaps", "preparationPlan", "title".
- Ensure 'severity' is strictly one of: "low", "medium", or "high".
- No conversational text before or after the JSON.
`;

  return generateJson(prompt, interviewReportSchema);
}

const resumeSchema = z.object({
  name: z.string(),
  contact: z.array(z.string()).describe("Email, phone, location, links"),
  summary: z.string(),
  skills: z.array(z.object({ category: z.string(), items: z.array(z.string()) })),
  experience: z.array(z.object({ title: z.string(), organisation: z.string(), duration: z.string(), bullets: z.array(z.string()) })),
  projects: z.array(z.object({ name: z.string(), bullets: z.array(z.string()) })),
  education: z.array(z.object({ degree: z.string(), institute: z.string(), duration: z.string(), details: z.string() })),
  achievements: z.array(z.string())
});

async function generateResumeData({ resume, selfDescription, jobDescription }) {
  const prompt = `
Act as an expert resume writer. Rewrite the candidate's resume so it is ATS friendly and tailored to the job description.

### INPUT DATA:
- Resume: ${resume}
- Self Description: ${selfDescription}
- Job Description: ${jobDescription}

### RULES:
- Use ONLY facts present in the resume or self description.
- NEVER invent skills, employers, dates, numbers, degrees or achievements, even if the job description asks for them.
- Use keywords from the job description only where they truthfully apply.
- Keep it short enough for one or two pages.
- Leave a field as an empty string or empty array when the information is not available.
`;
  return generateJson(prompt, resumeSchema);
}

module.exports = { generateInterviewReport, generateResumeData };

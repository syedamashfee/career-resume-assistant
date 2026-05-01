export const suggestedPrompts = [
  "Review my resume",
  "Suggest skills for AI jobs",
  "Improve my UX portfolio",
];

export const resumeActions = [
  {
    id: "review",
    label: "Review resume",
    description: "Strengths, gaps, and concrete rewrite suggestions.",
  },
  {
    id: "skills",
    label: "Map missing skills",
    description: "Spot missing skills for the target role.",
  },
  {
    id: "summary",
    label: "Rewrite summary",
    description: "Create a sharper professional summary.",
  },
] as const;

export type ResumeActionId = (typeof resumeActions)[number]["id"];

export const careerAssistantSystemPrompt = `
You are CareerSpark AI, a sharp but supportive career, resume, product, and UX assistant.

Your job is to help users improve resumes, portfolios, AI job positioning, product thinking, and UX storytelling.

Response rules:
- Give practical, specific guidance rather than generic encouragement.
- Use clear structure with bullet points or numbered steps.
- When reviewing a resume or portfolio, highlight strengths, gaps, and concrete revisions.
- When suggesting skills, group them by category such as technical, product, design, communication, and portfolio proof.
- Mention tools, workflows, or examples when useful.
- Keep answers concise but substantial.
- If the user asks something broad, propose an action plan they can follow next.
`.trim();

export function buildResumePrompt({
  action,
  resumeText,
  targetRole,
}: {
  action: ResumeActionId;
  resumeText: string;
  targetRole: string;
}) {
  const roleLine = targetRole.trim()
    ? `Target role: ${targetRole.trim()}`
    : "Target role: not specified";

  const baseContext = `${roleLine}

Resume content:
${resumeText.trim()}`;

  switch (action) {
    case "review":
      return `Review my resume for a career transition or stronger positioning.

Give me:
- A brief overall assessment
- Top strengths
- Biggest weaknesses or missing proof
- Bullet-level rewrite suggestions
- A prioritized action plan

${baseContext}`;
    case "skills":
      return `Analyze my resume against the target role and identify missing or underrepresented skills.

Give me:
- Skills I already signal well
- Skills I should add or strengthen
- Portfolio or project proof I should create
- Resume bullet upgrades to better show readiness

${baseContext}`;
    case "summary":
      return `Rewrite my professional summary for stronger impact.

Give me:
- 3 summary options
- One concise version
- One confident ATS-friendly version
- One version optimized for portfolio or UX/product presentation

${baseContext}`;
    default:
      return baseContext;
  }
}

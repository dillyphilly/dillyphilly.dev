/** Facts that appear on more than one page. Edit them here, once. */
export const profile = {
  name: "Dylan Phillips",
  role: "Tech Lead, Data Transformations",
  company: "Wingbrace",
  location: "Massachusetts",
  timezone: "Eastern time",
  email: "dylan@dillyphilly.dev",
  linkedin: "https://www.linkedin.com/in/dillyphilly",
  site: "https://dillyphilly.dev",
  headline: "I turn complicated data into tools people actually use.",
} as const;

export const education = [
  {
    degree: "M.S. Data Science",
    school: "Worcester Polytechnic Institute",
    start: "Jan 2023",
    end: "Dec 2024",
  },
  {
    degree: "B.S. Computer Science",
    school: "Worcester Polytechnic Institute",
    start: "Aug 2020",
    end: "May 2024",
  },
] as const;

export const gpa = "3.8 GPA";

/** Skills, grouped by what they're for, each with the places they were used. */
export const skills = [
  {
    name: "Data & pipelines",
    tools: ["Python", "ETL", "SQL", "PostgreSQL", "scikit-learn", "PyTorch"],
    where: "Pipelines at Wingbrace and TAARCOM, segmentation models for The Hanover",
  },
  {
    name: "AI products",
    tools: ["LangChain", "LangGraph", "AWS Bedrock", "Whisper", "Chainlit"],
    where: "Document and speech tools at SOCOTEC",
  },
  {
    name: "Web & mobile",
    tools: ["TypeScript", "React", "React Native", "Vue", "Django", "Flask"],
    where: "Apps at Wingbrace, SOCOTEC and 5280",
  },
  {
    name: "Shipping it",
    tools: ["Docker", "CI/CD", "AWS", "Git"],
    where: "Container tooling at Wingbrace, release pipelines at 5280",
  },
  {
    name: "Design & people",
    tools: ["Figma", "UX design", "Accessibility", "Project management"],
    where: "UX at SOCOTEC, a team of five at Wingbrace",
  },
] as const;

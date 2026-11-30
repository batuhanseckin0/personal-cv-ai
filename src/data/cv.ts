/**
 * Single source of truth for both the CV page UI and the AI chatbot's grounded context.
 * Replace the sample entries below with your own verified personal, experience, and project details.
 */

export interface SocialLink {
  label: string;
  url: string;
  handle: string;
}

export interface ExperienceItem {
  id: string;
  role: string;
  company: string;
  location: string;
  period: string;
  summary: string;
  highlights: string[];
  technologies: string[];
}

export interface ProjectItem {
  id: string;
  name: string;
  tagline: string;
  description: string;
  highlights: string[];
  technologies: string[];
  repoUrl?: string;
  liveUrl?: string;
}

export interface SkillGroup {
  category: string;
  items: string[];
}

export interface EducationItem {
  degree: string;
  institution: string;
  location: string;
  period: string;
  details?: string;
}

export interface CvProfile {
  name: string;
  title: string;
  location: string;
  availability: string;
  email: string;
  summary: string;
  links: SocialLink[];
  experience: ExperienceItem[];
  projects: ProjectItem[];
  skills: SkillGroup[];
  education: EducationItem[];
  languages: { name: string; level: string }[];
  starterQuestions: string[];
}

export const cvData: CvProfile = {
  name: "Batuhan Seçkin",
  title: "Management Information Systems Student at Boğaziçi University",
  location: "Istanbul, Turkey",
  availability: "Open to Internships & Software / AI Roles",
  email: "batuhanseckin05@gmail.com",
  summary:
    "Management Information Systems undergraduate at Boğaziçi University focused on building reliable web applications, clean APIs, and practical AI-assisted products with TypeScript, React, Next.js, and Python.",
  links: [
    {
      label: "GitHub",
      url: "https://github.com/batuhanseckin0",
      handle: "github.com/batuhanseckin0",
    },
    {
      label: "LinkedIn",
      url: "https://www.linkedin.com/in/batuhan-seçkin-23038131b",
      handle: "linkedin.com/in/batuhan-seçkin-23038131b",
    },
  ],
  experience: [],
  projects: [
    {
      id: "proj-cv-ai",
      name: "AI-Powered Interactive CV",
      tagline: "Personal resume site with a grounded streaming AI assistant",
      description:
        "Single-service Next.js application combining a print-ready resume interface with a server-side grounded chatbot and per-IP rate limiting.",
      highlights: [
        "Single source of truth schema shared between UI components and LLM system prompt.",
        "Streaming Server-Sent Events (SSE) endpoint with Zod input validation and sliding-window rate limits.",
      ],
      technologies: ["Next.js", "TypeScript", "Tailwind CSS", "Zod", "Render"],
      repoUrl: "https://github.com/batuhanseckin0/personal-cv-ai",
    },
  ],
  skills: [
    {
      category: "Languages",
      items: ["TypeScript", "JavaScript", "Python", "SQL", "HTML/CSS"],
    },
    {
      category: "Frontend",
      items: ["Next.js", "React", "Tailwind CSS", "Responsive Design", "Accessibility"],
    },
    {
      category: "Backend & AI",
      items: ["Node.js", "FastAPI", "REST APIs", "SSE Streaming", "Prompt Grounding", "Zod"],
    },
    {
      category: "DevOps & Tooling",
      items: ["Git", "GitHub CLI", "Docker", "Render", "PostgreSQL"],
    },
  ],
  education: [
    {
      degree: "B.S. in Management Information Systems",
      institution: "Boğaziçi University",
      location: "Istanbul, Turkey",
      period: "Present",
      details:
        "Undergraduate student focusing on software engineering, information systems, databases, and AI-assisted products.",
    },
  ],
  languages: [
    { name: "Turkish", level: "Native" },
    { name: "English", level: "Professional Working Proficiency" },
  ],
  starterQuestions: [
    "Tell me about your background at Boğaziçi University.",
    "What is your primary tech stack?",
    "Tell me about your AI-Powered Interactive CV project.",
    "Are you open to internship opportunities?",
  ],
};

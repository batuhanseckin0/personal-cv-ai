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
  email: "hello@example.com",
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
      url: "https://linkedin.com/in/yourusername",
      handle: "linkedin.com/in/yourusername",
    },
  ],
  experience: [
    {
      id: "exp-1",
      role: "Full-Stack Software Engineer (Sample)",
      company: "Example Tech Studio",
      location: "Istanbul / Remote",
      period: "2024 – Present",
      summary:
        "Designing and shipping customer-facing TypeScript/Next.js web applications and backend services.",
      highlights: [
        "Built end-to-end full-stack features with Next.js App Router, PostgreSQL, and REST/SSE APIs.",
        "Improved API reliability with strict schema validation, rate limiting, and automated integration tests.",
        "Integrated streaming LLM assistants grounded in structured domain data.",
      ],
      technologies: ["TypeScript", "Next.js", "React", "Node.js", "PostgreSQL", "Docker"],
    },
    {
      id: "exp-2",
      role: "Software Developer Intern (Sample)",
      company: "Example Digital Labs",
      location: "Istanbul",
      period: "2023 – 2024",
      summary:
        "Contributed to internal dashboards, automated testing pipelines, and Python data scripts.",
      highlights: [
        "Developed reusable React UI components and responsive layouts using Tailwind CSS.",
        "Built Python automation utilities to clean and validate structured datasets.",
      ],
      technologies: ["React", "TypeScript", "Python", "Tailwind CSS", "Git"],
    },
  ],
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
    {
      id: "proj-task-api",
      name: "Workflow & Task Tracker (Sample)",
      tagline: "Collaborative task board with role-based access and REST API",
      description:
        "Full-stack web application for team sprint tracking with filtering, audit logs, and automated CI checks.",
      highlights: [
        "Implemented clean modular API routes with comprehensive unit and route-level tests.",
        "Designed responsive keyboard-accessible UI with light and dark themes.",
      ],
      technologies: ["React", "Node.js", "PostgreSQL", "GitHub Actions"],
      repoUrl: "https://github.com/yourusername/task-tracker",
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
    "Summarize your software engineering experience.",
    "What is your primary tech stack?",
    "Tell me about your AI-Powered Interactive CV project.",
    "Are you open to new engineering roles?",
  ],
};

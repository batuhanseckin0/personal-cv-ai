import { Briefcase, Sparkles } from "lucide-react";
import type { ExperienceItem } from "@/data/cv";

interface ExperienceSectionProps {
  items: ExperienceItem[];
  onAskAbout: (prompt: string) => void;
}

export function ExperienceSection({ items, onAskAbout }: ExperienceSectionProps) {
  return (
    <section className="print-reset rounded-2xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900">
      <div className="mb-5 flex items-center gap-2.5">
        <Briefcase className="h-5 w-5 text-indigo-600 dark:text-indigo-400" />
        <h2 className="text-xl font-semibold tracking-tight text-slate-900 dark:text-white">
          Experience
        </h2>
      </div>

      <div className="space-y-6">
        {items.map((exp) => (
          <article
            key={exp.id}
            className="relative border-l-2 border-slate-200 pl-5 dark:border-slate-700"
          >
            <span className="absolute -left-[7px] top-1.5 h-3 w-3 rounded-full border-2 border-white bg-indigo-600 dark:border-slate-900 dark:bg-indigo-400" />

            <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between">
              <div>
                <h3 className="text-base font-semibold text-slate-900 dark:text-white">
                  {exp.role}
                </h3>
                <p className="text-sm font-medium text-slate-600 dark:text-slate-300">
                  {exp.company} · {exp.location}
                </p>
              </div>
              <span className="text-xs font-medium text-slate-500 dark:text-slate-400">
                {exp.period}
              </span>
            </div>

            <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">{exp.summary}</p>

            <ul className="mt-2.5 list-disc space-y-1 pl-4 text-sm text-slate-600 dark:text-slate-300">
              {exp.highlights.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>

            <div className="mt-3 flex flex-wrap items-center justify-between gap-2">
              <div className="flex flex-wrap gap-1.5">
                {exp.technologies.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-md bg-slate-100 px-2 py-0.5 text-xs font-medium text-slate-700 dark:bg-slate-800 dark:text-slate-300"
                  >
                    {tech}
                  </span>
                ))}
              </div>

              <button
                type="button"
                onClick={() =>
                  onAskAbout(`Tell me more about your role at ${exp.company} (${exp.role}).`)
                }
                className="no-print inline-flex items-center gap-1 text-xs font-medium text-indigo-600 hover:text-indigo-500 dark:text-indigo-400"
              >
                <Sparkles className="h-3.5 w-3.5" />
                Ask AI
              </button>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

import { GraduationCap, Languages } from "lucide-react";
import type { EducationItem } from "@/data/cv";

interface EducationSectionProps {
  education: EducationItem[];
  languages: { name: string; level: string }[];
}

export function EducationSection({ education, languages }: EducationSectionProps) {
  return (
    <section className="print-reset rounded-2xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900">
      <div className="mb-4 flex items-center gap-2.5">
        <GraduationCap className="h-5 w-5 text-indigo-600 dark:text-indigo-400" />
        <h2 className="text-xl font-semibold tracking-tight text-slate-900 dark:text-white">
          Education & Languages
        </h2>
      </div>

      <div className="space-y-4">
        {education.map((edu) => (
          <div key={edu.degree} className="space-y-1">
            <div className="flex flex-col gap-0.5 sm:flex-row sm:items-baseline sm:justify-between">
              <h3 className="text-sm font-semibold text-slate-900 dark:text-white">{edu.degree}</h3>
              <span className="text-xs text-slate-500 dark:text-slate-400">{edu.period}</span>
            </div>
            <p className="text-sm text-slate-600 dark:text-slate-300">
              {edu.institution} · {edu.location}
            </p>
            {edu.details ? (
              <p className="text-xs text-slate-500 dark:text-slate-400">{edu.details}</p>
            ) : null}
          </div>
        ))}

        <div className="border-t border-slate-200 pt-4 dark:border-slate-800">
          <div className="mb-2 flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
            <Languages className="h-3.5 w-3.5" />
            Languages
          </div>
          <ul className="space-y-1 text-sm text-slate-700 dark:text-slate-300">
            {languages.map((lang) => (
              <li key={lang.name} className="flex items-center justify-between">
                <span>{lang.name}</span>
                <span className="text-xs text-slate-500 dark:text-slate-400">{lang.level}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

import { Wrench } from "lucide-react";
import type { SkillGroup } from "@/data/cv";

interface SkillsSectionProps {
  groups: SkillGroup[];
}

export function SkillsSection({ groups }: SkillsSectionProps) {
  return (
    <section className="print-reset rounded-2xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900">
      <div className="mb-4 flex items-center gap-2.5">
        <Wrench className="h-5 w-5 text-indigo-600 dark:text-indigo-400" />
        <h2 className="text-xl font-semibold tracking-tight text-slate-900 dark:text-white">
          Skills
        </h2>
      </div>

      <div className="space-y-4">
        {groups.map((group) => (
          <div key={group.category}>
            <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
              {group.category}
            </h3>
            <div className="mt-2 flex flex-wrap gap-1.5">
              {group.items.map((skill) => (
                <span
                  key={skill}
                  className="rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-1 text-xs font-medium text-slate-700 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200"
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

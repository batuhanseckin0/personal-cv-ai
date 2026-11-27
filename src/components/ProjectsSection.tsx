import { ExternalLink, FolderGit2, Sparkles } from "lucide-react";
import type { ProjectItem } from "@/data/cv";

interface ProjectsSectionProps {
  items: ProjectItem[];
  onAskAbout: (prompt: string) => void;
}

export function ProjectsSection({ items, onAskAbout }: ProjectsSectionProps) {
  return (
    <section className="print-reset rounded-2xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900">
      <div className="mb-5 flex items-center gap-2.5">
        <FolderGit2 className="h-5 w-5 text-indigo-600 dark:text-indigo-400" />
        <h2 className="text-xl font-semibold tracking-tight text-slate-900 dark:text-white">
          Projects
        </h2>
      </div>

      <div className={items.length === 1 ? "grid gap-4" : "grid gap-4 sm:grid-cols-2"}>
        {items.map((project) => (
          <article
            key={project.id}
            className="print-reset flex flex-col justify-between rounded-xl border border-slate-200 bg-slate-50/70 p-5 dark:border-slate-800 dark:bg-slate-800/40"
          >
            <div>
              <div className="flex items-start justify-between gap-2">
                <div>
                  <h3 className="text-base font-semibold text-slate-900 dark:text-white">
                    {project.name}
                  </h3>
                  <p className="text-xs font-medium text-indigo-600 dark:text-indigo-400">
                    {project.tagline}
                  </p>
                </div>

                <div className="flex items-center gap-2">
                  {project.repoUrl ? (
                    <a
                      href={project.repoUrl}
                      target="_blank"
                      rel="noreferrer"
                      aria-label={`${project.name} repository`}
                      className="text-slate-500 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white"
                    >
                      <ExternalLink className="h-4 w-4" />
                    </a>
                  ) : null}
                </div>
              </div>

              <p className="mt-2.5 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                {project.description}
              </p>

              <ul className="mt-2.5 list-disc space-y-1 pl-4 text-xs text-slate-600 dark:text-slate-300">
                {project.highlights.map((bullet) => (
                  <li key={bullet}>{bullet}</li>
                ))}
              </ul>
            </div>

            <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-slate-200/80 pt-3 dark:border-slate-700/60">
              <div className="flex flex-wrap gap-1.5">
                {project.technologies.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-md bg-white px-2 py-0.5 text-xs font-medium text-slate-700 ring-1 ring-slate-200 dark:bg-slate-900 dark:text-slate-300 dark:ring-slate-700"
                  >
                    {tech}
                  </span>
                ))}
              </div>

              <button
                type="button"
                onClick={() =>
                  onAskAbout(`Explain the architecture and key details of ${project.name}.`)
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

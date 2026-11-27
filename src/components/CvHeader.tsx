"use client";

import { Download, ExternalLink, Mail, MapPin, MessageSquareText, Moon, Sun } from "lucide-react";
import type { CvProfile } from "@/data/cv";

interface CvHeaderProps {
  profile: CvProfile;
  isDark: boolean;
  onToggleTheme: () => void;
  onOpenChat: (initialPrompt?: string) => void;
}

export function CvHeader({ profile, isDark, onToggleTheme, onOpenChat }: CvHeaderProps) {
  return (
    <header className="print-reset rounded-2xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900 sm:p-8">
      <div className="flex flex-col gap-6 sm:flex-row sm:items-start sm:justify-between">
        <div className="space-y-3">
          <div className="inline-flex items-center gap-2 rounded-full border border-emerald-200 bg-emerald-50 px-3 py-1 text-xs font-medium text-emerald-700 dark:border-emerald-900/60 dark:bg-emerald-950/60 dark:text-emerald-300">
            <span className="h-2 w-2 rounded-full bg-emerald-500" />
            {profile.availability}
          </div>

          <div>
            <h1 className="text-3xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-4xl">
              {profile.name}
            </h1>
            <p className="mt-1 text-lg font-medium text-indigo-600 dark:text-indigo-400">
              {profile.title}
            </p>
          </div>

          <p className="max-w-2xl text-sm leading-relaxed text-slate-600 dark:text-slate-300 sm:text-base">
            {profile.summary}
          </p>

          <div className="flex flex-wrap items-center gap-x-5 gap-y-2 pt-1 text-sm text-slate-600 dark:text-slate-300">
            <span className="inline-flex items-center gap-1.5">
              <MapPin className="h-4 w-4 text-slate-400" />
              {profile.location}
            </span>
            <a
              href={`mailto:${profile.email}`}
              className="inline-flex items-center gap-1.5 hover:text-indigo-600 dark:hover:text-indigo-400"
            >
              <Mail className="h-4 w-4 text-slate-400" />
              {profile.email}
            </a>
            {profile.links.map((link) => (
              <a
                key={link.label}
                href={link.url}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 hover:text-indigo-600 dark:hover:text-indigo-400"
              >
                <ExternalLink className="h-3.5 w-3.5 text-slate-400" />
                {link.handle}
              </a>
            ))}
          </div>
        </div>

        <div className="no-print flex flex-wrap items-center gap-2 sm:flex-col sm:items-end">
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={onToggleTheme}
              aria-label={isDark ? "Switch to light theme" : "Switch to dark theme"}
              className="inline-flex items-center justify-center rounded-xl border border-slate-200 bg-slate-50 p-2.5 text-slate-700 transition hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700"
            >
              {isDark ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
            </button>

            <button
              type="button"
              onClick={() => window.print()}
              className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-sm font-medium text-slate-700 transition hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700"
            >
              <Download className="h-4 w-4" />
              Save PDF
            </button>
          </div>

          <button
            type="button"
            onClick={() => onOpenChat()}
            className="inline-flex items-center gap-2 rounded-xl bg-indigo-600 px-4 py-2.5 text-sm font-medium text-white shadow-sm transition hover:bg-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2 dark:focus:ring-offset-slate-900"
          >
            <MessageSquareText className="h-4 w-4" />
            Ask AI About My CV
          </button>
        </div>
      </div>
    </header>
  );
}

"use client";

import { useEffect, useState } from "react";
import type { CvProfile } from "@/data/cv";
import { ChatWidget } from "@/components/ChatWidget";
import { CvHeader } from "@/components/CvHeader";
import { EducationSection } from "@/components/EducationSection";
import { ExperienceSection } from "@/components/ExperienceSection";
import { ProjectsSection } from "@/components/ProjectsSection";
import { SkillsSection } from "@/components/SkillsSection";

interface CvPageClientProps {
  profile: CvProfile;
}

export function CvPageClient({ profile }: CvPageClientProps) {
  const [isDark, setIsDark] = useState(false);
  const [isChatOpen, setIsChatOpen] = useState(false);
  const [pendingPrompt, setPendingPrompt] = useState<string | null>(null);

  useEffect(() => {
    const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
    setIsDark(prefersDark);
    document.documentElement.classList.toggle("dark", prefersDark);
  }, []);

  const handleToggleTheme = () => {
    setIsDark((prev) => {
      const next = !prev;
      document.documentElement.classList.toggle("dark", next);
      return next;
    });
  };

  const handleOpenChat = (initialPrompt?: string) => {
    if (initialPrompt) {
      setPendingPrompt(initialPrompt);
    }
    setIsChatOpen(true);
  };

  return (
    <main className="mx-auto min-h-screen max-w-5xl px-4 py-8 sm:px-6 lg:px-8">
      <div className="space-y-6">
        <CvHeader
          profile={profile}
          isDark={isDark}
          onToggleTheme={handleToggleTheme}
          onOpenChat={handleOpenChat}
        />

        <div className="grid gap-6 lg:grid-cols-3">
          <div className="space-y-6 lg:col-span-2">
            {profile.experience.length > 0 ? (
              <ExperienceSection items={profile.experience} onAskAbout={handleOpenChat} />
            ) : null}
            <ProjectsSection items={profile.projects} onAskAbout={handleOpenChat} />
          </div>

          <div className="space-y-6">
            <SkillsSection groups={profile.skills} />
            <EducationSection education={profile.education} languages={profile.languages} />
          </div>
        </div>
      </div>

      <ChatWidget
        ownerName={profile.name}
        starterQuestions={profile.starterQuestions}
        isOpen={isChatOpen}
        pendingPrompt={pendingPrompt}
        onClearPendingPrompt={() => setPendingPrompt(null)}
        onOpenChange={setIsChatOpen}
      />
    </main>
  );
}

import React from "react";
import { Hero } from "@/components/ui/hero";
import { StorySection } from "@/components/ui/story-section";
import { ClientProjectsSection } from "@/components/ui/client-projects-section";
import { SkillsMarquee } from "@/components/ui/skills-marquee";
import { SkillsBento } from "@/components/ui/skills-bento";
import { ServicesFlashcards } from "@/components/ui/services-flashcards";
import { ExperienceSection } from "@/components/ui/experience-section";
import { clipKeys, clipVersion } from "@/data/clips";
import { portfolio, type ReelSection } from "@/data/portfolio";
import { getDriveSections } from "@/lib/drive";
import { Footer } from "@/components/ui/footer";

/**
 * Reels from Drive. If Drive can't be read during a build, use the list saved in `portfolio.ts`.
 * On the live site the error is passed on, so Next.js keeps serving the last good page.
 */
const loadSections = async () => {
  try {
    return await getDriveSections(portfolio.reelSections, portfolio.drive);
  } catch (error) {
    if (process.env.NODE_ENV === "production" && process.env.NEXT_PHASE !== "phase-production-build") throw error;
    console.warn("Google Drive could not be read, using the saved reel list.", error);
    return portfolio.reelSections;
  }
};

/** Adds the light clip that plays on scroll to every reel that has one. */
const withClips = (sections: ReelSection[]): ReelSection[] =>
  sections.map((s) => ({
    ...s,
    reels: s.reels.map((r) => {
      const key = r.driveId ?? r.slug;
      return clipKeys.has(key) ? { ...r, clip: `/clips/${key}.mp4?v=${clipVersion}` } : r;
    }),
  }));

export const HomeView = async () => {
  const sections = withClips(await loadSections());
  return (
    <main className="min-h-lvh flex flex-col items-center bg-background text-foreground overflow-hidden">
      <Hero />
      <StorySection />
      <SkillsMarquee />
      <SkillsBento />
      <ClientProjectsSection sections={sections} />
      <ServicesFlashcards />
      <ExperienceSection />
      <Footer />
    </main>
  );
};

import { createFileRoute } from "@tanstack/react-router";
import { Navbar } from "@/components/landing/Navbar";
import { HeroSection } from "@/components/landing/HeroSection";
import { SakuraTrees } from "@/components/landing/SakuraTrees";
import { WorkSection } from "@/components/landing/WorkSection";
import { VideosSection } from "@/components/landing/VideosSection";
import { AchievementsSection } from "@/components/landing/AchievementsSection";
import { EducationSection } from "@/components/landing/EducationSection";
import { JournalSection } from "@/components/landing/JournalSection";
import { FooterSection } from "@/components/landing/FooterSection";

export const Route = createFileRoute("/")({
  component: Index,
});

function Index() {
  return (
    <div className="portfolio">
      <Navbar />
      <main>
        <div className="sakura-garden">
          <SakuraTrees />
          <HeroSection />
        </div>
        <WorkSection />
        <VideosSection />
        <AchievementsSection />
        <EducationSection />
        <JournalSection />
      </main>
      <FooterSection />
    </div>
  );
}

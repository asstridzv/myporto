import { createFileRoute } from "@tanstack/react-router";
import { Navbar } from "@/components/landing/Navbar";
import { HeroSection } from "@/components/landing/HeroSection";
import { WorkSection } from "@/components/landing/WorkSection";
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
        <HeroSection />
        <WorkSection />
        <EducationSection />
        <JournalSection />
      </main>
      <FooterSection />
    </div>
  );
}

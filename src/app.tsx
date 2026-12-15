import React from "react";

import { Navigation } from "./components/navigation";
import { HeroSection } from "./components/hero-section";
import { CaseStudiesSection } from "./components/case-studies-section";
import { ProjectsSection } from "./components/projects-section";
import { ResearchSection } from "./components/research-section";
import { ExperienceSection } from "./components/experience-section";
import { RecognitionSection } from "./components/recognition-section";
import { ContactSection } from "./components/contact-section";

export default function App() {
  return (
    <div className="min-h-screen bg-oat font-sans text-ink">
      <Navigation />

      <main id="main" tabIndex={-1} className="outline-none">
        <HeroSection />
        <CaseStudiesSection />
        <ProjectsSection />
        <ResearchSection />
        <ExperienceSection />
        <RecognitionSection />
      </main>

      <ContactSection />
    </div>
  );
}

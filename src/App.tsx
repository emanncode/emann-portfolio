import { useState } from "react";
import Navbar from "@/components/layout/navbar/Navbar";

import Hero from "@/components/sections/hero/Hero";
import AboutSection from "@/components/sections/about/AboutSection";
import ProjectsSection from "@/components/sections/projects/ProjectsSection";
import SkillsSection from "@/components/sections/skills/SkillsSection";
import ExperienceSection from "@/components/sections/experience/ExperienceSection";
import ContactSection from "@/components/sections/contact/ContactSection";
import FooterSection from "@/components/sections/footer/FooterSection";

import Grain from "@/components/providers/Grain";
import PageTransition from "@/components/providers/PageTransition";

import Divider from "@/components/ui/divider/Divider";

import IntroLoader from "@/components/loaders/IntroLoader";
import PortfolioRedirectModal from "@/components/modals/PortfolioRedirectModal";

export default function App() {
  const [showRedirectModal, setShowRedirectModal] = useState(true);

  if (showRedirectModal) {
    return (
      <main className="min-h-screen bg-bg text-text">
        <PortfolioRedirectModal onContinue={() => setShowRedirectModal(false)} />
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-bg text-text">
      <IntroLoader />

      <Grain />

      <Navbar />

      <PageTransition>
        <Hero />
        <Divider />
        <AboutSection />
        <Divider />
        <ProjectsSection />
        <Divider />
        <SkillsSection />
        <Divider />
        <ExperienceSection />
        <Divider />
        <ContactSection />
        <Divider />
        <FooterSection />
      </PageTransition>
    </main>
  );
}

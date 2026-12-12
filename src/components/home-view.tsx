"use client";

import { EditorialBand } from "@/components/editorial-band";
import { HeroSection } from "@/components/hero-section";
import { SelectedProjects } from "@/components/selected-projects";

export function HomeView() {
  return (
    <>
      <HeroSection />
      <SelectedProjects />
      <EditorialBand />
    </>
  );
}

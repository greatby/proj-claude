import CardsSection from "@/components/CardsSection";
import ExcelTeams from "@/components/ExcelTeams";
import Features from "@/components/Features";
import Footer from "@/components/Footer";
import HelpSection from "@/components/HelpSection";
import Hero from "@/components/Hero";
import HowUse from "@/components/HowTo";
import LearnSection from "@/components/LearnSection";
import ClaudeModelsSection from "@/components/ModelSection";
import Navbar from "@/components/Navbar";
import Testimonials from "@/components/Testimonials";
import React from "react";

const LandingPage = () => {
  return (
    <>
      <Navbar />
      <Hero />
      <ExcelTeams />
      <Features />
      <HelpSection />
      <HowUse />
      <ClaudeModelsSection />
      <CardsSection />
      <LearnSection />
      <Testimonials />
      <Footer />
    </>
  );
};

export default LandingPage;

import React, { useState } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import WorkflowSection from './components/WorkflowSection';
import InteractiveServices from './components/InteractiveServices';
import ProjectsSection from './components/ProjectsSection';
import ExperienceSection from './components/ExperienceSection';
import SkillsSection from './components/SkillsSection';
import ContactSection from './components/ContactSection';
import Footer from './components/Footer';
import ConsultationModal from './components/ConsultationModal';

export default function App() {
  const [isConsultationOpen, setIsConsultationOpen] = useState(false);

  return (
    <div className="portfolio-app-root">
      {/* Fixed Sticky Glassmorphism Header */}
      <Navbar onOpenConsultation={() => setIsConsultationOpen(true)} />

      <main>
        {/* Vibrant Purple & Yellow Accent Hero */}
        <Hero onOpenConsultation={() => setIsConsultationOpen(true)} />

        {/* 3 Clean White Cards Workflow */}
        <WorkflowSection />

        {/* Dynamic Mind-map & Live Analytics Preview Section */}
        <InteractiveServices />

        {/* Data Analytics Projects Showcase (Superstore & Parch & Posey) */}
        <ProjectsSection />

        {/* Career Journey & Education Section */}
        <ExperienceSection />

        {/* Technical & Soft Skills Matrix */}
        <SkillsSection />

        {/* Contact & Consultation Panel */}
        <ContactSection />
      </main>

      {/* Modern Footer */}
      <Footer />

      {/* Consultation Booking Modal */}
      <ConsultationModal
        isOpen={isConsultationOpen}
        onClose={() => setIsConsultationOpen(false)}
      />
    </div>
  );
}

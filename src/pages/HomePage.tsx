import React from 'react';
import { HeroSection } from '../components/HeroSection';
import { AboutSection } from '../components/AboutSection';
import { SelectedWorkSection } from '../components/SelectedWorkSection';
import { ToolsSection } from '../components/ToolsSection';
import { ProcessSection } from '../components/ProcessSection';
import { CvSection } from '../components/CvSection';
import { TestimonialsSection } from '../components/TestimonialsSection';
import { ContactSection } from '../components/ContactSection';

export const HomePage: React.FC = () => {
  return (
    <div className="w-full">
      {/* 1. Hero Section */}
      <div id="home" className="scroll-mt-16">
        <HeroSection />
      </div>

      {/* 2. About Section */}
      <AboutSection />

      {/* 3. Featured Work / Case Studies (01 JMA Autos, 02 UI/UX Design, 03 Creative Showcase) */}
      <SelectedWorkSection />

      {/* 4. Tools & Technologies */}
      <ToolsSection />

      {/* 5. My Process / How I Work */}
      <ProcessSection />

      {/* 6. CV Section */}
      <CvSection />

      {/* 7. Client Reviews / Testimonials */}
      <TestimonialsSection />

      {/* 8. Contact Section / Footer */}
      <ContactSection />
    </div>
  );
};



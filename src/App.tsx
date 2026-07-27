import React, { useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation, useNavigate } from 'react-router-dom';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { Navbar } from './components/Navbar';
import { ScrollToTop } from './components/ScrollToTop';
import { SeoManager } from './components/SeoManager';

import { HomePage } from './pages/HomePage';

import { JmaAutosPage } from './pages/JmaAutosPage';
import { UxMasterPage } from './pages/UxMasterPage';
import { PersonalBrandPage } from './pages/PersonalBrandPage';

const RedirectToSection: React.FC<{ sectionId: string }> = ({ sectionId }) => {
  const navigate = useNavigate();
  useEffect(() => {
    navigate(`/#${sectionId}`, { replace: true });
  }, [sectionId, navigate]);
  return <HomePage />;
};

function AnimatedRoutes() {
  const location = useLocation();
  const shouldReduceMotion = useReducedMotion();

  return (
    <AnimatePresence mode="wait">
      <motion.div
        key={location.pathname}
        initial={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: 8 }}
        animate={shouldReduceMotion ? { opacity: 1 } : { opacity: 1, y: 0 }}
        exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: -8 }}
        transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
        className="w-full flex-1"
      >
        <Routes location={location}>
          <Route path="/" element={<HomePage />} />
          <Route path="/about" element={<RedirectToSection sectionId="about" />} />
          <Route path="/work" element={<RedirectToSection sectionId="work" />} />
          <Route path="/creative-showcase" element={<RedirectToSection sectionId="creative-showcase" />} />
          <Route path="/tools" element={<RedirectToSection sectionId="tools" />} />
          <Route path="/process" element={<RedirectToSection sectionId="process" />} />
          <Route path="/cv" element={<RedirectToSection sectionId="cv" />} />
          <Route path="/resume" element={<RedirectToSection sectionId="cv" />} />
          <Route path="/reviews" element={<RedirectToSection sectionId="reviews" />} />
          <Route path="/testimonials" element={<RedirectToSection sectionId="reviews" />} />
          <Route path="/contact" element={<RedirectToSection sectionId="contact" />} />

          {/* Case Studies */}
          <Route path="/work/jma-autos" element={<JmaAutosPage />} />
          <Route path="/projects/jma-autos" element={<JmaAutosPage />} />
          <Route path="/work/uiux" element={<UxMasterPage />} />
          <Route path="/work/ux-master" element={<UxMasterPage />} />
          <Route path="/projects/ux-master" element={<UxMasterPage />} />
          <Route path="/work/creative-showcase" element={<PersonalBrandPage />} />
          <Route path="/work/personal-brand" element={<PersonalBrandPage />} />
          <Route path="/projects/personal-brand" element={<PersonalBrandPage />} />

          {/* Fallback */}
          <Route path="*" element={<HomePage />} />
        </Routes>
      </motion.div>
    </AnimatePresence>
  );
}

export default function App() {
  return (
    <Router>
      <ScrollToTop />
      <SeoManager />
      <div className="min-h-screen bg-white text-[#1D1D1F] selection:bg-[#1D1D1F] selection:text-white font-sans antialiased flex flex-col">
        {/* Fixed Header / Navigation */}
        <Navbar />

        {/* Page Content Routes */}
        <main className="flex-1 w-full">
          <AnimatedRoutes />
        </main>
      </div>
    </Router>
  );
}

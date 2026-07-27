import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  Maximize,
  ChevronDown,
  ChevronUp,
  CheckCircle2,
  Sparkles,
  Layout,
  Code2,
  GraduationCap,
  Zap,
  Lock,
  Compass,
  ArrowUpRight,
  Layers,
  FileCode,
} from 'lucide-react';
import { AnimatedCounter } from './AnimatedCounter';
import { LightboxModal, MediaAsset } from './MediaSystem';

import uxHomepage from '../assets/images/ux-master/ux_homepage.png';
import uxRoadmap from '../assets/images/ux-master/ux_roadmap.png';
import uxCurriculum from '../assets/images/ux-master/ux_curriculum.png';
import uxProgress from '../assets/images/ux-master/ux_progress.png';
import uxDashboard from '../assets/images/ux-master/ux_dashboard.png';
import uxLogin from '../assets/images/ux-master/ux_master_homepage.png';

const uxGalleryAssets: MediaAsset[] = [
  {
    number: '01',
    title: 'Homepage & Interactive Level Map',
    category: 'Interface Design',
    description: 'Hero layout showcasing structured UI/UX learning modules and progressive skill tracks.',
    image: uxHomepage,
    src: uxHomepage,
  },
  {
    number: '02',
    title: 'Learning Roadmap & Node Graph',
    category: 'Interactive Map',
    description: 'Visual node path organizing beginner, intermediate and advanced UI/UX competencies.',
    image: uxRoadmap,
    src: uxRoadmap,
  },
  {
    number: '03',
    title: 'Curriculum & Module Architecture',
    category: 'Educational Architecture',
    description: 'Bite-sized lesson cards with progress completion states and practical exercise links.',
    image: uxCurriculum,
    src: uxCurriculum,
  },
  {
    number: '04',
    title: 'Progress Tracker & Analytics',
    category: 'User State',
    description: 'Personalized progress dashboard tracking completed modules and streak analytics.',
    image: uxProgress,
    src: uxProgress,
  },
  {
    number: '05',
    title: 'Student Dashboard Overview',
    category: 'Dashboard UI',
    description: 'Clean high-contrast workspace for managing learning goals and saved resources.',
    image: uxDashboard,
    src: uxDashboard,
  },
  {
    number: '06',
    title: 'Authentication & Google Sign-In',
    category: 'User Security',
    description: 'Seamless authentication flow enabling persistent user state across sessions.',
    image: uxLogin,
    src: uxLogin,
  },
];

export const UxMasterInlineCaseStudy: React.FC = () => {
  const [isExpanded, setIsExpanded] = useState(false);

  // Lightbox Modal state
  const [isLightboxOpen, setIsLightboxOpen] = useState(false);
  const [lightboxIndex, setLightboxIndex] = useState(0);

  const openLightbox = (index: number) => {
    setLightboxIndex(index);
    setIsLightboxOpen(true);
  };

  const toggleExpand = () => {
    setIsExpanded((prev) => !prev);
  };

  return (
    <article
      id="ux-master"
      className="bg-white rounded-3xl border border-[#E5E5E7] overflow-hidden hover:border-[#D2D2D7] transition-all shadow-sm"
    >
      {/* CARD TOP / PREVIEW HEADER */}
      <div className="p-6 sm:p-10 lg:p-12">
        {/* Category Header */}
        <div className="flex flex-wrap items-center justify-between gap-4 mb-6 pb-4 border-b border-[#F0F0F2]">
          <span className="text-xs font-mono uppercase tracking-widest text-[#86868B]">
            02 // UI/UX DESIGN
          </span>
          <span className="px-3.5 py-1.5 rounded-full bg-[#FAFAFC] border border-[#E5E5E7] text-xs font-mono font-medium text-[#1D1D1F]">
            UX Design • UI Design • Frontend Development
          </span>
        </div>

        {/* Large Preview Screenshot / Hero Media */}
        <button
          onClick={() => openLightbox(0)}
          className="w-full text-left relative aspect-video rounded-2xl overflow-hidden bg-[#F0F0F2] border border-[#E5E5E7] mb-8 group cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1D1D1F]"
        >
          <img
            src={uxHomepage}
            alt="UX Master Learning Map Platform Preview"
            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-[1.02]"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent opacity-80" />
          <div className="absolute bottom-6 left-6 right-6 flex items-center justify-between text-white text-xs font-mono">
            <span className="flex items-center gap-2">
              <Layout className="w-4 h-4 text-white" /> Interactive Platform Preview
            </span>
            <span className="px-3 py-1 rounded-full bg-black/60 backdrop-blur-md border border-white/20 text-white flex items-center gap-1.5">
              <Maximize className="w-3.5 h-3.5" /> Enlarge View
            </span>
          </div>
        </button>

        {/* Title, Description & Role */}
        <div className="max-w-4xl space-y-4 mb-8">
          <h3 className="text-2xl sm:text-4xl font-medium tracking-tight text-[#1D1D1F]">
            UX Master Learning Map — Designing a Better Learning Journey
          </h3>
          <p className="text-sm sm:text-base text-[#515154] leading-relaxed font-normal">
            A self-initiated learning platform designed to solve resource fragmentation and make foundational UI/UX education freely accessible to aspiring designers worldwide through a structured, interactive learning map.
          </p>
          <div className="pt-2 flex flex-wrap items-center gap-6 text-xs font-mono text-[#86868B]">
            <div>
              <span className="uppercase tracking-wider text-[#A1A1A6] block mb-1">Role</span>
              <span className="text-[#1D1D1F] font-semibold text-sm">
                Project Creator, Product Designer &amp; Frontend Developer
              </span>
            </div>
            <div className="hidden sm:block text-[#E5E5E7]">•</div>
            <div>
              <span className="uppercase tracking-wider text-[#A1A1A6] block mb-1">Domain</span>
              <span className="text-[#1D1D1F] font-medium text-sm">EdTech &amp; Self-Paced Platform</span>
            </div>
          </div>
        </div>

        {/* CTA Button */}
        <div className="pt-4 border-t border-[#F0F0F2] flex items-center justify-between">
          <button
            onClick={toggleExpand}
            className="inline-flex items-center gap-2 px-6 py-3.5 bg-[#1D1D1F] text-white text-xs font-mono uppercase tracking-wider font-semibold rounded-full hover:bg-black active:scale-[0.98] transition-all cursor-pointer shadow-sm group"
          >
            <span>{isExpanded ? 'Collapse Case Study' : 'View Case Study'}</span>
            {isExpanded ? (
              <ChevronUp className="w-4 h-4 text-white/80" />
            ) : (
              <ChevronDown className="w-4 h-4 text-white/80 group-hover:translate-y-0.5 transition-transform" />
            )}
          </button>

          <span className="text-xs font-mono text-[#86868B] hidden sm:inline">
            {isExpanded ? 'Detailed Case Study Open' : 'Click to expand inline full case study'}
          </span>
        </div>
      </div>

      {/* EXPANDED DETAILED CASE STUDY */}
      <AnimatePresence>
        {isExpanded && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            className="border-t border-[#E5E5E7] bg-[#FAFAFC] overflow-hidden"
          >
            <div className="p-6 sm:p-10 lg:p-12 space-y-16">
              {/* 1. OVERVIEW & RESPONSIBILITIES */}
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
                {/* Overview */}
                <div className="lg:col-span-6 space-y-4">
                  <span className="text-xs font-mono uppercase tracking-widest text-[#86868B] block">
                    01 // Overview &amp; Problem
                  </span>
                  <h4 className="text-2xl font-medium text-[#1D1D1F]">
                    Democratizing UI/UX Education
                  </h4>
                  <p className="text-sm text-[#515154] leading-relaxed">
                    While learning UI/UX design myself, I recognized how difficult it was to find one clear roadmap connecting core competencies together. High-quality bootcamps were cost-prohibitive for many learners, and free resources were scattered. I decided to build the comprehensive platform I wished existed when I started.
                  </p>
                </div>

                {/* My Responsibilities */}
                <div className="lg:col-span-6 space-y-4">
                  <span className="text-xs font-mono uppercase tracking-widest text-[#86868B] block">
                    02 // Role &amp; Execution Scope
                  </span>
                  <div className="space-y-3">
                    {[
                      {
                        title: 'Product Vision & Curriculum Design',
                        desc: 'Architected progressive learning paths covering design fundamentals, research, wireframing, and Figma prototyping.',
                      },
                      {
                        title: 'UI/UX Design & Visual System',
                        desc: 'Designed high-contrast, uncluttered user interfaces with responsive node maps and dark/light accessible modes.',
                      },
                      {
                        title: 'Frontend React & TypeScript Development',
                        desc: 'Developed the full SPA using React, TypeScript, and Tailwind CSS, integrating Google Auth and deploying to Vercel.',
                      },
                    ].map((item, idx) => (
                      <div
                        key={idx}
                        className="p-4 rounded-xl bg-white border border-[#E5E5E7] flex items-start gap-3"
                      >
                        <CheckCircle2 className="w-4 h-4 text-[#1D1D1F] shrink-0 mt-0.5" />
                        <div>
                          <h5 className="text-xs font-mono font-semibold text-[#1D1D1F] mb-1">
                            {item.title}
                          </h5>
                          <p className="text-xs text-[#515154] leading-relaxed">{item.desc}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* 2. CREATIVE & TECHNICAL MODULES */}
              <div className="pt-8 border-t border-[#E5E5E7]">
                <span className="text-xs font-mono uppercase tracking-widest text-[#86868B] block mb-6">
                  03 // Core Architecture Pillars
                </span>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                  <div className="p-6 bg-white rounded-2xl border border-[#E5E5E7] space-y-2">
                    <GraduationCap className="w-5 h-5 text-[#1D1D1F]" />
                    <h5 className="text-base font-medium text-[#1D1D1F]">Curriculum Architecture</h5>
                    <p className="text-xs text-[#515154] leading-relaxed">
                      Structured learning nodes bridging beginner theory to advanced industry deliverables.
                    </p>
                  </div>

                  <div className="p-6 bg-white rounded-2xl border border-[#E5E5E7] space-y-2">
                    <Layout className="w-5 h-5 text-[#1D1D1F]" />
                    <h5 className="text-base font-medium text-[#1D1D1F]">Interface Design</h5>
                    <p className="text-xs text-[#515154] leading-relaxed">
                      High-contrast, minimal editorial aesthetic following strict typographic hierarchy.
                    </p>
                  </div>

                  <div className="p-6 bg-white rounded-2xl border border-[#E5E5E7] space-y-2">
                    <Code2 className="w-5 h-5 text-[#1D1D1F]" />
                    <h5 className="text-base font-medium text-[#1D1D1F]">React &amp; TypeScript</h5>
                    <p className="text-xs text-[#515154] leading-relaxed">
                      Clean component architecture, custom state management, and type-safe data pipelines.
                    </p>
                  </div>

                  <div className="p-6 bg-white rounded-2xl border border-[#E5E5E7] space-y-2">
                    <Lock className="w-5 h-5 text-[#1D1D1F]" />
                    <h5 className="text-base font-medium text-[#1D1D1F]">State &amp; Persistence</h5>
                    <p className="text-xs text-[#515154] leading-relaxed">
                      Google OAuth integration enabling persistent user progress tracking across sessions.
                    </p>
                  </div>
                </div>
              </div>

              {/* 3. STATISTICS SECTION WITH ANIMATED COUNTERS */}
              <div className="pt-8 border-t border-[#E5E5E7]">
                <div className="flex items-center justify-between gap-4 mb-6">
                  <div>
                    <span className="text-xs font-mono uppercase tracking-widest text-[#86868B] block mb-1">
                      04 // Project Metrics
                    </span>
                    <h4 className="text-2xl font-medium text-[#1D1D1F]">Platform Highlights &amp; Performance</h4>
                  </div>
                </div>

                <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
                  {[
                    {
                      icon: GraduationCap,
                      label: 'Free Access',
                      val: '100%',
                    },
                    {
                      icon: Code2,
                      label: 'Tech Stack',
                      val: 'React & TS',
                    },
                    {
                      icon: Compass,
                      label: 'Learning Nodes',
                      val: '12+',
                    },
                    {
                      icon: Lock,
                      label: 'Authentication',
                      val: 'Google Auth',
                    },
                    {
                      icon: Zap,
                      label: 'Load Speed',
                      val: '0.9s',
                    },
                    {
                      icon: FileCode,
                      label: 'Deployment',
                      val: 'Vercel',
                    },
                  ].map((stat, idx) => {
                    const IconComp = stat.icon;
                    return (
                      <div
                        key={idx}
                        className="p-5 bg-white rounded-2xl border border-[#E5E5E7] flex flex-col justify-between hover:border-[#1D1D1F] transition-colors"
                      >
                        <div className="flex items-center justify-between text-[#86868B] mb-3">
                          <IconComp className="w-4 h-4 text-[#1D1D1F]" />
                          <span className="text-[10px] font-mono">0{idx + 1}</span>
                        </div>
                        <div>
                          <p className="text-xl sm:text-2xl font-semibold text-[#1D1D1F] font-mono tracking-tight mb-1">
                            <AnimatedCounter value={stat.val} />
                          </p>
                          <span className="text-[11px] font-mono text-[#86868B] uppercase tracking-wider block">
                            {stat.label}
                          </span>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* 4. APPLICATION GALLERY */}
              <div className="pt-8 border-t border-[#E5E5E7]">
                <div className="flex items-center justify-between gap-4 mb-6">
                  <div>
                    <span className="text-xs font-mono uppercase tracking-widest text-[#86868B] block mb-1">
                      05 // Application Screenshots
                    </span>
                    <h4 className="text-2xl font-medium text-[#1D1D1F]">Interface &amp; Learning Maps</h4>
                  </div>
                  <span className="text-xs font-mono text-[#86868B]">
                    {uxGalleryAssets.length} Screenshots
                  </span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                  {uxGalleryAssets.map((asset, idx) => (
                    <button
                      key={asset.number}
                      onClick={() => openLightbox(idx)}
                      className="text-left bg-white rounded-2xl border border-[#E5E5E7] p-5 hover:border-[#1D1D1F] transition-all group cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1D1D1F] flex flex-col justify-between"
                    >
                      <div>
                        <div className="relative w-full aspect-[4/3] rounded-xl overflow-hidden bg-[#F0F0F2] mb-4 border border-[#E5E5E7]">
                          <img
                            src={asset.image}
                            alt={asset.title}
                            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                          />
                          <div className="absolute inset-0 bg-black/20 group-hover:bg-black/30 transition-colors flex items-center justify-center">
                            <div className="px-3 py-1.5 rounded-full bg-white/90 text-[#1D1D1F] text-xs font-mono font-medium shadow-md flex items-center gap-1.5">
                              <Maximize className="w-3.5 h-3.5" /> Enlarge View
                            </div>
                          </div>
                        </div>

                        <span className="text-[11px] font-mono text-[#86868B] uppercase tracking-wider block mb-1">
                          0{idx + 1} // {asset.category}
                        </span>
                        <h5 className="text-base font-medium text-[#1D1D1F] mb-2 flex items-center justify-between">
                          <span>{asset.title}</span>
                          <ArrowUpRight className="w-4 h-4 text-[#86868B] group-hover:text-[#1D1D1F] transition-colors" />
                        </h5>
                        <p className="text-xs text-[#515154] leading-relaxed">
                          {asset.description}
                        </p>
                      </div>
                    </button>
                  ))}
                </div>
              </div>

              {/* 5. REFLECTION & TAKEAWAYS */}
              <div className="pt-8 border-t border-[#E5E5E7] space-y-4">
                <span className="text-xs font-mono uppercase tracking-widest text-[#86868B] block">
                  06 // Reflections &amp; Learnings
                </span>
                <h4 className="text-2xl font-medium text-[#1D1D1F]">
                  Growth Through Product Execution
                </h4>
                <div className="p-6 rounded-2xl bg-white border border-[#E5E5E7] space-y-3">
                  <p className="text-sm text-[#515154] leading-relaxed font-normal">
                    Building and deploying a complete product from concept to production without formal mentorship reinforced my belief that curiosity, consistency, and hands-on build projects are the fastest ways to master multidisciplinary software and product design.
                  </p>
                  <div className="flex flex-wrap gap-2 pt-2">
                    <span className="px-3 py-1 rounded-full bg-white border border-[#E5E5E7] text-xs font-mono text-[#1D1D1F]">
                      ✓ Product Thinking
                    </span>
                    <span className="px-3 py-1 rounded-full bg-white border border-[#E5E5E7] text-xs font-mono text-[#1D1D1F]">
                      ✓ Full-Stack Frontend
                    </span>
                    <span className="px-3 py-1 rounded-full bg-white border border-[#E5E5E7] text-xs font-mono text-[#1D1D1F]">
                      ✓ User Authentication
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Lightbox Modal */}
      <LightboxModal
        isOpen={isLightboxOpen}
        onClose={() => setIsLightboxOpen(false)}
        items={uxGalleryAssets}
        currentIndex={lightboxIndex}
        onSelectIndex={(idx) => setLightboxIndex(idx)}
        title="UX Master Learning Map Gallery"
      />
    </article>
  );
};

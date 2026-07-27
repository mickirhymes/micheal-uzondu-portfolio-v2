import React from 'react';
import { ArrowDown, FileText, Sparkles, MapPin, Layers } from 'lucide-react';
import { motion } from 'motion/react';
import { Link } from 'react-router-dom';
import portrait from '../assets/images/about/portrait.jpg';

export const HeroSection: React.FC = () => {
  const scrollToWork = () => {
    const workElem = document.getElementById('work');
    if (workElem) {
      workElem.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const scrollToCv = () => {
    const cvElem = document.getElementById('cv');
    if (cvElem) {
      cvElem.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section className="min-h-[calc(100vh-4rem)] w-full bg-white flex flex-col justify-between px-6 sm:px-12 md:px-16 lg:px-24 pt-24 md:pt-28 pb-10 selection:bg-[#1D1D1F] selection:text-white relative overflow-hidden border-b border-[#E5E5E7]/80">
      <div className="my-auto w-full max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-14 items-center">
          
          {/* Portrait Column — Shows prominently at top on mobile, right side on desktop */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5 order-1 lg:order-2 flex flex-col items-center lg:items-end"
          >
            <div className="relative w-full max-w-[280px] sm:max-w-[340px] lg:max-w-none group">
              {/* Portrait Container */}
              <div className="relative aspect-[4/5] w-full rounded-2xl overflow-hidden border border-[#E5E5E7] bg-[#F5F5F7] shadow-lg transition-transform duration-500 group-hover:scale-[1.01]">
                <img
                  src={portrait}
                  alt="Micheal Uzondu — Multimedia Creative & Creative Director"
                  className="w-full h-full object-cover object-center"
                />
                <div className="absolute inset-0 ring-1 ring-inset ring-black/5 rounded-2xl pointer-events-none" />
              </div>

              {/* Status Badge */}
              <div className="absolute -bottom-3 left-4 sm:left-6 right-4 sm:right-6 bg-white/95 backdrop-blur-md border border-[#E5E5E7] p-3 rounded-xl shadow-md flex items-center justify-between text-xs font-mono text-[#1D1D1F]">
                <div className="flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                  <span className="font-medium text-[11px] sm:text-xs">Available for Projects</span>
                </div>
                <div className="flex items-center gap-1 text-[#86868B] text-[10px] sm:text-[11px]">
                  <MapPin className="w-3 h-3 text-[#1D1D1F]" />
                  <span>Lagos, NG</span>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Text & Action Narrative Column */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-7 order-2 lg:order-1 flex flex-col items-start pt-2 lg:pt-0"
          >
            {/* Name / Eyebrow Badge */}
            <div className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-[#FAFAFC] border border-[#E5E5E7] mb-5">
              <span className="w-2 h-2 rounded-full bg-[#1D1D1F]" />
              <span className="text-xs font-mono uppercase tracking-[0.18em] font-semibold text-[#1D1D1F]">
                MICHEAL UZONDU
              </span>
            </div>

            {/* Prominent Title */}
            <h1 className="text-3xl sm:text-5xl md:text-6xl lg:text-[54px] font-medium tracking-tight text-[#1D1D1F] leading-[1.08] mb-5">
              Multimedia Creative &amp; Creative Director
            </h1>

            {/* Concise Value Proposition — 2 short sentences max */}
            <p className="text-base sm:text-xl font-normal text-[#515154] leading-relaxed max-w-2xl mb-8 tracking-tight">
              I craft compelling visual stories, digital experiences, and brand systems that solve complex problems and connect meaningfully with audiences.
            </p>

            {/* CTA Buttons — Clear, obvious, high contrast, elegant */}
            <div className="flex flex-wrap items-center gap-3.5 w-full sm:w-auto">
              <button
                onClick={scrollToWork}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-7 py-3.5 bg-[#1D1D1F] text-white text-xs sm:text-sm font-semibold font-mono uppercase tracking-wider rounded-full hover:bg-black active:scale-[0.98] transition-all group duration-200 cursor-pointer shadow-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1D1D1F] focus-visible:ring-offset-2"
              >
                <span>Explore Featured Work</span>
                <ArrowDown className="w-4 h-4 text-white/80 group-hover:text-white group-hover:translate-y-0.5 transition-all duration-200" />
              </button>

              <button
                onClick={scrollToCv}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-7 py-3.5 border-2 border-[#1D1D1F] text-[#1D1D1F] bg-white text-xs sm:text-sm font-semibold font-mono uppercase tracking-wider rounded-full hover:bg-[#1D1D1F] hover:text-white active:scale-[0.98] transition-all duration-200 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1D1D1F] focus-visible:ring-offset-2"
              >
                <FileText className="w-4 h-4 text-current" />
                <span>Curriculum Vitae</span>
              </button>
            </div>

            {/* Quick Selected Highlights Bar */}
            <div className="mt-10 pt-6 border-t border-[#E5E5E7] w-full flex flex-wrap items-center justify-between gap-4 text-xs font-mono text-[#86868B]">
              <div className="flex items-center gap-2">
                <Sparkles className="w-3.5 h-3.5 text-[#1D1D1F]" />
                <span className="text-[#1D1D1F] font-medium">Core Capabilities:</span>
                <span>Video Production • Brand Strategy • UI/UX</span>
              </div>
              <a
                href="#work"
                onClick={(e) => {
                  e.preventDefault();
                  scrollToWork();
                }}
                className="inline-flex items-center gap-1.5 text-[#1D1D1F] hover:underline transition-all"
              >
                <Layers className="w-3.5 h-3.5" />
                <span>3 Featured Case Studies</span>
              </a>
            </div>
          </motion.div>

        </div>
      </div>

      {/* Bottom Scroll Indicator */}
      <div className="w-full max-w-7xl mx-auto pt-4 mt-6 flex items-center justify-between text-xs text-[#86868B] font-mono">
        <span className="hidden sm:inline">Micheal Uzondu — Portfolio</span>
        <button
          onClick={scrollToWork}
          className="flex items-center gap-2 hover:text-[#1D1D1F] transition-colors cursor-pointer group mx-auto sm:mx-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1D1D1F] rounded"
        >
          <span className="uppercase tracking-wider text-[10px]">Scroll Down</span>
          <div className="w-3.5 h-5 rounded-full border border-[#86868B] group-hover:border-[#1D1D1F] flex items-start justify-center p-1 transition-colors">
            <div className="w-0.5 h-1.5 bg-[#86868B] group-hover:bg-[#1D1D1F] rounded-full animate-bounce" />
          </div>
        </button>
        <span className="hidden sm:inline">Scroll to Explore</span>
      </div>
    </section>
  );
};

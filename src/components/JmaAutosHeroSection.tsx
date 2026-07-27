import React from 'react';
import { ArrowDown, Film, Play } from 'lucide-react';
import { motion } from 'motion/react';

export const JmaAutosHeroSection: React.FC = () => {
  const scrollToExplore = () => {
    const nextElem = document.getElementById('jma-autos-content');
    if (nextElem) {
      nextElem.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section
      id="jma-autos"
      className="w-full min-h-screen bg-[#0F0F10] text-white relative flex flex-col justify-between px-6 sm:px-12 md:px-16 lg:px-24 py-16 md:py-20 scroll-mt-16 overflow-hidden selection:bg-white selection:text-black"
    >
      {/* Background Hero Video Placeholder Area with Overlay */}
      <div className="absolute inset-0 z-0 bg-[#0A0A0B] overflow-hidden">
        {/* Subtle Ambient Video Overlay Gradient */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#0F0F10] via-[#0F0F10]/70 to-[#0F0F10]/40 z-10" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#0F0F10] via-transparent to-[#0F0F10] z-10 opacity-80" />
        
        {/* Cinematic Grid Pattern Overlay */}
        <div 
          className="absolute inset-0 opacity-15 z-0"
          style={{
            backgroundImage: `radial-gradient(rgba(255, 255, 255, 0.2) 1px, transparent 1px)`,
            backgroundSize: '32px 32px'
          }}
        />

        {/* Video Placeholder Visual Cue */}
        <div className="absolute inset-0 flex items-center justify-center opacity-20 z-0">
          <div className="w-[80vw] max-w-4xl h-[50vh] border border-white/10 rounded-3xl flex items-center justify-center bg-white/5 backdrop-blur-3xl">
            <div className="flex flex-col items-center gap-3 text-white/40 font-mono text-xs uppercase tracking-widest">
              <div className="w-16 h-16 rounded-full border border-white/20 flex items-center justify-center pl-1">
                <Play className="w-6 h-6 fill-white/20 text-white/40" />
              </div>
              <span>Hero Reel Placeholder</span>
            </div>
          </div>
        </div>
      </div>

      {/* Hero Header Badges & Project Status */}
      <div className="relative z-20 max-w-7xl w-full mx-auto pt-8 flex flex-wrap items-center justify-between gap-4 border-b border-white/10 pb-6">
        <div className="flex items-center gap-3 font-mono text-xs text-white/70">
          <span className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/10 border border-white/15 text-white">
            <Film className="w-3.5 h-3.5" /> JMA Autos
          </span>
          <span className="hidden sm:inline text-white/30">•</span>
          <span className="hidden sm:inline text-white/60">Case Study</span>
        </div>

        <div className="flex items-center gap-3 font-mono text-xs">
          <span className="text-white/50">Status:</span>
          <span className="px-2.5 py-0.5 rounded bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 font-medium">
            Completed
          </span>
        </div>
      </div>

      {/* Main Title & Subtitle Copy */}
      <div className="relative z-20 max-w-7xl w-full mx-auto my-auto py-12 md:py-16">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="max-w-4xl"
        >
          {/* Tag / Role Identifier */}
          <span className="text-xs font-mono uppercase tracking-[0.18em] text-white/60 block mb-4">
            Head of Media & Creative Department
          </span>

          {/* Project Title */}
          <h1 className="text-4xl sm:text-6xl md:text-7xl lg:text-[76px] font-medium tracking-tight text-white leading-[1.05] mb-6">
            Driving Trust Through Visual Storytelling
          </h1>

          {/* Subtitle */}
          <p className="text-lg sm:text-xl md:text-2xl font-normal text-white/70 leading-relaxed max-w-2xl tracking-tight mb-8">
            Creative Direction, Video Production & Brand Design for JMA Autos
          </p>

          {/* Scroll Indicator Button */}
          <button
            onClick={scrollToExplore}
            className="inline-flex items-center gap-2.5 text-xs font-mono uppercase tracking-widest text-white/60 hover:text-white transition-colors cursor-pointer group py-2"
          >
            <span>Scroll to explore</span>
            <div className="w-6 h-6 rounded-full border border-white/20 group-hover:border-white/60 flex items-center justify-center transition-colors">
              <ArrowDown className="w-3.5 h-3.5 text-white/80 group-hover:translate-y-0.5 transition-transform" />
            </div>
          </button>
        </motion.div>
      </div>

      {/* Bottom Metadata Bar */}
      <div className="relative z-20 max-w-7xl w-full mx-auto pt-8 border-t border-white/10">
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6 text-xs">
          <div>
            <span className="text-white/40 font-mono block uppercase tracking-wider mb-1.5 text-[11px]">
              Role
            </span>
            <span className="text-white font-medium text-sm sm:text-base leading-snug">
              Head of Media & Creative Department
            </span>
          </div>

          <div>
            <span className="text-white/40 font-mono block uppercase tracking-wider mb-1.5 text-[11px]">
              Services
            </span>
            <span className="text-white font-medium text-sm sm:text-base leading-snug">
              Creative Direction, Video Production, Graphic Design
            </span>
          </div>

          <div>
            <span className="text-white/40 font-mono block uppercase tracking-wider mb-1.5 text-[11px]">
              Tools
            </span>
            <span className="text-white font-medium text-sm sm:text-base leading-snug">
              Premiere Pro, DaVinci Resolve, CapCut
            </span>
          </div>

          <div>
            <span className="text-white/40 font-mono block uppercase tracking-wider mb-1.5 text-[11px]">
              Industry
            </span>
            <span className="text-white font-medium text-sm sm:text-base leading-snug">
              Automotive
            </span>
          </div>
        </div>
      </div>
    </section>
  );
};

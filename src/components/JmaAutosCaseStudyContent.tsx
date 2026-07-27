import React from 'react';
import { ArrowUpRight, Film, Image as ImageIcon, Play, Sparkles } from 'lucide-react';
import { motion } from 'motion/react';
import { Link } from 'react-router-dom';

export const JmaAutosCaseStudyContent: React.FC = () => {
  return (
    <div id="jma-autos-content" className="w-full bg-white text-[#1D1D1F]">
      {/* 2. One-Sentence Project Hook */}
      <section className="w-full py-20 md:py-28 px-6 sm:px-12 md:px-16 lg:px-24 border-b border-[#E5E5E7] bg-[#FAFAFC]">
        <div className="max-w-5xl mx-auto text-center sm:text-left">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-50px' }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          >
            <span className="text-xs font-mono uppercase tracking-[0.2em] text-[#86868B] block mb-4">
              Project Statement
            </span>
            <blockquote className="text-2xl sm:text-3xl md:text-4xl lg:text-[40px] font-medium tracking-tight text-[#1D1D1F] leading-[1.3] font-sans">
              “Helping an automobile brand earn trust through cinematic storytelling, thoughtful design and consistent visual communication.”
            </blockquote>
          </motion.div>
        </div>
      </section>

      {/* 3. Selected Work Gallery */}
      <section className="w-full py-20 md:py-28 px-6 sm:px-12 md:px-16 lg:px-24 border-b border-[#E5E5E7]">
        <div className="max-w-7xl mx-auto">
          {/* Gallery Header */}
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10 pb-6 border-b border-[#E5E5E7]">
            <div>
              <span className="text-xs font-mono uppercase tracking-widest text-[#86868B] block mb-2 flex items-center gap-2">
                <Film className="w-4 h-4 text-[#1D1D1F]" /> Visual Showcase
              </span>
              <h2 className="text-2xl sm:text-3xl font-medium tracking-tight text-[#1D1D1F]">
                Selected Work Gallery
              </h2>
            </div>
            <span className="text-xs font-mono text-[#86868B]">
              Primary Media & Stills
            </span>
          </div>

          {/* Featured Primary Video Frame Placeholder */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-50px' }}
            transition={{ duration: 0.6 }}
            className="w-full aspect-video rounded-2xl bg-[#0F0F10] border border-[#E5E5E7] relative overflow-hidden group mb-8 flex items-center justify-center"
          >
            {/* Ambient Background Cue */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent z-10" />
            
            <div className="relative z-20 flex flex-col items-center gap-4 text-center px-6">
              <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-full border border-white/30 bg-white/10 backdrop-blur-md flex items-center justify-center pl-1 group-hover:scale-105 group-hover:border-white transition-all duration-300">
                <Play className="w-7 h-7 fill-white text-white" />
              </div>
              <div>
                <span className="text-xs font-mono uppercase tracking-widest text-white/70 block mb-1">
                  Featured Commercial Reel
                </span>
                <h3 className="text-lg sm:text-xl font-medium text-white">
                  JMA Autos Import Brand Film
                </h3>
              </div>
            </div>

            <div className="absolute bottom-6 left-6 right-6 z-20 flex items-center justify-between text-xs font-mono text-white/60">
              <span className="flex items-center gap-1.5">
                <Sparkles className="w-3.5 h-3.5 text-white/80" /> 4K Video Production
              </span>
              <span>01 // Main Reel</span>
            </div>
          </motion.div>

          {/* Stills & Visual Assets Grid Placeholder */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="aspect-[4/3] rounded-xl bg-[#F5F5F7] border border-[#E5E5E7] p-6 flex flex-col justify-between group hover:border-[#D2D2D7] transition-all"
            >
              <div className="flex items-center justify-between text-xs font-mono text-[#86868B]">
                <span>Asset 01</span>
                <ImageIcon className="w-4 h-4 text-[#86868B]" />
              </div>
              <div className="text-center py-8">
                <span className="text-xs font-mono text-[#86868B] block mb-1">Commercial Photography</span>
                <p className="text-sm font-medium text-[#1D1D1F]">Vehicle Showcase Stills</p>
              </div>
              <span className="text-[11px] font-mono text-[#86868B] uppercase tracking-wider">
                Photo Production
              </span>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="aspect-[4/3] rounded-xl bg-[#F5F5F7] border border-[#E5E5E7] p-6 flex flex-col justify-between group hover:border-[#D2D2D7] transition-all"
            >
              <div className="flex items-center justify-between text-xs font-mono text-[#86868B]">
                <span>Asset 02</span>
                <ImageIcon className="w-4 h-4 text-[#86868B]" />
              </div>
              <div className="text-center py-8">
                <span className="text-xs font-mono text-[#86868B] block mb-1">Brand System</span>
                <p className="text-sm font-medium text-[#1D1D1F]">Visual Identity & Typography</p>
              </div>
              <span className="text-[11px] font-mono text-[#86868B] uppercase tracking-wider">
                Graphic Design
              </span>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="aspect-[4/3] rounded-xl bg-[#F5F5F7] border border-[#E5E5E7] p-6 flex flex-col justify-between group hover:border-[#D2D2D7] transition-all sm:col-span-2 lg:col-span-1"
            >
              <div className="flex items-center justify-between text-xs font-mono text-[#86868B]">
                <span>Asset 03</span>
                <ImageIcon className="w-4 h-4 text-[#86868B]" />
              </div>
              <div className="text-center py-8">
                <span className="text-xs font-mono text-[#86868B] block mb-1">Social Content</span>
                <p className="text-sm font-medium text-[#1D1D1F]">Short-Form Video Campaign</p>
              </div>
              <span className="text-[11px] font-mono text-[#86868B] uppercase tracking-wider">
                Content Strategy
              </span>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Sections 4 to 8: Structured Narrative Sections (No invented content) */}
      <section className="w-full py-20 md:py-28 px-6 sm:px-12 md:px-16 lg:px-24 border-b border-[#E5E5E7]">
        <div className="max-w-4xl mx-auto space-y-16">
          
          {/* 4. Project Overview */}
          <div className="border-b border-[#E5E5E7] pb-12">
            <div className="flex items-baseline justify-between mb-4">
              <span className="text-xs font-mono uppercase tracking-widest text-[#86868B]">
                04 // Project Overview
              </span>
              <span className="text-[10px] font-mono uppercase px-2 py-0.5 rounded bg-[#F5F5F7] text-[#86868B] border border-[#E5E5E7]">
                Awaiting Content
              </span>
            </div>
            <h3 className="text-2xl sm:text-3xl font-medium tracking-tight text-[#1D1D1F]">
              Project Overview
            </h3>
          </div>

          {/* 5. My Role */}
          <div className="border-b border-[#E5E5E7] pb-12">
            <div className="flex items-baseline justify-between mb-4">
              <span className="text-xs font-mono uppercase tracking-widest text-[#86868B]">
                05 // My Role
              </span>
              <span className="text-[10px] font-mono uppercase px-2 py-0.5 rounded bg-[#F5F5F7] text-[#86868B] border border-[#E5E5E7]">
                Awaiting Content
              </span>
            </div>
            <h3 className="text-2xl sm:text-3xl font-medium tracking-tight text-[#1D1D1F]">
              My Role & Responsibilities
            </h3>
          </div>

          {/* 6. Creative Process */}
          <div className="border-b border-[#E5E5E7] pb-12">
            <div className="flex items-baseline justify-between mb-4">
              <span className="text-xs font-mono uppercase tracking-widest text-[#86868B]">
                06 // Creative Process
              </span>
              <span className="text-[10px] font-mono uppercase px-2 py-0.5 rounded bg-[#F5F5F7] text-[#86868B] border border-[#E5E5E7]">
                Awaiting Content
              </span>
            </div>
            <h3 className="text-2xl sm:text-3xl font-medium tracking-tight text-[#1D1D1F]">
              Creative Process
            </h3>
          </div>

          {/* 7. Challenges */}
          <div className="border-b border-[#E5E5E7] pb-12">
            <div className="flex items-baseline justify-between mb-4">
              <span className="text-xs font-mono uppercase tracking-widest text-[#86868B]">
                07 // Challenges
              </span>
              <span className="text-[10px] font-mono uppercase px-2 py-0.5 rounded bg-[#F5F5F7] text-[#86868B] border border-[#E5E5E7]">
                Awaiting Content
              </span>
            </div>
            <h3 className="text-2xl sm:text-3xl font-medium tracking-tight text-[#1D1D1F]">
              Challenges & Key Takeaways
            </h3>
          </div>

          {/* 8. Reflection */}
          <div>
            <div className="flex items-baseline justify-between mb-4">
              <span className="text-xs font-mono uppercase tracking-widest text-[#86868B]">
                08 // Reflection
              </span>
              <span className="text-[10px] font-mono uppercase px-2 py-0.5 rounded bg-[#F5F5F7] text-[#86868B] border border-[#E5E5E7]">
                Awaiting Content
              </span>
            </div>
            <h3 className="text-2xl sm:text-3xl font-medium tracking-tight text-[#1D1D1F]">
              Reflection
            </h3>
          </div>

        </div>
      </section>

      {/* 9. Next Project */}
      <section className="w-full py-20 md:py-28 px-6 sm:px-12 md:px-16 lg:px-24 bg-[#FAFAFC]">
        <div className="max-w-7xl mx-auto">
          <span className="text-xs font-mono uppercase tracking-widest text-[#86868B] block mb-6">
            09 // Next Project
          </span>

          <Link
            to="/work/ux-master"
            className="group flex flex-col md:flex-row md:items-center justify-between p-8 sm:p-12 rounded-2xl bg-white border border-[#E5E5E7] hover:border-[#D2D2D7] hover:shadow-md transition-all duration-300 cursor-pointer gap-6"
          >
            <div>
              <span className="text-xs font-mono text-[#86868B] uppercase tracking-wider block mb-2">
                Project 02
              </span>
              <h3 className="text-3xl sm:text-4xl font-medium tracking-tight text-[#1D1D1F] group-hover:text-black transition-colors mb-2">
                UX Master Learning Map
              </h3>
              <p className="text-xs sm:text-sm font-mono text-[#86868B]">
                UX Design • Frontend Development
              </p>
            </div>

            <div className="inline-flex items-center gap-3 text-xs font-mono uppercase tracking-widest font-semibold text-[#1D1D1F] group-hover:translate-x-1 transition-transform">
              <span>View Case Study</span>
              <ArrowUpRight className="w-5 h-5" />
            </div>
          </Link>
        </div>
      </section>
    </div>
  );
};

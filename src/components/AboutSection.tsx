import React from 'react';
import { motion } from 'motion/react';
import { Sparkles, Briefcase, Layers, Zap, HeartHandshake, CheckCircle2 } from 'lucide-react';
import portrait from '../assets/images/about/portrait.jpg';

export const AboutSection: React.FC = () => {
  return (
    <section id="about" className="w-full bg-white text-[#1D1D1F] selection:bg-[#1D1D1F] selection:text-white border-t border-[#E5E5E7] py-14 md:py-20 px-6 sm:px-12 md:px-16 lg:px-24 scroll-mt-20 md:scroll-mt-24">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          className="mb-10 border-b border-[#E5E5E7] pb-6 flex flex-col sm:flex-row sm:items-end justify-between gap-4"
        >
          <div>
            <span className="text-xs font-mono uppercase tracking-widest text-[#86868B] block mb-2 flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-[#1D1D1F]" /> Story // Background
            </span>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-medium tracking-tight text-[#1D1D1F]">
              About Micheal Uzondu
            </h2>
          </div>
          <p className="text-xs sm:text-sm text-[#86868B] max-w-md leading-relaxed">
            Multidisciplinary Creative Director crafting visual narratives, digital systems, and brand media.
          </p>
        </motion.div>

        {/* Top Hero Layout: Portrait + Quick Profile Overview */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center mb-12">
          {/* Portrait */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-5 relative"
          >
            <div className="relative aspect-[4/5] rounded-2xl overflow-hidden bg-[#F0F0F2] border border-[#E5E5E7] shadow-md group max-w-md mx-auto lg:max-w-none">
              <img
                src={portrait}
                alt="Micheal Uzondu"
                className="w-full h-full object-cover object-center transition-transform duration-700 group-hover:scale-[1.02]"
              />
              <div className="absolute inset-0 ring-1 ring-inset ring-black/10 rounded-2xl pointer-events-none" />
            </div>
          </motion.div>

          {/* Scannable Overview Cards */}
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-5">
            {/* Who I Am */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="p-5 sm:p-6 rounded-2xl bg-[#FAFAFC] border border-[#E5E5E7] flex flex-col justify-between"
            >
              <div>
                <span className="text-xs font-mono uppercase tracking-wider text-[#86868B] block mb-2 flex items-center gap-1.5">
                  <Sparkles className="w-3.5 h-3.5 text-[#1D1D1F]" /> Who I Am
                </span>
                <h3 className="text-base sm:text-lg font-medium text-[#1D1D1F] mb-2">
                  Creative Director &amp; Maker
                </h3>
                <p className="text-xs sm:text-sm text-[#515154] leading-relaxed">
                  A self-taught creative bridging commercial video production, brand strategy, and user interface design.
                </p>
              </div>
            </motion.div>

            {/* What I Do */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.15 }}
              className="p-5 sm:p-6 rounded-2xl bg-[#FAFAFC] border border-[#E5E5E7] flex flex-col justify-between"
            >
              <div>
                <span className="text-xs font-mono uppercase tracking-wider text-[#86868B] block mb-2 flex items-center gap-1.5">
                  <Layers className="w-3.5 h-3.5 text-[#1D1D1F]" /> What I Do
                </span>
                <h3 className="text-base sm:text-lg font-medium text-[#1D1D1F] mb-2">
                  End-to-End Execution
                </h3>
                <ul className="space-y-1.5 text-xs font-mono text-[#515154]">
                  <li className="flex items-center gap-1.5">• Commercial Video Production</li>
                  <li className="flex items-center gap-1.5">• Brand Identity &amp; Systems</li>
                  <li className="flex items-center gap-1.5">• UI/UX Design &amp; Web Interfaces</li>
                  <li className="flex items-center gap-1.5">• Content Strategy &amp; Editing</li>
                </ul>
              </div>
            </motion.div>

            {/* What Industries I Work In */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="p-5 sm:p-6 rounded-2xl bg-[#FAFAFC] border border-[#E5E5E7] flex flex-col justify-between"
            >
              <div>
                <span className="text-xs font-mono uppercase tracking-wider text-[#86868B] block mb-2 flex items-center gap-1.5">
                  <Briefcase className="w-3.5 h-3.5 text-[#1D1D1F]" /> Industries
                </span>
                <h3 className="text-base sm:text-lg font-medium text-[#1D1D1F] mb-2">
                  Domain Experience
                </h3>
                <ul className="space-y-1.5 text-xs font-mono text-[#515154]">
                  <li className="flex items-center gap-1.5">• Automotive &amp; Imports</li>
                  <li className="flex items-center gap-1.5">• EdTech &amp; Learning Maps</li>
                  <li className="flex items-center gap-1.5">• Food &amp; Hospitality (Chow Plug)</li>
                  <li className="flex items-center gap-1.5">• Creator Brands &amp; Apparel</li>
                </ul>
              </div>
            </motion.div>

            {/* Key Strengths */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.25 }}
              className="p-5 sm:p-6 rounded-2xl bg-[#FAFAFC] border border-[#E5E5E7] flex flex-col justify-between"
            >
              <div>
                <span className="text-xs font-mono uppercase tracking-wider text-[#86868B] block mb-2 flex items-center gap-1.5">
                  <Zap className="w-3.5 h-3.5 text-[#1D1D1F]" /> Strengths
                </span>
                <h3 className="text-base sm:text-lg font-medium text-[#1D1D1F] mb-2">
                  Core Capabilities
                </h3>
                <ul className="space-y-1.5 text-xs font-mono text-[#515154]">
                  <li className="flex items-center gap-1.5">• Visual Pacing &amp; Storytelling</li>
                  <li className="flex items-center gap-1.5">• Information Architecture</li>
                  <li className="flex items-center gap-1.5">• Fast Prototyping &amp; Editing</li>
                  <li className="flex items-center gap-1.5">• Creative Direction</li>
                </ul>
              </div>
            </motion.div>
          </div>
        </div>

        {/* Why Work With Me Banner */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="p-6 sm:p-8 rounded-2xl bg-[#FAFAFC] border border-[#E5E5E7] flex flex-col md:flex-row items-start md:items-center justify-between gap-5"
        >
          <div>
            <span className="text-xs font-mono uppercase tracking-widest text-[#86868B] block mb-1.5 flex items-center gap-2">
              <HeartHandshake className="w-4 h-4 text-[#1D1D1F]" /> Partnership Value
            </span>
            <h3 className="text-xl sm:text-2xl font-medium text-[#1D1D1F] mb-1.5">
              Why Work With Me
            </h3>
            <p className="text-xs sm:text-sm text-[#515154] max-w-2xl leading-relaxed font-normal">
              Combining creative vision, technical precision, and strategic discipline to deliver high-impact results.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white border border-[#E5E5E7] text-xs font-mono font-medium text-[#1D1D1F]">
              <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" /> High Intent
            </span>
            <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white border border-[#E5E5E7] text-xs font-mono font-medium text-[#1D1D1F]">
              <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" /> Fast Execution
            </span>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

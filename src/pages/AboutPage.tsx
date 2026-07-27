import React from 'react';
import { motion } from 'motion/react';
import { Sparkles, Compass, Lightbulb, Wrench, HeartHandshake, Eye, CheckCircle2 } from 'lucide-react';
import portrait from '../assets/images/about/portrait.jpg';
import { WhatIDoSection } from '../components/WhatIDoSection';
import { CreativeToolkitSection } from '../components/CreativeToolkitSection';
import { TestimonialsSection } from '../components/TestimonialsSection';
import { ContactCtaSection } from '../components/ContactCtaSection';

export const AboutPage: React.FC = () => {
  return (
    <div className="w-full bg-white text-[#1D1D1F] selection:bg-[#1D1D1F] selection:text-white">
      {/* HERO SECTION */}
      <section className="w-full pt-28 sm:pt-36 pb-20 md:pb-28 px-6 sm:px-12 md:px-16 lg:px-24 border-b border-[#E5E5E7] bg-[#FAFAFC]">
        <div className="max-w-7xl mx-auto">
          {/* Eyebrow & Page Title */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            className="mb-12"
          >
            <div className="flex items-center gap-2 mb-4">
              <span className="px-3.5 py-1.5 rounded-full bg-[#1D1D1F] text-white text-xs font-mono uppercase tracking-widest">
                Story
              </span>
              <span className="text-xs font-mono uppercase tracking-widest text-[#86868B]">
                // About Micheal Uzondu
              </span>
            </div>

            <h1 className="text-3xl sm:text-5xl md:text-6xl font-medium tracking-tight text-[#1D1D1F] leading-[1.1] max-w-4xl">
              A creative driven by curiosity, continuous learning and meaningful storytelling.
            </h1>
          </motion.div>

          {/* Hero Grid: Portrait + Introduction */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
            {/* Prominent Portrait Column */}
            <motion.div
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.7, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
              className="lg:col-span-5 relative"
            >
              <div className="relative rounded-2xl overflow-hidden bg-[#F0F0F2] border border-[#E5E5E7] shadow-lg group">
                <img
                  src={portrait}
                  alt="Micheal Uzondu - Creative Director & Designer"
                  className="w-full h-auto object-cover object-center max-h-[580px] transition-transform duration-700 group-hover:scale-[1.02]"
                />
                <div className="absolute inset-0 ring-1 ring-inset ring-black/10 rounded-2xl pointer-events-none" />
              </div>
              <div className="mt-4 flex items-center justify-between text-xs font-mono text-[#86868B]">
                <span>Micheal Uzondu</span>
                <span>Creative Direction & UI/UX</span>
              </div>
            </motion.div>

            {/* Introduction Column */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
              className="lg:col-span-7 space-y-6 text-base sm:text-lg text-[#515154] leading-relaxed font-normal pt-2"
            >
              <p className="text-lg sm:text-xl text-[#1D1D1F] font-normal leading-relaxed">
                I've always been drawn to creativity, not because of one particular discipline, but because I enjoy exploring how different creative fields come together to solve problems.
              </p>

              <p>
                Over the years, I've developed skills across filmmaking, video editing, graphic design, branding, content creation and UI/UX design. Rather than limiting myself to one path, I enjoy understanding how these disciplines complement one another to create better experiences.
              </p>

              <p>
                Alongside my work in media and creative production, I am also the founder of Chow Plug, a food brand focused on event catering and bulk meal services.
              </p>

              <p>
                For me, every project is an opportunity to learn something new, refine my thinking and create work that people genuinely connect with.
              </p>

              <div className="pt-6 border-t border-[#E5E5E7] flex flex-wrap items-center gap-6 text-xs font-mono text-[#86868B]">
                <span className="flex items-center gap-2 text-[#1D1D1F] font-medium">
                  <Sparkles className="w-4 h-4" /> Multidisciplinary Approach
                </span>
                <span>• Film & Motion</span>
                <span>• UI/UX Systems</span>
                <span>• Brand Strategy</span>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* EDITORIAL NARRATIVE CONTENT */}
      <div className="max-w-5xl mx-auto px-6 sm:px-12 md:px-16 py-20 md:py-32 space-y-24 md:space-y-36">
        {/* MY JOURNEY */}
        <motion.section
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="border-b border-[#E5E5E7] pb-20 md:pb-28"
        >
          <span className="text-xs font-mono uppercase tracking-[0.2em] text-[#86868B] block mb-4 flex items-center gap-2">
            <Compass className="w-4 h-4 text-[#1D1D1F]" /> 01 // My Journey
          </span>

          <h2 className="text-3xl sm:text-4xl font-medium tracking-tight text-[#1D1D1F] mb-8">
            My Journey
          </h2>

          <div className="space-y-6 text-base sm:text-lg text-[#515154] leading-relaxed">
            <p className="text-xl sm:text-2xl text-[#1D1D1F] font-medium leading-snug">
              My journey has been shaped by curiosity.
            </p>

            <p>
              Instead of waiting until I had every resource I needed, I taught myself by building, experimenting and learning through real projects.
            </p>

            <p>
              That mindset led me to create the UX Master Learning Map, expand my skills across multiple creative disciplines and continuously improve through practice.
            </p>

            <p className="p-6 rounded-xl bg-[#FAFAFC] border border-[#E5E5E7] text-[#1D1D1F] font-medium">
              Every project has helped me become a more thoughtful creative and a better problem solver.
            </p>
          </div>
        </motion.section>

        {/* MY CREATIVE PHILOSOPHY */}
        <motion.section
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="border-b border-[#E5E5E7] pb-20 md:pb-28"
        >
          <span className="text-xs font-mono uppercase tracking-[0.2em] text-[#86868B] block mb-4 flex items-center gap-2">
            <Lightbulb className="w-4 h-4 text-[#1D1D1F]" /> 02 // My Creative Philosophy
          </span>

          <h2 className="text-3xl sm:text-4xl font-medium tracking-tight text-[#1D1D1F] mb-8">
            My Creative Philosophy
          </h2>

          <div className="pl-6 border-l-2 border-[#1D1D1F] space-y-6">
            <p className="text-2xl sm:text-3xl font-medium text-[#1D1D1F] tracking-tight leading-snug">
              Curiosity comes before creativity.
            </p>

            <p className="text-lg sm:text-xl text-[#515154] leading-relaxed">
              I believe the best ideas begin with asking better questions.
            </p>

            <p className="text-lg sm:text-xl text-[#515154] leading-relaxed">
              Even when something has already been done, I enjoy finding a different way to approach it.
            </p>

            <p className="text-lg sm:text-xl text-[#515154] leading-relaxed">
              I don't create simply to make things look good.
            </p>

            <p className="text-xl sm:text-2xl font-medium text-[#1D1D1F] leading-relaxed pt-2">
              I create to communicate clearly, solve problems and leave people with an experience they'll remember.
            </p>
          </div>
        </motion.section>

        {/* HOW I WORK */}
        <motion.section
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="border-b border-[#E5E5E7] pb-20 md:pb-28"
        >
          <span className="text-xs font-mono uppercase tracking-[0.2em] text-[#86868B] block mb-4">
            03 // How I Work
          </span>

          <h2 className="text-3xl sm:text-4xl font-medium tracking-tight text-[#1D1D1F] mb-10">
            How I Work
          </h2>

          <div className="space-y-4">
            {[
              { step: '01', title: 'Research.', desc: 'Build a solid foundation of context, user needs, and domain insights.' },
              { step: '02', title: 'Think deeply.', desc: 'Uncover core requirements and evaluate multiple strategic approaches.' },
              { step: '03', title: 'Experiment.', desc: 'Test ideas, storytelling angles, and technical possibilities freely.' },
              { step: '04', title: 'Refine.', desc: 'Edit rigorously to eliminate noise and polish every single detail.' },
              { step: '05', title: 'Deliver with intention.', desc: 'Execute purposefully to produce meaningful, memorable outcomes.' },
            ].map((item) => (
              <div
                key={item.step}
                className="p-6 rounded-xl bg-[#FAFAFC] border border-[#E5E5E7] flex flex-col sm:flex-row sm:items-center justify-between gap-4"
              >
                <div className="flex items-center gap-4">
                  <span className="text-xs font-mono text-[#86868B] px-2.5 py-1 rounded-md bg-white border border-[#E5E5E7]">
                    {item.step}
                  </span>
                  <span className="text-xl font-medium text-[#1D1D1F]">{item.title}</span>
                </div>
                <span className="text-xs font-mono text-[#86868B]">{item.desc}</span>
              </div>
            ))}
          </div>
        </motion.section>

        {/* TOOLS & CORE VALUES GRID */}
        <motion.section
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="border-b border-[#E5E5E7] pb-20 md:pb-28"
        >
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            {/* TOOLS */}
            <div>
              <span className="text-xs font-mono uppercase tracking-[0.2em] text-[#86868B] block mb-4 flex items-center gap-2">
                <Wrench className="w-4 h-4 text-[#1D1D1F]" /> 04 // Tools
              </span>

              <h2 className="text-2xl sm:text-3xl font-medium tracking-tight text-[#1D1D1F] mb-6">
                Tools
              </h2>

              <ul className="space-y-3">
                {[
                  'Adobe Premiere Pro',
                  'DaVinci Resolve',
                  'CapCut',
                  'Figma',
                  'AI-assisted creative workflows',
                ].map((tool, idx) => (
                  <li
                    key={idx}
                    className="p-4 rounded-xl bg-[#FAFAFC] border border-[#E5E5E7] text-sm font-medium text-[#1D1D1F] flex items-center gap-3"
                  >
                    <CheckCircle2 className="w-4 h-4 text-[#1D1D1F] shrink-0" />
                    <span>{tool}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* CORE VALUES */}
            <div>
              <span className="text-xs font-mono uppercase tracking-[0.2em] text-[#86868B] block mb-4 flex items-center gap-2">
                <HeartHandshake className="w-4 h-4 text-[#1D1D1F]" /> 05 // Core Values
              </span>

              <h2 className="text-2xl sm:text-3xl font-medium tracking-tight text-[#1D1D1F] mb-6">
                Core Values
              </h2>

              <ul className="space-y-3">
                {[
                  'Curiosity',
                  'Creativity',
                  'Continuous Learning',
                  'Hard Work',
                  'Thoughtful Execution',
                ].map((value, idx) => (
                  <li
                    key={idx}
                    className="p-4 rounded-xl bg-[#FAFAFC] border border-[#E5E5E7] text-sm font-medium text-[#1D1D1F] flex items-center gap-3"
                  >
                    <CheckCircle2 className="w-4 h-4 text-[#1D1D1F] shrink-0" />
                    <span>{value}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </motion.section>

        {/* LONG-TERM VISION */}
        <motion.section
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="border-b border-[#E5E5E7] pb-20 md:pb-28"
        >
          <span className="text-xs font-mono uppercase tracking-[0.2em] text-[#86868B] block mb-4 flex items-center gap-2">
            <Eye className="w-4 h-4 text-[#1D1D1F]" /> 06 // Long-Term Vision
          </span>

          <h2 className="text-3xl sm:text-4xl font-medium tracking-tight text-[#1D1D1F] mb-8">
            Long-Term Vision
          </h2>

          <p className="text-lg sm:text-2xl text-[#1D1D1F] font-medium leading-relaxed p-8 rounded-2xl bg-[#FAFAFC] border border-[#E5E5E7]">
            My long-term vision is to build a creative organisation where talented creatives from different disciplines collaborate to produce meaningful work while continuously learning, teaching and pushing creative boundaries together.
          </p>
        </motion.section>

        {/* CALL TO ACTION STATEMENT */}
        <motion.section
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <span className="text-xs font-mono uppercase tracking-[0.2em] text-[#86868B] block mb-4">
            07 // Collaboration
          </span>

          <h2 className="text-2xl sm:text-4xl font-medium tracking-tight text-[#1D1D1F] leading-snug">
            I'm always excited to collaborate on projects that combine creativity, strategy and technology to solve meaningful problems.
          </h2>
        </motion.section>
      </div>

      {/* WHAT I DO */}
      <WhatIDoSection />

      {/* CREATIVE TOOLKIT */}
      <CreativeToolkitSection />

      {/* TESTIMONIALS */}
      <TestimonialsSection />

      {/* CONTACT CTA */}
      <ContactCtaSection />
    </div>
  );
};


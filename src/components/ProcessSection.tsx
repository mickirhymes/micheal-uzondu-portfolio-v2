import React from 'react';
import { Compass, ArrowRight } from 'lucide-react';
import { motion } from 'motion/react';

export const ProcessSection: React.FC = () => {
  const steps = [
    {
      number: '01',
      title: 'Research & Context',
      desc: 'Analyze user needs, business goals, and domain constraints before making creative decisions.',
    },
    {
      number: '02',
      title: 'Strategic Architecture',
      desc: 'Define key requirements, map user flows, and structure clear narrative or interface frameworks.',
    },
    {
      number: '03',
      title: 'Creative Experimentation',
      desc: 'Explore multiple visual directions, video storytelling angles, or interactive prototypes.',
    },
    {
      number: '04',
      title: 'Rigor & Refinement',
      desc: 'Edit down unnecessary noise, polish typography and motion, and optimize for clarity.',
    },
    {
      number: '05',
      title: 'Intentional Delivery',
      desc: 'Ship polished, high-impact assets and products designed for long-term engagement.',
    },
  ];

  return (
    <section id="process" className="w-full bg-white text-[#1D1D1F] border-t border-[#E5E5E7] py-14 md:py-20 px-6 sm:px-12 md:px-16 lg:px-24 scroll-mt-20 md:scroll-mt-24">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10 border-b border-[#E5E5E7] pb-6">
          <div>
            <span className="text-xs font-mono uppercase tracking-widest text-[#86868B] block mb-2 flex items-center gap-2">
              <Compass className="w-4 h-4 text-[#1D1D1F]" /> Methodology
            </span>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-medium tracking-tight text-[#1D1D1F]">
              How I Work
            </h2>
          </div>
          <p className="text-xs sm:text-sm text-[#86868B] max-w-md leading-relaxed">
            A disciplined, iterative workflow built to turn abstract ideas into functional, memorable outcomes.
          </p>
        </div>

        {/* Process Steps List */}
        <div className="space-y-3.5 max-w-5xl">
          {steps.map((step, idx) => (
            <motion.div
              key={step.number}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: idx * 0.08 }}
              className="p-5 sm:p-6 rounded-2xl bg-[#FAFAFC] border border-[#E5E5E7] flex flex-col md:flex-row md:items-center justify-between gap-3 sm:gap-6 hover:border-[#1D1D1F] transition-colors"
            >
              <div className="flex items-center gap-4 sm:gap-6">
                <span className="text-xs font-mono font-semibold text-[#1D1D1F] px-3 py-1.5 rounded-lg bg-white border border-[#E5E5E7]">
                  {step.number}
                </span>
                <h3 className="text-lg sm:text-xl font-medium text-[#1D1D1F]">
                  {step.title}
                </h3>
              </div>
              <p className="text-xs sm:text-sm text-[#515154] max-w-xl font-normal leading-relaxed md:text-right">
                {step.desc}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

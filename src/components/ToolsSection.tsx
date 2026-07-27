import React from 'react';
import { Wrench, CheckCircle2 } from 'lucide-react';
import { motion } from 'motion/react';

export const ToolsSection: React.FC = () => {
  const toolCategories = [
    {
      category: 'Video & Film Production',
      tools: ['Adobe Premiere Pro', 'DaVinci Resolve', 'CapCut Pro', 'Color Grading & Audio Mixing'],
    },
    {
      category: 'Design & Visual Identity',
      tools: ['Figma', 'Adobe Photoshop', 'Adobe Illustrator', 'Brand Design Systems'],
    },
    {
      category: 'UX/UI & Web Development',
      tools: ['HTML5 & CSS3', 'React & TypeScript', 'Tailwind CSS', 'Information Architecture'],
    },
    {
      category: 'Workflow & Generative AI',
      tools: ['AI-Assisted Production', 'ChatGPT Prompting', 'Midjourney', 'Digital Content Strategy'],
    },
  ];

  return (
    <section id="tools" className="w-full bg-[#FAFAFC] text-[#1D1D1F] border-t border-[#E5E5E7] py-14 md:py-20 px-6 sm:px-12 md:px-16 lg:px-24 scroll-mt-20 md:scroll-mt-24">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10 border-b border-[#E5E5E7] pb-6">
          <div>
            <span className="text-xs font-mono uppercase tracking-widest text-[#86868B] block mb-2 flex items-center gap-2">
              <Wrench className="w-4 h-4 text-[#1D1D1F]" /> Stack // Capabilities
            </span>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-medium tracking-tight text-[#1D1D1F]">
              Tools &amp; Technologies
            </h2>
          </div>
          <p className="text-xs sm:text-sm text-[#86868B] max-w-md leading-relaxed">
            Core creative software and technical stack used to execute projects across video, design, and code.
          </p>
        </div>

        {/* Tools Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {toolCategories.map((cat, idx) => (
            <motion.div
              key={cat.category}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.08 }}
              className="bg-white rounded-2xl border border-[#E5E5E7] p-5 flex flex-col justify-between hover:border-[#1D1D1F] transition-all"
            >
              <div>
                <span className="text-xs font-mono text-[#86868B] uppercase tracking-wider block mb-1.5">
                  0{idx + 1} // Category
                </span>
                <h3 className="text-base font-medium text-[#1D1D1F] mb-4 border-b border-[#E5E5E7] pb-2.5">
                  {cat.category}
                </h3>

                <ul className="space-y-2">
                  {cat.tools.map((tool, tIdx) => (
                    <li key={tIdx} className="flex items-center gap-2 text-xs font-mono text-[#515154]">
                      <CheckCircle2 className="w-3.5 h-3.5 text-[#1D1D1F] shrink-0" />
                      <span>{tool}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

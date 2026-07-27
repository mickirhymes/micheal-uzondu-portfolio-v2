import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import { motion } from 'motion/react';
import { Link } from 'react-router-dom';

interface EditorialProject {
  number: string;
  title: string;
  category: string;
  badge: string;
  path: string;
}

const editorialProjects: EditorialProject[] = [
  {
    number: '01',
    title: 'JMA Autos',
    category: 'Creative Direction • Video Production • Brand Design',
    badge: 'Creative Studio',
    path: '/work/jma-autos',
  },
  {
    number: '02',
    title: 'UX Master Learning Map',
    category: 'UX Design • UI Design • Frontend Development',
    badge: 'Case Study',
    path: '/work/ux-master',
  },
  {
    number: '03',
    title: 'Personal Brand',
    category: 'Creative Direction • Storytelling • Content Creation',
    badge: 'Personal Project',
    path: '/work/personal-brand',
  },
];

export const WorkPage: React.FC = () => {
  return (
    <div className="w-full min-h-screen bg-white text-[#1D1D1F] pt-28 md:pt-36 pb-24 px-6 sm:px-12 md:px-16 lg:px-24 selection:bg-[#1D1D1F] selection:text-white">
      <div className="max-w-7xl mx-auto">
        {/* Page Header */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="mb-16 md:mb-20"
        >
          {/* Eyebrow */}
          <span className="text-xs font-semibold text-[#1D1D1F] tracking-[0.16em] uppercase font-mono block mb-4">
            Index
          </span>

          {/* Large Page Title */}
          <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-[64px] font-medium tracking-tight text-[#1D1D1F] leading-[1.1] mb-6">
            Selected Work
          </h1>

          {/* Short Introduction */}
          <p className="text-base sm:text-lg md:text-[20px] font-normal text-[#6E6E73] leading-[1.5] max-w-2xl tracking-tight">
            A curated selection of creative projects spanning branding, filmmaking, design, storytelling and digital experiences.
          </p>
        </motion.div>

        {/* Refined Editorial-style Project Rows */}
        <div className="border-t border-[#E5E5E7] divide-y divide-[#E5E5E7]">
          {editorialProjects.map((project, index) => (
            <motion.div
              key={project.number}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 + index * 0.08, ease: [0.16, 1, 0.3, 1] }}
            >
              <Link
                to={project.path}
                className="group flex flex-col md:flex-row md:items-center justify-between py-8 md:py-10 px-4 sm:px-6 -mx-4 sm:-mx-6 rounded-2xl hover:bg-[#F5F5F7] transition-all duration-200 cursor-pointer gap-6 border border-transparent hover:border-[#E5E5E7] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1D1D1F]"
              >
                {/* Left Side: Number + Title */}
                <div className="flex items-start md:items-center gap-4 sm:gap-8">
                  <span className="font-mono text-xs sm:text-sm text-[#86868B] tracking-widest uppercase shrink-0 pt-1 md:pt-0">
                    {project.number}
                  </span>
                  <div>
                    <div className="flex items-center gap-3 mb-1">
                      <h2 className="text-2xl sm:text-3xl md:text-4xl font-medium tracking-tight text-[#1D1D1F] group-hover:text-black transition-colors">
                        {project.title}
                      </h2>
                      <span className="px-2.5 py-0.5 rounded text-[10px] font-mono font-medium bg-[#F5F5F7] border border-[#E5E5E7] text-[#515154] group-hover:bg-white group-hover:border-[#D2D2D7] transition-colors hidden sm:inline-block">
                        {project.badge}
                      </span>
                    </div>
                    <p className="text-xs sm:text-sm font-mono text-[#86868B] group-hover:text-[#515154] transition-colors tracking-wide md:hidden mt-2">
                      {project.category}
                    </p>
                  </div>
                </div>

                {/* Right Side: Category Tag + Clear Clickable CTA */}
                <div className="flex items-center justify-between md:justify-end gap-6 sm:gap-10">
                  <span className="text-xs sm:text-sm font-mono text-[#86868B] group-hover:text-[#1D1D1F] transition-colors tracking-wide hidden md:block">
                    {project.category}
                  </span>

                  <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-[#E5E5E7] bg-white group-hover:border-[#1D1D1F] group-hover:bg-[#1D1D1F] group-hover:text-white text-xs font-mono font-medium text-[#1D1D1F] transition-all duration-200 shrink-0">
                    <span>View Case Study</span>
                    <ArrowUpRight className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform duration-200" />
                  </div>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
};

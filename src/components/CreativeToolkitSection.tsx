import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Wrench, Sparkles, Video, Palette, Cpu } from 'lucide-react';

export interface CreativeTool {
  id: string;
  name: string;
  category: 'Video Production' | 'Design' | 'Content & Productivity';
  description: string;
  brandColor: string;
  logo: React.ReactNode;
}

export const creativeTools: CreativeTool[] = [
  // VIDEO PRODUCTION
  {
    id: 'premiere-pro',
    name: 'Adobe Premiere Pro',
    category: 'Video Production',
    description: 'Timeline-based video editing for commercial films, promos and social series.',
    brandColor: '#9999FF',
    logo: (
      <svg className="w-8 h-8 sm:w-9 sm:h-9" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
        <rect width="24" height="24" rx="5" fill="#00005B" />
        <path d="M5.5 7H10.5C12 7 13 7.8 13 9.2C13 10.6 12 11.4 10.5 11.4H7.5V17H5.5V7ZM7.5 9.8H10.2C11 9.8 11.4 9.5 11.4 9.2C11.4 8.8 11 8.6 10.2 8.6H7.5V9.8Z" fill="#9999FF" />
        <path d="M14 11H15.8V12.2H15.9C16.3 11.4 17.1 11 18 11C18.3 11 18.6 11.1 18.8 11.2V13.1C18.5 13 18.1 13 17.7 13C16.7 13 16 13.7 16 14.8V17H14V11Z" fill="#9999FF" />
      </svg>
    ),
  },
  {
    id: 'davinci-resolve',
    name: 'DaVinci Resolve',
    category: 'Video Production',
    description: 'Advanced cinematic color grading, Fairlight audio design and post-production.',
    brandColor: '#FF6B00',
    logo: (
      <svg className="w-8 h-8 sm:w-9 sm:h-9" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
        <rect width="24" height="24" rx="5" fill="#1A1A1A" />
        <circle cx="8.5" cy="8.5" r="4" fill="#FF4B4B" opacity="0.9" />
        <circle cx="15.5" cy="8.5" r="4" fill="#3B82F6" opacity="0.9" />
        <circle cx="12" cy="15" r="4" fill="#EAB308" opacity="0.9" />
      </svg>
    ),
  },
  {
    id: 'final-cut-pro',
    name: 'Final Cut Pro',
    category: 'Video Production',
    description: 'High-performance magnetic timeline video suites for fast turnaround edits.',
    brandColor: '#E11D48',
    logo: (
      <svg className="w-8 h-8 sm:w-9 sm:h-9" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
        <rect width="24" height="24" rx="5" fill="#262626" />
        <path d="M4 6L8 10H16L20 6H4Z" fill="#F43F5E" />
        <path d="M4 11H20V18C20 19.1 19.1 20 18 20H6C4.9 20 4 19.1 4 18V11Z" fill="#FB7185" />
        <circle cx="12" cy="15.5" r="2" fill="#FFFFFF" />
      </svg>
    ),
  },
  {
    id: 'capcut',
    name: 'CapCut',
    category: 'Video Production',
    description: 'Dynamic short-form reel assembly, trend audio sync and mobile video assets.',
    brandColor: '#000000',
    logo: (
      <svg className="w-8 h-8 sm:w-9 sm:h-9" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
        <rect width="24" height="24" rx="5" fill="#0F172A" />
        <path d="M6 7L12 11L18 7" stroke="#FFFFFF" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M6 17L12 13L18 17" stroke="#FFFFFF" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        <line x1="6" y1="12" x2="18" y2="12" stroke="#FFFFFF" strokeWidth="2" strokeLinecap="round" />
      </svg>
    ),
  },

  // DESIGN
  {
    id: 'photoshop',
    name: 'Adobe Photoshop',
    category: 'Design',
    description: 'Raster editing, key visual retouching, poster design and thumbnail art.',
    brandColor: '#31A8FF',
    logo: (
      <svg className="w-8 h-8 sm:w-9 sm:h-9" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
        <rect width="24" height="24" rx="5" fill="#001E36" />
        <path d="M5.5 7H10.5C12 7 13 7.8 13 9.2C13 10.6 12 11.4 10.5 11.4H7.5V17H5.5V7ZM7.5 9.8H10.2C11 9.8 11.4 9.5 11.4 9.2C11.4 8.8 11 8.6 10.2 8.6H7.5V9.8Z" fill="#31A8FF" />
        <path d="M14 15.2C14.4 15.7 15.1 16 16 16C16.8 16 17.3 15.6 17.3 15C17.3 14.4 16.8 14.1 15.8 13.8C14.3 13.3 13.8 12.6 13.8 11.5C13.8 10.1 15 9 16.7 9C17.8 9 18.6 9.3 19.2 9.8L18.4 11.1C17.9 10.7 17.3 10.4 16.6 10.4C15.9 10.4 15.4 10.8 15.4 11.3C15.4 11.8 15.8 12.1 16.8 12.4C18.2 12.9 18.9 13.6 18.9 14.8C18.9 16.2 17.6 17.4 15.8 17.4C14.5 17.4 13.6 16.9 12.9 16.2L14 15.2Z" fill="#31A8FF" />
      </svg>
    ),
  },
  {
    id: 'illustrator',
    name: 'Adobe Illustrator',
    category: 'Design',
    description: 'Vector logo design, iconography, brand marks and scalable graphic systems.',
    brandColor: '#FF9A00',
    logo: (
      <svg className="w-8 h-8 sm:w-9 sm:h-9" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
        <rect width="24" height="24" rx="5" fill="#330000" />
        <path d="M6 17L9 7H11L14 17H12L11.2 14H8.8L8 17H6ZM9.3 12.3H10.7L10 9.5L9.3 12.3Z" fill="#FF9A00" />
        <path d="M16 10.5C16 9.7 16.6 9.1 17.4 9.1C18.2 9.1 18.8 9.7 18.8 10.5C18.8 11.3 18.2 11.9 17.4 11.9C16.6 11.9 16 11.3 16 10.5ZM16.4 13H18.4V17H16.4V13Z" fill="#FF9A00" />
      </svg>
    ),
  },
  {
    id: 'canva',
    name: 'Canva',
    category: 'Design',
    description: 'Rapid social campaign templates, pitch decks, and collaborative visual layouts.',
    brandColor: '#00C4CC',
    logo: (
      <svg className="w-8 h-8 sm:w-9 sm:h-9" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
        <rect width="24" height="24" rx="5" fill="#00C4CC" />
        <path d="M12 6C8.68629 6 6 8.68629 6 12C6 15.3137 8.68629 18 12 18C14.5 18 16.5 16.5 17.3 14.5H14.8C14.2 15.4 13.2 16 12 16C9.79086 16 8 14.2091 8 12C8 9.79086 9.79086 8 12 8C13.2 8 14.2 8.6 14.8 9.5H17.3C16.5 7.5 14.5 6 12 6Z" fill="#FFFFFF" />
      </svg>
    ),
  },
  {
    id: 'figma',
    name: 'Figma',
    category: 'Design',
    description: 'UI/UX interface prototyping, component libraries and responsive web layouts.',
    brandColor: '#F24E1E',
    logo: (
      <svg className="w-8 h-8 sm:w-9 sm:h-9" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
        <rect width="24" height="24" rx="5" fill="#1E1E1E" />
        <path d="M8 18C6.34315 18 5 16.6569 5 15C5 13.3431 6.34315 12 8 12H11V18H8Z" fill="#0ACF83" />
        <path d="M5 9C5 7.34315 6.34315 6 8 6H11V12H8C6.34315 12 5 10.6569 5 9Z" fill="#F24E1E" />
        <path d="M11 6H14C15.6569 6 17 7.34315 17 9C17 10.6569 15.6569 12 14 12H11V6Z" fill="#FF7262" />
        <path d="M17 15C17 16.6569 15.6569 18 14 18C12.3431 18 11 16.6569 11 15C11 13.3431 12.3431 12 14 12C15.6569 12 17 13.3431 17 15Z" fill="#1ABCFE" />
        <path d="M8 12C9.65685 12 11 10.6569 11 9C11 7.34315 9.65685 6 8 6C6.34315 6 5 7.34315 5 9C5 10.6569 6.34315 12 8 12Z" fill="#A259FF" />
      </svg>
    ),
  },

  // CONTENT & PRODUCTIVITY
  {
    id: 'chatgpt',
    name: 'ChatGPT',
    category: 'Content & Productivity',
    description: 'AI-assisted brainstorming, copy drafting, storyboarding and script outline structure.',
    brandColor: '#10A37F',
    logo: (
      <svg className="w-8 h-8 sm:w-9 sm:h-9" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
        <rect width="24" height="24" rx="5" fill="#10A37F" />
        <path d="M12 5C8.13401 5 5 8.13401 5 12C5 15.866 8.13401 19 12 19C15.866 19 19 15.866 19 12C19 8.13401 15.866 5 12 5ZM12 17C9.23858 17 7 14.7614 7 12C7 9.23858 9.23858 7 12 7C14.7614 7 17 9.23858 17 12C17 14.7614 14.7614 17 12 17Z" fill="#FFFFFF" />
        <circle cx="12" cy="12" r="2.5" fill="#FFFFFF" />
      </svg>
    ),
  },
  {
    id: 'google-workspace',
    name: 'Google Workspace',
    category: 'Content & Productivity',
    description: 'Cloud document collaboration, campaign sheets, drive storage and client comms.',
    brandColor: '#4285F4',
    logo: (
      <svg className="w-8 h-8 sm:w-9 sm:h-9" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
        <rect width="24" height="24" rx="5" fill="#FFFFFF" stroke="#E5E5E7" />
        <path d="M19.35 10.04C18.67 6.59 15.64 4 12 4 9.11 4 6.6 5.64 5.35 8.04 2.34 8.36 0 10.91 0 14c0 3.31 2.69 6 6 6h13c2.76 0 5-2.24 5-5 0-2.64-2.05-4.78-4.65-4.96z" fill="#4285F4" transform="scale(0.85) translate(2, 2)" />
        <path d="M12 8V12L15 15" stroke="#EA4335" strokeWidth="2" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    id: 'microsoft-office',
    name: 'Microsoft Office',
    category: 'Content & Productivity',
    description: 'Executive pitch deck presentations, client proposals and business documentation.',
    brandColor: '#D83B01',
    logo: (
      <svg className="w-8 h-8 sm:w-9 sm:h-9" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
        <rect width="24" height="24" rx="5" fill="#D83B01" />
        <path d="M6 6H12V12H6V6Z" fill="#FFFFFF" opacity="0.9" />
        <path d="M12 6H18V12H12V6Z" fill="#FFFFFF" opacity="0.7" />
        <path d="M6 12H12V18H6V12Z" fill="#FFFFFF" opacity="0.8" />
        <path d="M12 12H18V18H12V12Z" fill="#FFFFFF" opacity="0.95" />
      </svg>
    ),
  },
  {
    id: 'notion',
    name: 'Notion',
    category: 'Content & Productivity',
    description: 'Production schedules, content calendar management and creative project wikis.',
    brandColor: '#000000',
    logo: (
      <svg className="w-8 h-8 sm:w-9 sm:h-9" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
        <rect width="24" height="24" rx="5" fill="#000000" />
        <path d="M5.5 5.5H18.5V18.5H5.5V5.5Z" stroke="#FFFFFF" strokeWidth="1.5" />
        <path d="M8.5 8.5V15.5L12 11.5L15.5 15.5V8.5" stroke="#FFFFFF" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
  },
];

type CategoryFilter = 'All' | 'Video Production' | 'Design' | 'Content & Productivity';

export const CreativeToolkitSection: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState<CategoryFilter>('All');

  const categories: { label: CategoryFilter; icon: React.ReactNode }[] = [
    { label: 'All', icon: <Sparkles className="w-3.5 h-3.5" /> },
    { label: 'Video Production', icon: <Video className="w-3.5 h-3.5" /> },
    { label: 'Design', icon: <Palette className="w-3.5 h-3.5" /> },
    { label: 'Content & Productivity', icon: <Cpu className="w-3.5 h-3.5" /> },
  ];

  const filteredTools = creativeTools.filter(
    (tool) => activeCategory === 'All' || tool.category === activeCategory
  );

  return (
    <section
      id="creative-toolkit"
      className="w-full bg-white text-[#1D1D1F] py-20 md:py-28 px-6 sm:px-12 md:px-16 lg:px-24 border-t border-[#E5E5E7]"
    >
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10 md:mb-14 border-b border-[#E5E5E7] pb-8">
          <div>
            <span className="text-xs font-mono uppercase tracking-widest text-[#86868B] block mb-3 flex items-center gap-2">
              <Wrench className="w-4 h-4 text-[#1D1D1F]" /> Software &amp; Tech Stack
            </span>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-medium tracking-tight text-[#1D1D1F]">
              Creative Toolkit
            </h2>
          </div>
          <p className="text-xs sm:text-sm text-[#86868B] max-w-md leading-relaxed">
            The software and tools I use to bring ideas from concept to completion.
          </p>
        </div>

        {/* Category Filter Pills */}
        <div className="flex flex-wrap items-center gap-2 mb-10">
          {categories.map((cat) => {
            const isActive = activeCategory === cat.label;
            return (
              <button
                key={cat.label}
                onClick={() => setActiveCategory(cat.label)}
                className={`px-4 py-2 rounded-full text-xs font-medium font-mono tracking-wide transition-all duration-300 flex items-center gap-2 border focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1D1D1F] ${
                  isActive
                    ? 'bg-[#1D1D1F] text-white border-[#1D1D1F] shadow-sm'
                    : 'bg-[#FAFAFC] text-[#515154] border-[#E5E5E7] hover:border-[#86868B] hover:text-[#1D1D1F]'
                }`}
              >
                {cat.icon}
                <span>{cat.label}</span>
              </button>
            );
          })}
        </div>

        {/* 4-column responsive grid */}
        <motion.div
          layout
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5"
        >
          <AnimatePresence mode="popLayout">
            {filteredTools.map((tool, idx) => (
              <motion.div
                key={tool.id}
                layout
                initial={{ opacity: 0, scale: 0.96, y: 12 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.96, y: -12 }}
                transition={{ duration: 0.3, delay: idx * 0.04 }}
                className="rounded-2xl bg-[#FAFAFC] border border-[#E5E5E7] p-6 hover:border-[#1D1D1F] hover:shadow-md transition-all duration-300 flex flex-col justify-between group h-full"
              >
                <div>
                  {/* Icon + Category Tag Header */}
                  <div className="flex items-center justify-between mb-5">
                    <div className="p-1 rounded-xl bg-white border border-[#E5E5E7] shadow-sm group-hover:scale-105 transition-transform duration-300">
                      {tool.logo}
                    </div>
                    <span className="text-[10px] font-mono uppercase tracking-wider text-[#86868B] bg-[#F0F0F2] border border-[#E5E5E7] px-2.5 py-1 rounded-full">
                      {tool.category}
                    </span>
                  </div>

                  {/* Tool Name */}
                  <h3 className="text-base font-medium text-[#1D1D1F] group-hover:text-black transition-colors mb-2">
                    {tool.name}
                  </h3>

                  {/* Description */}
                  <p className="text-xs text-[#515154] leading-relaxed">
                    {tool.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
};

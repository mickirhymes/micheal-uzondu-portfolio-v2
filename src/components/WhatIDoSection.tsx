import React from 'react';
import { motion } from 'motion/react';
import {
  Film,
  Compass,
  Share2,
  Palette,
  Camera,
  Sparkles,
  Layers,
} from 'lucide-react';

export interface ServiceItem {
  id: string;
  number: string;
  title: string;
  description: string;
  icon: React.ReactNode;
}

export const servicesData: ServiceItem[] = [
  {
    id: 'video-production',
    number: '01',
    title: 'Video Production & Editing',
    description:
      'From concept to final delivery, I produce engaging videos for brands, businesses and creators.',
    icon: <Film className="w-5 h-5 text-[#1D1D1F]" />,
  },
  {
    id: 'content-strategy',
    number: '02',
    title: 'Content Strategy',
    description:
      'Planning and executing content that supports brand awareness, engagement and business goals.',
    icon: <Compass className="w-5 h-5 text-[#1D1D1F]" />,
  },
  {
    id: 'social-media',
    number: '03',
    title: 'Social Media Management',
    description:
      'Managing social platforms through consistent publishing, community engagement and performance-driven content.',
    icon: <Share2 className="w-5 h-5 text-[#1D1D1F]" />,
  },
  {
    id: 'graphic-design',
    number: '04',
    title: 'Graphic Design',
    description:
      'Creating marketing creatives, promotional materials and digital assets that strengthen brand identity.',
    icon: <Palette className="w-5 h-5 text-[#1D1D1F]" />,
  },
  {
    id: 'automotive-photography',
    number: '05',
    title: 'Automotive Photography',
    description:
      'Capturing premium vehicle imagery that enhances marketing campaigns, listings and brand presentation.',
    icon: <Camera className="w-5 h-5 text-[#1D1D1F]" />,
  },
  {
    id: 'creative-direction',
    number: '06',
    title: 'Creative Direction',
    description:
      'Leading creative projects from idea to execution while maintaining consistency and quality.',
    icon: <Sparkles className="w-5 h-5 text-[#1D1D1F]" />,
  },
];

interface WhatIDoSectionProps {
  title?: string;
  subtitle?: string;
  services?: ServiceItem[];
}

export const WhatIDoSection: React.FC<WhatIDoSectionProps> = ({
  title = 'What I Do',
  subtitle = 'Helping brands, businesses and creators communicate through compelling visual storytelling and strategic content.',
  services = servicesData,
}) => {
  return (
    <section
      id="what-i-do"
      className="w-full bg-white text-[#1D1D1F] py-20 md:py-28 px-6 sm:px-12 md:px-16 lg:px-24 border-t border-[#E5E5E7]"
    >
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-12 md:mb-16 border-b border-[#E5E5E7] pb-8">
          <div>
            <span className="text-xs font-mono uppercase tracking-widest text-[#86868B] block mb-3 flex items-center gap-2">
              <Layers className="w-4 h-4 text-[#1D1D1F]" /> Core Services
            </span>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-medium tracking-tight text-[#1D1D1F]">
              {title}
            </h2>
          </div>
          <p className="text-xs sm:text-sm text-[#86868B] max-w-md leading-relaxed">
            {subtitle}
          </p>
        </div>

        {/* Responsive Grid: Desktop: 3 columns, Tablet: 2 columns, Mobile: 1 column */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {services.map((service, index) => (
            <motion.div
              key={service.id}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.08 }}
              className="rounded-2xl bg-[#FAFAFC] border border-[#E5E5E7] p-6 sm:p-8 hover:border-[#1D1D1F] hover:shadow-md transition-all duration-300 flex flex-col justify-between group h-full"
            >
              <div>
                {/* Header: Number + Icon */}
                <div className="flex items-center justify-between mb-6">
                  <div className="p-2.5 rounded-xl bg-white border border-[#E5E5E7] shadow-sm group-hover:scale-105 transition-transform duration-300">
                    {service.icon}
                  </div>
                  <span className="text-xs font-mono font-medium text-[#86868B] uppercase tracking-widest bg-[#F0F0F2] border border-[#E5E5E7] px-3 py-1 rounded-full">
                    {service.number}
                  </span>
                </div>

                {/* Service Title */}
                <h3 className="text-lg sm:text-xl font-medium text-[#1D1D1F] group-hover:text-black transition-colors mb-3">
                  {service.title}
                </h3>

                {/* Description */}
                <p className="text-xs sm:text-sm text-[#515154] leading-relaxed">
                  {service.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

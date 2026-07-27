import React from 'react';
import { ArrowUpRight, Film, Layout } from 'lucide-react';
import { Link } from 'react-router-dom';

import jmaHeroVideo from '../assets/videos/jma/hero.mp4';
import uxHomepage from '../assets/images/ux-master/ux_homepage.png';
import creatorReelVid from '../assets/videos/creative-showcase/creator_reel.mp4';

export const SelectedWorkSection: React.FC = () => {
  const projects = [
    {
      number: '01',
      tag: '01 // JMA AUTOS',
      title: 'JMA Autos — Driving Trust Through Visual Storytelling',
      category: 'Creative Direction • Video Production • Brand Strategy',
      description:
        'Transformed the digital presence of an automobile import brand through monthly commercial reels, vehicle walkthroughs, and brand collateral that built remote buyer confidence.',
      role: 'Head of Media & Creative Department',
      industry: 'Automotive Import',
      path: '/work/jma-autos',
      type: 'video',
      mediaSrc: jmaHeroVideo,
      highlightMetric: '100+ Videos Produced • Creative Direction • Brand Strategy',
    },
    {
      number: '02',
      tag: '02 // UI/UX DESIGN',
      title: 'UX Master Learning Map — Designing a Better Learning Journey',
      category: 'Product Design • UI/UX • Frontend Development',
      description:
        'A self-initiated EdTech platform solving resource fragmentation through an interactive learning map that makes foundational UI/UX education freely accessible.',
      role: 'Creator, Product Designer & Developer',
      industry: 'EdTech / Self-Paced Learning',
      path: '/work/uiux',
      type: 'image',
      mediaSrc: uxHomepage,
      highlightMetric: 'Free Access • Interactive Nodes • Figma & React',
    },
    {
      number: '03',
      tag: '03 // CREATIVE SHOWCASE',
      title: 'Creative Showcase — Visual Direction & Entrepreneurship',
      category: 'Filmmaking • Food & Hospitality • Apparel • BTS',
      description:
        'A curated showcase of creative direction, director reels, Chow Plug food brand catering, streetwear apparel experiments, and behind-the-scenes film stills.',
      role: 'Creative Director & Brand Creator',
      industry: 'Multidisciplinary Creative',
      path: '/work/creative-showcase',
      type: 'video',
      mediaSrc: creatorReelVid,
      highlightMetric: 'Director Reels • Chow Plug Brand • Streetwear',
    },
  ];

  return (
    <section id="work" className="w-full bg-[#FAFAFC] border-t border-[#E5E5E7] text-[#1D1D1F] py-14 md:py-20 px-6 sm:px-12 md:px-16 lg:px-24 scroll-mt-20 md:scroll-mt-24">
      <div className="max-w-7xl mx-auto">
        {/* Featured Project Cards */}
        <div className="space-y-10">
          {projects.map((project) => (
            <article
              key={project.number}
              className="bg-white rounded-3xl border border-[#E5E5E7] overflow-hidden hover:border-[#D2D2D7] transition-all shadow-sm p-6 sm:p-8 lg:p-10 flex flex-col justify-between"
            >
              <div>
                {/* Category Header */}
                <div className="flex flex-wrap items-center justify-between gap-3 mb-5 pb-4 border-b border-[#F0F0F2]">
                  <span className="text-xs font-mono uppercase tracking-widest text-[#86868B]">
                    {project.tag}
                  </span>
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="px-3.5 py-1.5 rounded-full bg-[#1D1D1F] text-white text-xs font-mono font-medium shadow-2xs">
                      {project.highlightMetric}
                    </span>
                  </div>
                </div>

                {/* Media Preview */}
                <Link
                  to={project.path}
                  className="block relative w-full aspect-[21/9] sm:aspect-[2.2/1] rounded-2xl overflow-hidden bg-[#0A0A0C] border border-[#E5E5E7] mb-6 group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1D1D1F]"
                >
                  {project.type === 'video' ? (
                    <video
                      src={project.mediaSrc}
                      autoPlay
                      loop
                      muted
                      playsInline
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-[1.02]"
                    />
                  ) : (
                    <img
                      src={project.mediaSrc}
                      alt={project.title}
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-[1.02]"
                    />
                  )}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent opacity-60 group-hover:opacity-40 transition-opacity" />
                  <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between text-white text-xs font-mono">
                    <span className="flex items-center gap-2 bg-black/40 backdrop-blur-md px-3 py-1 rounded-full border border-white/20">
                      {project.type === 'video' ? (
                        <Film className="w-3.5 h-3.5 text-white/90 animate-pulse" />
                      ) : (
                        <Layout className="w-3.5 h-3.5 text-white/90" />
                      )}
                      Preview
                    </span>
                    <span className="px-3.5 py-1.5 rounded-full bg-white/20 backdrop-blur-md border border-white/30 text-white font-medium group-hover:bg-white group-hover:text-black transition-all flex items-center gap-1.5">
                      <span>View Case Study</span>
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </span>
                  </div>
                </Link>

                {/* Content */}
                <div className="max-w-4xl space-y-3 mb-6">
                  <h3 className="text-2xl sm:text-3xl font-medium tracking-tight text-[#1D1D1F]">
                    <Link to={project.path} className="hover:text-black transition-colors">
                      {project.title}
                    </Link>
                  </h3>
                  <p className="text-xs sm:text-sm text-[#515154] leading-relaxed font-normal">
                    {project.description}
                  </p>
                  <div className="pt-1 flex flex-wrap items-center gap-5 text-xs font-mono text-[#86868B]">
                    <div>
                      <span className="uppercase tracking-wider text-[#A1A1A6] block mb-0.5">Role</span>
                      <span className="text-[#1D1D1F] font-semibold text-xs sm:text-sm">{project.role}</span>
                    </div>
                    <div className="hidden sm:block text-[#E5E5E7]">•</div>
                    <div>
                      <span className="uppercase tracking-wider text-[#A1A1A6] block mb-0.5">Industry</span>
                      <span className="text-[#1D1D1F] font-medium text-xs sm:text-sm">{project.industry}</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* ONE CTA BUTTON */}
              <div className="pt-4 border-t border-[#F0F0F2] flex items-center justify-between">
                <Link
                  to={project.path}
                  className="inline-flex items-center gap-2 px-5 py-2.5 bg-[#1D1D1F] text-white text-xs font-mono uppercase tracking-wider font-semibold rounded-full hover:bg-black active:scale-[0.98] transition-all shadow-2xs group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1D1D1F]"
                >
                  <span>View Full Case Study →</span>
                </Link>

                <span className="text-xs font-mono text-[#86868B] hidden sm:inline">
                  Dedicated Case Study Page
                </span>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};



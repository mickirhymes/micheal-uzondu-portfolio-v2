import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  Play,
  Maximize,
  ChevronDown,
  ChevronUp,
  CheckCircle2,
  Film,
  Sparkles,
  Camera,
  Shirt,
  Utensils,
  Users,
  ArrowUpRight,
  Video,
  Eye,
  Heart,
  Award,
} from 'lucide-react';
import { AnimatedCounter } from './AnimatedCounter';
import { LightboxModal, MediaAsset } from './MediaSystem';

import creatorReelVid from '../assets/videos/creative-showcase/creator_reel.mp4';

// Photo Globs for Chow Plug, Apparel, and Creative Team
const chowPlugGlob = import.meta.glob<{ default: string }>(
  '../assets/images/creative-showcase/chow-plug/*.{png,jpg,jpeg,webp,svg}',
  { eager: true }
);
const apparelGlob = import.meta.glob<{ default: string }>(
  '../assets/images/creative-showcase/apparel/*.{png,jpg,jpeg,webp,svg}',
  { eager: true }
);
const creativeTeamGlob = import.meta.glob<{ default: string }>(
  '../assets/images/creative-showcase/creative-team/*.{png,jpg,jpeg,webp,svg}',
  { eager: true }
);

const chowPlugAssets: MediaAsset[] = Object.entries(chowPlugGlob).map(([path, module], idx) => ({
  number: String(idx + 1).padStart(2, '0'),
  title: `Chow Plug Catering & Brand ${idx + 1}`,
  category: 'Food & Hospitality Brand',
  description: 'Culinary experience design, event catering media, and brand identity photography for Chow Plug.',
  type: 'image',
  image: module.default,
}));

const apparelAssets: MediaAsset[] = Object.entries(apparelGlob).map(([path, module], idx) => ({
  number: String(idx + 1).padStart(2, '0'),
  title: `Streetwear & Apparel Concept ${idx + 1}`,
  category: 'Apparel Design',
  description: 'Garment tech packs, typography prints, and streetwear apparel design experiments.',
  type: 'image',
  image: module.default,
}));

const creativeTeamAssets: MediaAsset[] = Object.entries(creativeTeamGlob).map(([path, module], idx) => ({
  number: String(idx + 1).padStart(2, '0'),
  title: `Creative Production & Team Still ${idx + 1}`,
  category: 'Behind The Scenes',
  description: 'On-set cinematography, lighting setups, and collaborative film team stills.',
  type: 'image',
  image: module.default,
}));

const showcaseVideoAssets: MediaAsset[] = [
  {
    number: '01',
    title: 'Personal Filmmaking & Creator Reel',
    category: 'Director & Filmmaker Reel',
    description: 'High-octane montage of short films, visual effects experiments, commercial cuts and creative direction.',
    src: creatorReelVid,
    type: 'video',
    aspectRatio: 'video',
  },
];

export const CreativeShowcaseInlineCaseStudy: React.FC = () => {
  const [isExpanded, setIsExpanded] = useState(false);

  // Lightbox Modal state
  const [isLightboxOpen, setIsLightboxOpen] = useState(false);
  const [lightboxItems, setLightboxItems] = useState<MediaAsset[]>([]);
  const [lightboxIndex, setLightboxIndex] = useState(0);
  const [lightboxTitle, setLightboxTitle] = useState('Creative Showcase');

  const openLightbox = (items: MediaAsset[], index: number, title: string) => {
    setLightboxItems(items);
    setLightboxIndex(index);
    setLightboxTitle(title);
    setIsLightboxOpen(true);
  };

  const toggleExpand = () => {
    setIsExpanded((prev) => !prev);
  };

  return (
    <article
      id="creative-showcase"
      className="bg-white rounded-3xl border border-[#E5E5E7] overflow-hidden hover:border-[#D2D2D7] transition-all shadow-sm"
    >
      {/* CARD TOP / PREVIEW HEADER */}
      <div className="p-6 sm:p-10 lg:p-12">
        {/* Category Header */}
        <div className="flex flex-wrap items-center justify-between gap-4 mb-6 pb-4 border-b border-[#F0F0F2]">
          <span className="text-xs font-mono uppercase tracking-widest text-[#86868B]">
            03 // CREATIVE SHOWCASE
          </span>
          <span className="px-3.5 py-1.5 rounded-full bg-[#FAFAFC] border border-[#E5E5E7] text-xs font-mono font-medium text-[#1D1D1F]">
            Filmmaking • Food &amp; Hospitality • Streetwear • BTS
          </span>
        </div>

        {/* Large Preview Video / Hero Asset */}
        <div className="relative w-full aspect-video rounded-2xl overflow-hidden bg-[#0A0A0C] border border-[#E5E5E7] mb-8 group">
          <video
            src={creatorReelVid}
            autoPlay
            loop
            muted
            playsInline
            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-[1.02]"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent" />
          <div className="absolute bottom-6 left-6 right-6 flex items-center justify-between text-white text-xs font-mono">
            <span className="flex items-center gap-2">
              <Film className="w-4 h-4 text-white/90 animate-pulse" /> Creator Reel &amp; Film Montage
            </span>
            <button
              onClick={() => openLightbox(showcaseVideoAssets, 0, 'Personal Creator Reel')}
              className="px-3.5 py-1.5 rounded-full bg-white/20 backdrop-blur-md border border-white/30 text-white hover:bg-white hover:text-black transition-all flex items-center gap-1.5 cursor-pointer"
            >
              <Play className="w-3.5 h-3.5 fill-current" /> Watch Creator Reel
            </button>
          </div>
        </div>

        {/* Title, Description & Role */}
        <div className="max-w-4xl space-y-4 mb-8">
          <h3 className="text-2xl sm:text-4xl font-medium tracking-tight text-[#1D1D1F]">
            Creative Showcase — Visual Direction, Filmmaking &amp; Entrepreneurship
          </h3>
          <p className="text-sm sm:text-base text-[#515154] leading-relaxed font-normal">
            A curated showcase of creative direction, personal filmmaking reels, entrepreneurial food brand (Chow Plug), apparel design experiments, and behind-the-scenes collaborative media.
          </p>
          <div className="pt-2 flex flex-wrap items-center gap-6 text-xs font-mono text-[#86868B]">
            <div>
              <span className="uppercase tracking-wider text-[#A1A1A6] block mb-1">Role</span>
              <span className="text-[#1D1D1F] font-semibold text-sm">
                Creative Director, Filmmaker &amp; Brand Creator
              </span>
            </div>
            <div className="hidden sm:block text-[#E5E5E7]">•</div>
            <div>
              <span className="uppercase tracking-wider text-[#A1A1A6] block mb-1">Pillars</span>
              <span className="text-[#1D1D1F] font-medium text-sm">Film, Brand Building, Apparel, BTS</span>
            </div>
          </div>
        </div>

        {/* CTA Button */}
        <div className="pt-4 border-t border-[#F0F0F2] flex items-center justify-between">
          <button
            onClick={toggleExpand}
            className="inline-flex items-center gap-2 px-6 py-3.5 bg-[#1D1D1F] text-white text-xs font-mono uppercase tracking-wider font-semibold rounded-full hover:bg-black active:scale-[0.98] transition-all cursor-pointer shadow-sm group"
          >
            <span>{isExpanded ? 'Collapse Case Study' : 'View Case Study'}</span>
            {isExpanded ? (
              <ChevronUp className="w-4 h-4 text-white/80" />
            ) : (
              <ChevronDown className="w-4 h-4 text-white/80 group-hover:translate-y-0.5 transition-transform" />
            )}
          </button>

          <span className="text-xs font-mono text-[#86868B] hidden sm:inline">
            {isExpanded ? 'Detailed Case Study Open' : 'Click to expand inline full case study'}
          </span>
        </div>
      </div>

      {/* EXPANDED DETAILED CASE STUDY */}
      <AnimatePresence>
        {isExpanded && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            className="border-t border-[#E5E5E7] bg-[#FAFAFC] overflow-hidden"
          >
            <div className="p-6 sm:p-10 lg:p-12 space-y-16">
              {/* 1. OVERVIEW & PHILOSOPHY */}
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
                {/* Overview */}
                <div className="lg:col-span-6 space-y-4">
                  <span className="text-xs font-mono uppercase tracking-widest text-[#86868B] block">
                    01 // Philosophy &amp; Vision
                  </span>
                  <h4 className="text-2xl font-medium text-[#1D1D1F]">
                    Multi-Disciplinary Brand Expression
                  </h4>
                  <p className="text-sm text-[#515154] leading-relaxed">
                    True creative expression transcends any single medium. Whether directing a cinematic commercial reel, launching a ghost kitchen catering concept like Chow Plug, or prototyping garment tech-packs for streetwear, my work centers on storytelling, emotion, and flawless visual execution.
                  </p>
                </div>

                {/* Creative Pillars */}
                <div className="lg:col-span-6 space-y-4">
                  <span className="text-xs font-mono uppercase tracking-widest text-[#86868B] block">
                    02 // Showcase Ventures
                  </span>
                  <div className="space-y-3">
                    {[
                      {
                        title: 'Personal Filmmaking & Directing',
                        desc: 'Cinematic storytelling, camera operating, color grading, and video editing for short films and commercial campaigns.',
                      },
                      {
                        title: 'Chow Plug — Food & Catering Venture',
                        desc: 'Co-founded and visually branded a culinary catering brand, creating appetite-inducing photography and promotional content.',
                      },
                      {
                        title: 'Streetwear Apparel & Merchandise',
                        desc: 'Designed custom apparel concepts, garment graphics, typography lockups, and product photography.',
                      },
                    ].map((item, idx) => (
                      <div
                        key={idx}
                        className="p-4 rounded-xl bg-white border border-[#E5E5E7] flex items-start gap-3"
                      >
                        <CheckCircle2 className="w-4 h-4 text-[#1D1D1F] shrink-0 mt-0.5" />
                        <div>
                          <h5 className="text-xs font-mono font-semibold text-[#1D1D1F] mb-1">
                            {item.title}
                          </h5>
                          <p className="text-xs text-[#515154] leading-relaxed">{item.desc}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* 2. CREATIVE MODULES */}
              <div className="pt-8 border-t border-[#E5E5E7]">
                <span className="text-xs font-mono uppercase tracking-widest text-[#86868B] block mb-6">
                  03 // Creative Domains
                </span>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                  <div className="p-6 bg-white rounded-2xl border border-[#E5E5E7] space-y-2">
                    <Video className="w-5 h-5 text-[#1D1D1F]" />
                    <h5 className="text-base font-medium text-[#1D1D1F]">Cinematography</h5>
                    <p className="text-xs text-[#515154] leading-relaxed">
                      Direction, camera operating, lighting setups, and post-production editing.
                    </p>
                  </div>

                  <div className="p-6 bg-white rounded-2xl border border-[#E5E5E7] space-y-2">
                    <Utensils className="w-5 h-5 text-[#1D1D1F]" />
                    <h5 className="text-base font-medium text-[#1D1D1F]">Food &amp; Hospitality</h5>
                    <p className="text-xs text-[#515154] leading-relaxed">
                      Culinary photography, brand design, social media campaigns, and event promotion.
                    </p>
                  </div>

                  <div className="p-6 bg-white rounded-2xl border border-[#E5E5E7] space-y-2">
                    <Shirt className="w-5 h-5 text-[#1D1D1F]" />
                    <h5 className="text-base font-medium text-[#1D1D1F]">Apparel Design</h5>
                    <p className="text-xs text-[#515154] leading-relaxed">
                      Garment design, graphic placement, print typography, and lifestyle lookbooks.
                    </p>
                  </div>

                  <div className="p-6 bg-white rounded-2xl border border-[#E5E5E7] space-y-2">
                    <Users className="w-5 h-5 text-[#1D1D1F]" />
                    <h5 className="text-base font-medium text-[#1D1D1F]">On-Set Collaborations</h5>
                    <p className="text-xs text-[#515154] leading-relaxed">
                      Behind-the-scenes filmmaking, crew direction, and creative production stills.
                    </p>
                  </div>
                </div>
              </div>

              {/* 3. STATISTICS SECTION WITH ANIMATED COUNTERS */}
              <div className="pt-8 border-t border-[#E5E5E7]">
                <div className="flex items-center justify-between gap-4 mb-6">
                  <div>
                    <span className="text-xs font-mono uppercase tracking-widest text-[#86868B] block mb-1">
                      04 // Creative Impact
                    </span>
                    <h4 className="text-2xl font-medium text-[#1D1D1F]">Portfolio Highlights</h4>
                  </div>
                </div>

                <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                  {[
                    {
                      icon: Film,
                      label: 'Filmmaking Reel',
                      val: 'Director',
                    },
                    {
                      icon: Utensils,
                      label: 'Food Venture',
                      val: 'Chow Plug',
                    },
                    {
                      icon: Shirt,
                      label: 'Apparel Concepts',
                      val: '8+ Designs',
                    },
                    {
                      icon: Users,
                      label: 'Film Crew Stills',
                      val: 'Collaborative',
                    },
                  ].map((stat, idx) => {
                    const IconComp = stat.icon;
                    return (
                      <div
                        key={idx}
                        className="p-5 bg-white rounded-2xl border border-[#E5E5E7] flex flex-col justify-between hover:border-[#1D1D1F] transition-colors"
                      >
                        <div className="flex items-center justify-between text-[#86868B] mb-3">
                          <IconComp className="w-4 h-4 text-[#1D1D1F]" />
                          <span className="text-[10px] font-mono">0{idx + 1}</span>
                        </div>
                        <div>
                          <p className="text-xl sm:text-2xl font-semibold text-[#1D1D1F] font-mono tracking-tight mb-1">
                            <AnimatedCounter value={stat.val} />
                          </p>
                          <span className="text-[11px] font-mono text-[#86868B] uppercase tracking-wider block">
                            {stat.label}
                          </span>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* 4. CHOW PLUG FOOD BRAND GALLERY */}
              {chowPlugAssets.length > 0 && (
                <div className="pt-8 border-t border-[#E5E5E7]">
                  <div className="flex items-center justify-between gap-4 mb-6">
                    <div>
                      <span className="text-xs font-mono uppercase tracking-widest text-[#86868B] block mb-1">
                        05 // Chow Plug — Culinary Venture
                      </span>
                      <h4 className="text-2xl font-medium text-[#1D1D1F]">Food &amp; Event Media</h4>
                    </div>
                    <span className="text-xs font-mono text-[#86868B]">
                      {chowPlugAssets.length} Photos
                    </span>
                  </div>

                  <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
                    {chowPlugAssets.map((photo, idx) => (
                      <button
                        key={photo.number}
                        onClick={() => openLightbox(chowPlugAssets, idx, 'Chow Plug Food Brand')}
                        className="group relative aspect-square rounded-xl overflow-hidden bg-[#E5E5E7] border border-[#E5E5E7] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1D1D1F]"
                      >
                        <img
                          src={photo.image}
                          alt={photo.title}
                          loading="lazy"
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end p-3">
                          <span className="text-white text-[11px] font-mono truncate flex items-center gap-1">
                            <Maximize className="w-3 h-3" /> Enlarge
                          </span>
                        </div>
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* 5. APPAREL DESIGN GALLERY */}
              {apparelAssets.length > 0 && (
                <div className="pt-8 border-t border-[#E5E5E7]">
                  <div className="flex items-center justify-between gap-4 mb-6">
                    <div>
                      <span className="text-xs font-mono uppercase tracking-widest text-[#86868B] block mb-1">
                        06 // Apparel Design
                      </span>
                      <h4 className="text-2xl font-medium text-[#1D1D1F]">Streetwear &amp; Garment Concepts</h4>
                    </div>
                    <span className="text-xs font-mono text-[#86868B]">
                      {apparelAssets.length} Designs
                    </span>
                  </div>

                  <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
                    {apparelAssets.map((photo, idx) => (
                      <button
                        key={photo.number}
                        onClick={() => openLightbox(apparelAssets, idx, 'Streetwear Apparel Design')}
                        className="group relative aspect-square rounded-xl overflow-hidden bg-[#E5E5E7] border border-[#E5E5E7] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1D1D1F]"
                      >
                        <img
                          src={photo.image}
                          alt={photo.title}
                          loading="lazy"
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end p-3">
                          <span className="text-white text-[11px] font-mono truncate flex items-center gap-1">
                            <Maximize className="w-3 h-3" /> Enlarge
                          </span>
                        </div>
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* 6. CREATIVE TEAM & BTS GALLERY */}
              {creativeTeamAssets.length > 0 && (
                <div className="pt-8 border-t border-[#E5E5E7]">
                  <div className="flex items-center justify-between gap-4 mb-6">
                    <div>
                      <span className="text-xs font-mono uppercase tracking-widest text-[#86868B] block mb-1">
                        07 // Behind The Scenes
                      </span>
                      <h4 className="text-2xl font-medium text-[#1D1D1F]">Film Sets &amp; Creative Team Stills</h4>
                    </div>
                    <span className="text-xs font-mono text-[#86868B]">
                      {creativeTeamAssets.length} Stills
                    </span>
                  </div>

                  <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
                    {creativeTeamAssets.map((photo, idx) => (
                      <button
                        key={photo.number}
                        onClick={() => openLightbox(creativeTeamAssets, idx, 'Behind the Scenes Film Stills')}
                        className="group relative aspect-[4/3] rounded-xl overflow-hidden bg-[#E5E5E7] border border-[#E5E5E7] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1D1D1F]"
                      >
                        <img
                          src={photo.image}
                          alt={photo.title}
                          loading="lazy"
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end p-3">
                          <span className="text-white text-[11px] font-mono truncate flex items-center gap-1">
                            <Maximize className="w-3 h-3" /> Enlarge
                          </span>
                        </div>
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Lightbox Modal */}
      <LightboxModal
        isOpen={isLightboxOpen}
        onClose={() => setIsLightboxOpen(false)}
        items={lightboxItems}
        currentIndex={lightboxIndex}
        onSelectIndex={(idx) => setLightboxIndex(idx)}
        title={lightboxTitle}
      />
    </article>
  );
};

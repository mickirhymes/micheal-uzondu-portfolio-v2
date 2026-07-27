import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  Play,
  Maximize,
  ChevronDown,
  ChevronUp,
  CheckCircle2,
  Film,
  Camera,
  Sparkles,
  BarChart2,
  Layers,
  ArrowUpRight,
  Video,
  Palette,
  Share2,
  Award,
  Calendar,
  Car,
  Users,
} from 'lucide-react';
import { AnimatedCounter } from './AnimatedCounter';
import { LightboxModal, MediaAsset } from './MediaSystem';

import jmaHeroVideo from '../assets/videos/jma/hero.mp4';
import jmaCommercialReel from '../assets/videos/jma/commercial_reel.mp4';
import jmaShortForm from '../assets/videos/jma/short_form_content.mp4';
import jmaShortForm2 from '../assets/videos/jma/short_form_content_2.mp4';
import jmaBrandCampaign from '../assets/images/jma/brand_campaign.png';

// Photography assets glob
const jmaPhotoGlob = import.meta.glob<{ default: string }>(
  '../assets/images/jma/photography/*.{png,jpg,jpeg,webp,svg}',
  { eager: true }
);
const jmaPhotoEntries = Object.entries(jmaPhotoGlob).sort(([pathA], [pathB]) =>
  pathA.localeCompare(pathB, undefined, { numeric: true, sensitivity: 'base' })
);

const jmaPhotographyAssets: MediaAsset[] = jmaPhotoEntries.map(([path, module], idx) => {
  const fileName = path.split('/').pop()?.split('.')[0]?.replace(/_/g, ' ') || `Photo ${idx + 1}`;
  const formattedTitle = fileName.charAt(0).toUpperCase() + fileName.slice(1);
  return {
    number: String(idx + 1).padStart(2, '0'),
    title: `Automotive Photography — ${formattedTitle}`,
    category: 'Vehicle Photography',
    description:
      'A curated collection of premium automotive photography captured during my time at JMA Autos, showcasing attention to detail, composition, lighting and visual storytelling used for marketing, inventory presentation and brand campaigns.',
    type: 'image',
    image: module.default,
  };
});

const jmaVideoAssets: MediaAsset[] = [
  {
    number: '01',
    title: 'Featured Commercial Reel',
    category: 'Commercial Production',
    description:
      'Cinematic automobile showcase reel featuring inventory walkthroughs, performance cuts and brand storytelling designed to build customer confidence.',
    src: jmaCommercialReel,
    type: 'video',
    aspectRatio: 'video',
  },
  {
    number: '02',
    title: 'Short-Form Social Reels I',
    category: 'Content Strategy',
    description:
      'High-energy short-form content optimized for Instagram Reels and TikTok, focusing on vehicle sound, detail shots and buyer highlights.',
    src: jmaShortForm,
    type: 'video',
    aspectRatio: 'video',
  },
  {
    number: '03',
    title: 'Short-Form Social Reels II',
    category: 'Digital Marketing',
    description:
      'Transparent automobile inspection and delivery walkthroughs tailored for remote buyers looking for reliability.',
    src: jmaShortForm2,
    type: 'video',
    aspectRatio: 'video',
  },
];

export const JmaAutosInlineCaseStudy: React.FC = () => {
  const [isExpanded, setIsExpanded] = useState(false);

  // Lightbox Modal state
  const [isLightboxOpen, setIsLightboxOpen] = useState(false);
  const [lightboxItems, setLightboxItems] = useState<MediaAsset[]>([]);
  const [lightboxIndex, setLightboxIndex] = useState(0);
  const [lightboxTitle, setLightboxTitle] = useState('JMA Autos Media');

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
      id="jma-autos"
      className="bg-white rounded-3xl border border-[#E5E5E7] overflow-hidden hover:border-[#D2D2D7] transition-all shadow-sm"
    >
      {/* CARD TOP / PREVIEW HEADER */}
      <div className="p-6 sm:p-10 lg:p-12">
        {/* Category Header */}
        <div className="flex flex-wrap items-center justify-between gap-4 mb-6 pb-4 border-b border-[#F0F0F2]">
          <span className="text-xs font-mono uppercase tracking-widest text-[#86868B]">
            01 // JMA AUTOS
          </span>
          <span className="px-3.5 py-1.5 rounded-full bg-[#FAFAFC] border border-[#E5E5E7] text-xs font-mono font-medium text-[#1D1D1F]">
            Creative Direction • Content Strategy • Digital Marketing
          </span>
        </div>

        {/* Large Preview Video / Hero Asset */}
        <div className="relative w-full aspect-video rounded-2xl overflow-hidden bg-[#0A0A0C] border border-[#E5E5E7] mb-8 group">
          <video
            src={jmaHeroVideo}
            autoPlay
            loop
            muted
            playsInline
            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-[1.02]"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent" />
          <div className="absolute bottom-6 left-6 right-6 flex items-center justify-between text-white text-xs font-mono">
            <span className="flex items-center gap-2">
              <Film className="w-4 h-4 text-white/90 animate-pulse" /> Autoplay Commercial Preview
            </span>
            <button
              onClick={() => openLightbox(jmaVideoAssets, 0, 'JMA Autos Commercial Reel')}
              className="px-3.5 py-1.5 rounded-full bg-white/20 backdrop-blur-md border border-white/30 text-white hover:bg-white hover:text-black transition-all flex items-center gap-1.5 cursor-pointer"
            >
              <Play className="w-3.5 h-3.5 fill-current" /> Watch Full Reel
            </button>
          </div>
        </div>

        {/* Title, Description & Role */}
        <div className="max-w-4xl space-y-4 mb-8">
          <h3 className="text-2xl sm:text-4xl font-medium tracking-tight text-[#1D1D1F]">
            JMA Autos — Driving Trust Through Visual Storytelling
          </h3>
          <p className="text-sm sm:text-base text-[#515154] leading-relaxed font-normal">
            As Head of Media &amp; Creative Department at JMA Autos, I led the brand's visual
            communication, content strategy, video production and digital marketing across multiple
            platforms to increase brand awareness, engagement and customer trust.
          </p>
          <div className="pt-2 flex flex-wrap items-center gap-6 text-xs font-mono text-[#86868B]">
            <div>
              <span className="uppercase tracking-wider text-[#A1A1A6] block mb-1">Role</span>
              <span className="text-[#1D1D1F] font-semibold text-sm">
                Head of Media &amp; Creative Department
              </span>
            </div>
            <div className="hidden sm:block text-[#E5E5E7]">•</div>
            <div>
              <span className="uppercase tracking-wider text-[#A1A1A6] block mb-1">Industry</span>
              <span className="text-[#1D1D1F] font-medium text-sm">Automotive Import</span>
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
              {/* 1. OVERVIEW & RESPONSIBILITIES */}
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
                {/* Overview */}
                <div className="lg:col-span-6 space-y-4">
                  <span className="text-xs font-mono uppercase tracking-widest text-[#86868B] block">
                    01 // Overview
                  </span>
                  <h4 className="text-2xl font-medium text-[#1D1D1F]">
                    Building Customer Confidence Remotely
                  </h4>
                  <p className="text-sm text-[#515154] leading-relaxed">
                    Automobile purchasing involves significant financial investment, making buyer confidence paramount. When remote buyers cannot physically inspect a vehicle, visual media becomes the primary vector of trust. My mission was to transform JMA Autos' digital media into an unvarnished, high-production showcase of quality.
                  </p>
                </div>

                {/* My Responsibilities */}
                <div className="lg:col-span-6 space-y-4">
                  <span className="text-xs font-mono uppercase tracking-widest text-[#86868B] block">
                    02 // Responsibilities &amp; Pillars
                  </span>
                  <div className="space-y-3">
                    {[
                      {
                        title: 'Creative Strategy & Department Leadership',
                        desc: 'Directed media roadmaps, content calendars, and brand identity consistency across digital channels.',
                      },
                      {
                        title: 'Video Production & Commercial Reels',
                        desc: 'Filmed and edited high-resolution automobile walkthroughs, interior showcases, and performance reels.',
                      },
                      {
                        title: 'Social Media Management & Campaign Execution',
                        desc: 'Optimized short-form video distribution across Instagram, TikTok, and YouTube to reach over millions of organic viewers.',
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

              {/* 2. CREATIVE STRATEGY & FUNCTIONAL MODULES */}
              <div className="pt-8 border-t border-[#E5E5E7]">
                <span className="text-xs font-mono uppercase tracking-widest text-[#86868B] block mb-6">
                  03 // Execution Domains
                </span>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                  <div className="p-6 bg-white rounded-2xl border border-[#E5E5E7] space-y-2">
                    <Video className="w-5 h-5 text-[#1D1D1F]" />
                    <h5 className="text-base font-medium text-[#1D1D1F]">Video Production</h5>
                    <p className="text-xs text-[#515154] leading-relaxed">
                      Cinematic 4K walkthroughs, engine audio captures, interior craftsmanship highlights, and drone footage.
                    </p>
                  </div>

                  <div className="p-6 bg-white rounded-2xl border border-[#E5E5E7] space-y-2">
                    <Palette className="w-5 h-5 text-[#1D1D1F]" />
                    <h5 className="text-base font-medium text-[#1D1D1F]">Branding &amp; Graphic Design</h5>
                    <p className="text-xs text-[#515154] leading-relaxed">
                      Brand identity design, digital marketing banners, vehicle spec sheets, and promotional collateral.
                    </p>
                  </div>

                  <div className="p-6 bg-white rounded-2xl border border-[#E5E5E7] space-y-2">
                    <Share2 className="w-5 h-5 text-[#1D1D1F]" />
                    <h5 className="text-base font-medium text-[#1D1D1F]">Social Media &amp; Content</h5>
                    <p className="text-xs text-[#515154] leading-relaxed">
                      End-to-end content creation, community engagement, inventory updates, and targeted promotional campaigns.
                    </p>
                  </div>

                  <div className="p-6 bg-white rounded-2xl border border-[#E5E5E7] space-y-2">
                    <BarChart2 className="w-5 h-5 text-[#1D1D1F]" />
                    <h5 className="text-base font-medium text-[#1D1D1F]">Analytics &amp; Optimization</h5>
                    <p className="text-xs text-[#515154] leading-relaxed">
                      Audience retention tracking, reel engagement metrics, and sales conversion attribution.
                    </p>
                  </div>
                </div>
              </div>

              {/* 3. STATISTICS SECTION WITH ANIMATED COUNTERS */}
              <div className="pt-8 border-t border-[#E5E5E7]">
                <div className="flex items-center justify-between gap-4 mb-6">
                  <div>
                    <span className="text-xs font-mono uppercase tracking-widest text-[#86868B] block mb-1">
                      04 // Department Impact
                    </span>
                    <h4 className="text-2xl font-medium text-[#1D1D1F]">Key Metrics &amp; Achievements</h4>
                  </div>
                </div>

                <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
                  {[
                    {
                      icon: Film,
                      label: 'Videos Produced',
                      val: '250+',
                    },
                    {
                      icon: Palette,
                      label: 'Designs Created',
                      val: '300+',
                    },
                    {
                      icon: Share2,
                      label: 'Social Posts',
                      val: '500+',
                    },
                    {
                      icon: Users,
                      label: 'Organic Impressions',
                      val: 'Millions',
                    },
                    {
                      icon: Car,
                      label: 'Industry Focus',
                      val: 'Automotive',
                    },
                    {
                      icon: Calendar,
                      label: 'Leadership Duration',
                      val: '2+ Years',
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

              {/* 4. VIDEO GALLERY */}
              <div className="pt-8 border-t border-[#E5E5E7]">
                <div className="flex items-center justify-between gap-4 mb-6">
                  <div>
                    <span className="text-xs font-mono uppercase tracking-widest text-[#86868B] block mb-1">
                      05 // Selected Videos
                    </span>
                    <h4 className="text-2xl font-medium text-[#1D1D1F]">Commercial Video Reel &amp; Walkthroughs</h4>
                  </div>
                  <span className="text-xs font-mono text-[#86868B] hidden sm:inline">
                    Click any video to play in Lightbox
                  </span>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  {jmaVideoAssets.map((asset, idx) => (
                    <button
                      key={asset.number}
                      onClick={() => openLightbox(jmaVideoAssets, idx, 'JMA Autos Video Gallery')}
                      className="text-left bg-white rounded-2xl border border-[#E5E5E7] p-5 hover:border-[#1D1D1F] transition-all group cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1D1D1F] flex flex-col justify-between"
                    >
                      <div>
                        <div className="relative w-full aspect-video rounded-xl overflow-hidden bg-[#0A0A0C] mb-4">
                          <video
                            src={asset.src}
                            preload="metadata"
                            muted
                            playsInline
                            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                          />
                          <div className="absolute inset-0 bg-black/30 group-hover:bg-black/40 transition-colors flex items-center justify-center">
                            <div className="w-10 h-10 rounded-full bg-white text-[#1D1D1F] flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform">
                              <Play className="w-4 h-4 fill-current ml-0.5" />
                            </div>
                          </div>
                        </div>

                        <span className="text-[11px] font-mono text-[#86868B] uppercase tracking-wider block mb-1">
                          {asset.category}
                        </span>
                        <h5 className="text-base font-medium text-[#1D1D1F] mb-2 flex items-center justify-between">
                          <span>{asset.title}</span>
                          <ArrowUpRight className="w-4 h-4 text-[#86868B] group-hover:text-[#1D1D1F] transition-colors" />
                        </h5>
                        <p className="text-xs text-[#515154] leading-relaxed line-clamp-2">
                          {asset.description}
                        </p>
                      </div>
                    </button>
                  ))}
                </div>
              </div>

              {/* 5. IMAGE GALLERY (AUTOMOTIVE PHOTOGRAPHY) */}
              <div className="pt-8 border-t border-[#E5E5E7]">
                <div className="flex items-center justify-between gap-4 mb-6">
                  <div>
                    <span className="text-xs font-mono uppercase tracking-widest text-[#86868B] block mb-1">
                      06 // Automotive Photography
                    </span>
                    <h4 className="text-2xl font-medium text-[#1D1D1F]">Vehicle &amp; Inventory Photography</h4>
                  </div>
                  <span className="text-xs font-mono text-[#86868B]">
                    {jmaPhotographyAssets.length} Photos
                  </span>
                </div>

                <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
                  {jmaPhotographyAssets.map((photo, idx) => (
                    <button
                      key={photo.number}
                      onClick={() => openLightbox(jmaPhotographyAssets, idx, 'JMA Automotive Photography')}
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

              {/* 6. BRAND CAMPAIGN & RESULTS */}
              <div className="pt-8 border-t border-[#E5E5E7] grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
                <div className="md:col-span-5 relative aspect-[4/3] rounded-2xl overflow-hidden bg-[#E5E5E7] border border-[#E5E5E7]">
                  <img
                    src={jmaBrandCampaign}
                    alt="JMA Brand Campaign"
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="md:col-span-7 space-y-4">
                  <span className="text-xs font-mono uppercase tracking-widest text-[#86868B] block">
                    07 // Results &amp; Reflection
                  </span>
                  <h4 className="text-2xl font-medium text-[#1D1D1F]">
                    Long-Term Authority &amp; Commercial Growth
                  </h4>
                  <p className="text-sm text-[#515154] leading-relaxed">
                    By implementing structured video production workflows and high visual standards across inventory walkthroughs, JMA Autos built immediate brand authority, expanded its social reach into millions of organic impressions, and established buyer confidence among remote clients.
                  </p>
                  <div className="pt-2 flex flex-wrap gap-2">
                    <span className="px-3 py-1 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200 text-xs font-mono">
                      ✓ Increased Customer Trust
                    </span>
                    <span className="px-3 py-1 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200 text-xs font-mono">
                      ✓ Millions Organic Reach
                    </span>
                  </div>
                </div>
              </div>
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

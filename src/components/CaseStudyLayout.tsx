import React, { useRef, useState, useEffect } from 'react';
import { ArrowUpRight, Film, Play, ImageIcon, CheckCircle2, Camera } from 'lucide-react';
import { motion, useScroll, useTransform } from 'motion/react';
import { Link } from 'react-router-dom';
import {
  MediaAsset,
  HeroVideoMedia,
  FeaturedReelMedia,
  GalleryMediaCard,
  LightboxModal,
} from './MediaSystem';
import { ImpactResultsSection, MetricItem } from './ImpactResultsSection';

export interface CaseStudyData {
  id: string;
  numberTag?: string;
  tag: string;
  title: string;
  subtitle: string;
  categoryTagline: string;
  achievementBadge?: string;
  shortDescription?: string;
  status: {
    label: string;
    variant: 'completed' | 'in-progress' | 'ongoing';
  };
  metadata: {
    role: string;
    services: string;
    tools: string;
    industryOrType: string;
  };
  heroVideoSrc?: string;
  heroImageSrc?: string;
  heroVideoPoster?: string;
  mainReelMedia?: {
    src?: string;
    poster?: string;
    type?: 'video' | 'image';
    title?: string;
  };
  primaryAction?: {
    label: string;
    targetId: string;
  };
  secondaryAction?: {
    label: string;
    targetId: string;
  };
  hookText: string;
  overviewDescription?: string;
  challengeText?: string;
  goalText?: string;
  whatIBuilt?: string[];
  whatIDo?: string[];
  whyIBuiltIt?: string;
  whatILearned?: string[];
  creativePhilosophy?: string;
  aiPerspective?: string;
  coreValues?: string[];
  longTermVision?: string;
  challengeTitle?: string;
  roleDetails?: {
    title: string;
    description: string;
  }[];
  gallery: {
    title: string;
    subtitle: string;
    mainAssetLabel: string;
    assets: MediaAsset[];
  };
  photographyGallery?: {
    title: string;
    subtitle: string;
    category: string;
    description: string;
    assets: MediaAsset[];
  };
  subGalleries?: {
    title: string;
    subtitle: string;
    category: string;
    description: string;
    assets: MediaAsset[];
  }[];
  galleryCta?: {
    heading: string;
    bodyParagraphs: string[];
    buttonText: string;
    buttonPath: string;
  };
  creativeProcessSteps?: {
    number: string;
    title: string;
    description: string;
  }[];
  biggestChallenge?: string;
  reflection?: string;
  impactResults?: MetricItem[];
  showImpactResults?: boolean;
  sections?: {
    number: string;
    title: string;
  }[];
  nextProject: {
    number: string;
    title: string;
    category: string;
    path: string;
  };
}

const narrativeSectionList = [
  { id: 'hero', number: '01', title: 'Hero' },
  { id: 'project-overview', number: '02', title: 'Project Overview' },
  { id: 'my-role', number: '03', title: 'My Role' },
  { id: 'gallery-section', number: '04', title: 'Selected Work Gallery' },
  { id: 'creative-process', number: '05', title: 'Creative Process' },
  { id: 'biggest-challenge', number: '06', title: 'Biggest Challenge' },
  { id: 'reflection', number: '07', title: 'Reflection' },
  { id: 'next-project', number: '08', title: 'Next Project' },
];

export const CaseStudyLayout: React.FC<{ data: CaseStudyData }> = ({ data }) => {
  const heroRef = useRef<HTMLDivElement>(null);
  const [activeSectionId, setActiveSectionId] = useState<string>('hero');

  // Lightbox Modal state
  const [isLightboxOpen, setIsLightboxOpen] = useState<boolean>(false);
  const [lightboxIndex, setLightboxIndex] = useState<number>(0);

  // Automotive Photography Lightbox state
  const [isPhotoLightboxOpen, setIsPhotoLightboxOpen] = useState<boolean>(false);
  const [photoLightboxIndex, setPhotoLightboxIndex] = useState<number>(0);

  // SubGalleries Lightbox state
  const [activeSubGalleryIndex, setActiveSubGalleryIndex] = useState<number | null>(null);
  const [subGalleryItemIndex, setSubGalleryItemIndex] = useState<number>(0);

  // Scroll-driven hero fade out
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });

  const heroOpacity = useTransform(scrollYProgress, [0, 0.7], [1, 0]);
  const heroY = useTransform(scrollYProgress, [0, 0.7], [0, -30]);
  const heroScale = useTransform(scrollYProgress, [0, 0.7], [1, 0.98]);

  // Section observer for reading progress indicator
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSectionId(entry.target.id);
          }
        });
      },
      { rootMargin: '-20% 0px -55% 0px' }
    );

    narrativeSectionList.forEach((sec) => {
      const el = document.getElementById(sec.id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  const scrollToTarget = (targetId: string) => {
    const elem = document.getElementById(targetId);
    if (elem) {
      elem.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const getStatusBadge = () => {
    switch (data.status.variant) {
      case 'completed':
        return 'bg-emerald-500/10 border-emerald-500/20 text-emerald-400';
      case 'in-progress':
        return 'bg-blue-500/10 border-blue-500/20 text-blue-400';
      case 'ongoing':
        return 'bg-amber-500/10 border-amber-500/20 text-amber-400';
      default:
        return 'bg-white/10 border-white/20 text-white';
    }
  };

  const activeSectionIndex = narrativeSectionList.findIndex((s) => s.id === activeSectionId);
  const activeSectionObj = narrativeSectionList[activeSectionIndex >= 0 ? activeSectionIndex : 0];

  // Construct unified lightbox assets: Main Reel (00) + Gallery Assets (01..N)
  const mainReelItem: MediaAsset = {
    number: '00',
    title: data.mainReelMedia?.title || data.title,
    category: data.gallery.mainAssetLabel,
    src: data.mainReelMedia?.src,
    poster: data.mainReelMedia?.poster,
    type: data.mainReelMedia?.type || 'video',
    aspectRatio: 'video',
  };

  const allLightboxItems: MediaAsset[] = [mainReelItem, ...(data.gallery.assets || [])];

  const handleOpenFeaturedReel = () => {
    setLightboxIndex(0);
    setIsLightboxOpen(true);
  };

  const handleOpenGalleryCard = (cardIdx: number) => {
    const asset = data.gallery.assets[cardIdx];
    if (asset) {
      if (asset.onClickType === 'photography' || (data.photographyGallery && asset.title.toLowerCase().includes('chow plug'))) {
        if (data.photographyGallery && data.photographyGallery.assets.length > 0) {
          setPhotoLightboxIndex(0);
          setIsPhotoLightboxOpen(true);
          return;
        }
      }
      if (asset.onClickType === 'subGallery' || (data.subGalleries && asset.title.toLowerCase().includes('apparel'))) {
        if (data.subGalleries && data.subGalleries.length > 0) {
          setActiveSubGalleryIndex(0);
          setSubGalleryItemIndex(0);
          return;
        }
      }
    }
    setLightboxIndex(cardIdx + 1); // offset by 1 because 0 is main reel
    setIsLightboxOpen(true);
  };

  return (
    <div className="w-full bg-white text-[#1D1D1F] relative">
      {/* Subtle Floating Reading Progress Indicator */}
      <div className="fixed bottom-6 right-6 z-40 hidden md:flex items-center gap-3 px-4 py-2 rounded-full bg-white/90 border border-[#E5E5E7] backdrop-blur-md shadow-sm font-mono text-xs text-[#515154] transition-all">
        <span className="w-2 h-2 rounded-full bg-[#1D1D1F] animate-pulse" />
        <span className="text-[#1D1D1F] font-semibold">{activeSectionObj.number} / 08</span>
        <span className="text-[#86868B]">//</span>
        <span className="text-[#1D1D1F] font-medium">{activeSectionObj.title}</span>
      </div>

      {/* 1. HERO SECTION */}
      <section
        id="hero"
        ref={heroRef}
        className="w-full bg-[#0A0A0C] text-white relative pt-12 pb-14 md:pt-16 md:pb-20 px-6 sm:px-12 md:px-16 lg:px-24 border-b border-white/10 scroll-mt-20 selection:bg-white selection:text-black overflow-hidden"
      >
        <motion.div
          style={{ opacity: heroOpacity, y: heroY, scale: heroScale }}
          className="relative z-20 w-full max-w-6xl mx-auto space-y-6"
        >
          {/* Top Bar: Editorial Heading & Status */}
          <div className="flex flex-wrap items-center justify-between gap-3 pb-3 border-b border-white/10">
            <div className="flex flex-wrap items-center gap-2 font-mono text-xs text-white/80">
              <span className="px-3 py-1 rounded-full bg-white/10 border border-white/15 text-white font-medium">
                {data.numberTag || `01 // ${data.title}`}
              </span>
              <span className="hidden sm:inline text-white/30">•</span>
              <span className="hidden sm:inline text-white/60">{data.tag}</span>
            </div>

            {/* Achievement Badge */}
            {data.achievementBadge && (
              <span className="px-3.5 py-1 rounded-full bg-white text-[#0A0A0C] text-xs font-mono font-medium shadow-2xs">
                {data.achievementBadge}
              </span>
            )}
          </div>

          {/* Large Hero Media (Video, Image, Gallery Preview) */}
          <div className="w-full aspect-[21/9] sm:aspect-[2.2/1] rounded-2xl overflow-hidden bg-[#121215] border border-white/15 relative group shadow-2xl">
            {data.heroVideoSrc || data.mainReelMedia?.type === 'video' ? (
              <video
                src={data.heroVideoSrc || data.mainReelMedia?.src}
                autoPlay
                loop
                muted
                playsInline
                poster={data.heroVideoPoster || data.mainReelMedia?.poster}
                className="w-full h-full object-cover"
              />
            ) : (
              <img
                src={data.heroImageSrc || data.mainReelMedia?.src}
                alt={data.title}
                className="w-full h-full object-cover object-top"
              />
            )}
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent pointer-events-none" />
            <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between text-white/90 text-xs font-mono">
              <span className="bg-black/60 backdrop-blur-md px-3 py-1 rounded-full border border-white/20 flex items-center gap-2">
                {data.heroVideoSrc || data.mainReelMedia?.type === 'video' ? (
                  <>
                    <Film className="w-3.5 h-3.5 text-white/90 animate-pulse" />
                    <span>Featured Video Preview</span>
                  </>
                ) : (
                  <>
                    <ImageIcon className="w-3.5 h-3.5 text-white/90" />
                    <span>Interactive Prototype / Interface Preview</span>
                  </>
                )}
              </span>

              <button
                onClick={handleOpenFeaturedReel}
                className="bg-white/10 hover:bg-white/20 backdrop-blur-md px-3.5 py-1 rounded-full border border-white/20 text-white transition-colors flex items-center gap-1.5 cursor-pointer"
              >
                <span>Expand Media</span>
                <ArrowUpRight className="w-3 h-3" />
              </button>
            </div>
          </div>

          {/* Project Title */}
          <div className="space-y-2 pt-2">
            <h1 className="text-3xl sm:text-5xl md:text-6xl font-medium tracking-tight text-white leading-tight">
              {data.title}
            </h1>

            {/* Short Description (maximum 2-3 lines) */}
            <p className="text-base sm:text-lg text-white/80 leading-relaxed max-w-3xl font-normal">
              {data.shortDescription || data.subtitle}
            </p>
          </div>

          {/* Compact Metadata: Role, Industry, Timeline, Tools */}
          <div className="pt-4 border-t border-white/10 grid grid-cols-2 sm:grid-cols-4 gap-4 text-xs font-mono">
            <div>
              <span className="text-white/40 block uppercase tracking-wider text-[10px] mb-1">Role</span>
              <span className="text-white font-medium text-sm leading-snug">{data.metadata.role}</span>
            </div>
            <div>
              <span className="text-white/40 block uppercase tracking-wider text-[10px] mb-1">Industry</span>
              <span className="text-white font-medium text-sm leading-snug">{data.metadata.industryOrType}</span>
            </div>
            <div>
              <span className="text-white/40 block uppercase tracking-wider text-[10px] mb-1">Services</span>
              <span className="text-white font-medium text-sm leading-snug">{data.metadata.services}</span>
            </div>
            <div>
              <span className="text-white/40 block uppercase tracking-wider text-[10px] mb-1">Tools</span>
              <span className="text-white font-medium text-sm leading-snug">{data.metadata.tools}</span>
            </div>
          </div>

          {/* View Full Case Study / Quick Action Buttons */}
          <div className="pt-2 flex flex-wrap items-center gap-3">
            <button
              onClick={() => scrollToTarget('project-overview')}
              className="inline-flex items-center gap-2 px-6 py-3 bg-white text-[#0A0A0C] text-xs font-mono uppercase tracking-wider font-semibold rounded-full hover:bg-white/90 active:scale-[0.98] transition-all cursor-pointer shadow-sm"
            >
              <span>View Full Case Study</span>
              <ArrowUpRight className="w-3.5 h-3.5 text-[#0A0A0C]" />
            </button>

            <button
              onClick={() => scrollToTarget(data.primaryAction?.targetId || 'gallery-section')}
              className="inline-flex items-center gap-2 px-6 py-3 bg-white/10 border border-white/20 text-white text-xs font-mono uppercase tracking-wider font-medium rounded-full hover:bg-white/20 active:scale-[0.98] transition-all cursor-pointer"
            >
              <Play className="w-3.5 h-3.5 fill-current" />
              <span>{data.primaryAction?.label || 'Explore Gallery'}</span>
            </button>
          </div>
        </motion.div>
      </section>

      {/* 2. PROJECT OVERVIEW */}
      <section
        id="project-overview"
        className="w-full py-24 md:py-32 px-6 sm:px-12 md:px-16 lg:px-24 border-b border-[#E5E5E7] bg-[#FAFAFC] scroll-mt-16"
      >
        <div className="max-w-5xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <span className="text-xs font-mono uppercase tracking-[0.2em] text-[#86868B] block mb-6">
              02 // Project Overview
            </span>
            <blockquote className="text-2xl sm:text-3xl md:text-4xl lg:text-[38px] font-medium tracking-tight text-[#1D1D1F] leading-[1.3] font-sans mb-8">
              {data.hookText}
            </blockquote>
            {data.overviewDescription && (
              <p className="text-base sm:text-lg text-[#515154] leading-relaxed max-w-3xl font-normal pt-4 border-t border-[#E5E5E7]/70 mb-10">
                {data.overviewDescription}
              </p>
            )}

            {(data.challengeText || data.goalText) && (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8 pt-6">
                {data.challengeText && (
                  <div className="p-8 rounded-2xl bg-white border border-[#E5E5E7]">
                    <span className="text-xs font-mono text-[#86868B] uppercase tracking-wider block mb-3">
                      Challenge
                    </span>
                    <p className="text-sm sm:text-base text-[#515154] leading-relaxed">
                      {data.challengeText}
                    </p>
                  </div>
                )}
                {data.goalText && (
                  <div className="p-8 rounded-2xl bg-white border border-[#E5E5E7]">
                    <span className="text-xs font-mono text-[#86868B] uppercase tracking-wider block mb-3">
                      Goal
                    </span>
                    <p className="text-sm sm:text-base text-[#515154] leading-relaxed">
                      {data.goalText}
                    </p>
                  </div>
                )}
              </div>
            )}
          </motion.div>
        </div>
      </section>

      {/* 3. MY ROLE & RESPONSIBILITIES */}
      <section
        id="my-role"
        className="w-full py-24 md:py-32 px-6 sm:px-12 md:px-16 lg:px-24 border-b border-[#E5E5E7] scroll-mt-16"
      >
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="mb-12"
          >
            <span className="text-xs font-mono uppercase tracking-[0.2em] text-[#86868B] block mb-3">
              03 // My Role & Responsibilities
            </span>
            <h2 className="text-3xl sm:text-4xl font-medium tracking-tight text-[#1D1D1F]">
              {data.metadata.role}
            </h2>
          </motion.div>

          {data.roleDetails ? (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
              {data.roleDetails.map((item, idx) => (
                <motion.div
                  key={item.title}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: idx * 0.1 }}
                  className="bg-[#FAFAFC] rounded-2xl border border-[#E5E5E7] p-8 flex flex-col justify-between hover:border-[#D2D2D7] transition-all"
                >
                  <div>
                    <span className="text-xs font-mono text-[#86868B] uppercase tracking-wider block mb-4">
                      Responsibility // 0{idx + 1}
                    </span>
                    <h3 className="text-xl font-medium text-[#1D1D1F] mb-3">
                      {item.title}
                    </h3>
                    <p className="text-sm text-[#515154] leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                  <div className="pt-6 mt-6 border-t border-[#E5E5E7] flex items-center gap-2 text-xs font-mono text-[#86868B]">
                    <CheckCircle2 className="w-3.5 h-3.5 text-[#1D1D1F]" /> Active Execution
                  </div>
                </motion.div>
              ))}
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
              <div className="p-8 rounded-2xl bg-[#FAFAFC] border border-[#E5E5E7]">
                <span className="text-xs font-mono text-[#86868B] uppercase tracking-wider block mb-2">Services</span>
                <p className="text-base font-medium text-[#1D1D1F]">{data.metadata.services}</p>
              </div>
              <div className="p-8 rounded-2xl bg-[#FAFAFC] border border-[#E5E5E7]">
                <span className="text-xs font-mono text-[#86868B] uppercase tracking-wider block mb-2">Tools</span>
                <p className="text-base font-medium text-[#1D1D1F]">{data.metadata.tools}</p>
              </div>
            </div>
          )}

          {(data.whatIBuilt || data.whatIDo || data.whyIBuiltIt) && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 pt-6 border-t border-[#E5E5E7]">
              {(data.whatIBuilt || data.whatIDo) && (
                <div className="p-8 rounded-2xl bg-[#FAFAFC] border border-[#E5E5E7]">
                  <span className="text-xs font-mono text-[#86868B] uppercase tracking-wider block mb-4">
                    {data.whatIDo ? 'What I Do' : 'What I Built'}
                  </span>
                  <ul className="space-y-3">
                    {(data.whatIDo || data.whatIBuilt)?.map((item, idx) => (
                      <li key={idx} className="flex items-start gap-3 text-sm text-[#515154] leading-relaxed">
                        <CheckCircle2 className="w-4 h-4 text-[#1D1D1F] shrink-0 mt-0.5" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
              {data.whyIBuiltIt && (
                <div className="p-8 rounded-2xl bg-[#FAFAFC] border border-[#E5E5E7] flex flex-col justify-between">
                  <div>
                    <span className="text-xs font-mono text-[#86868B] uppercase tracking-wider block mb-4">
                      Why I Built It
                    </span>
                    <p className="text-sm sm:text-base text-[#515154] leading-relaxed">
                      {data.whyIBuiltIt}
                    </p>
                  </div>
                </div>
              )}
            </div>
          )}
        </div>
      </section>

      {/* 4. SELECTED WORK GALLERY */}
      <section
        id="gallery-section"
        className="w-full py-24 md:py-32 px-6 sm:px-12 md:px-16 lg:px-24 border-b border-[#E5E5E7] scroll-mt-16"
      >
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-12 pb-6 border-b border-[#E5E5E7]">
            <div>
              <span className="text-xs font-mono uppercase tracking-[0.2em] text-[#86868B] block mb-2 flex items-center gap-2">
                <Film className="w-4 h-4 text-[#1D1D1F]" /> 04 // Selected Work Gallery
              </span>
              <h2 className="text-2xl sm:text-3xl font-medium tracking-tight text-[#1D1D1F]">
                {data.gallery.title}
              </h2>
            </div>
            <span className="text-xs font-mono text-[#86868B]">
              {data.gallery.subtitle}
            </span>
          </div>

          {/* Featured Commercial Reel Frame */}
          <FeaturedReelMedia
            src={data.mainReelMedia?.src}
            poster={data.mainReelMedia?.poster}
            type={data.mainReelMedia?.type}
            title={data.title}
            mainAssetLabel={data.gallery.mainAssetLabel}
            onOpenLightbox={handleOpenFeaturedReel}
          />

          {/* Visual Assets Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {data.gallery.assets.map((asset, idx) => (
              <GalleryMediaCard
                key={asset.number}
                asset={asset}
                index={idx}
                onOpenLightbox={handleOpenGalleryCard}
              />
            ))}
          </div>

          {/* Automotive Photography Section */}
          {data.photographyGallery && (
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="mt-16 pt-12 border-t border-[#E5E5E7]"
            >
              <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
                <div>
                  <span className="text-xs font-mono uppercase tracking-[0.2em] text-[#86868B] block mb-2 flex items-center gap-2">
                    <Camera className="w-4 h-4 text-[#1D1D1F]" /> Vehicle Photography
                  </span>
                  <h3 className="text-2xl sm:text-3xl font-medium tracking-tight text-[#1D1D1F]">
                    {data.photographyGallery.title}
                  </h3>
                </div>
                <p className="text-xs text-[#86868B] max-w-md leading-relaxed">
                  {data.photographyGallery.subtitle}
                </p>
              </div>

              <div className="max-w-2xl">
                <button
                  onClick={() => {
                    if (data.photographyGallery && data.photographyGallery.assets.length > 0) {
                      setPhotoLightboxIndex(0);
                      setIsPhotoLightboxOpen(true);
                    }
                  }}
                  className={`w-full text-left rounded-2xl bg-[#FAFAFC] border border-[#E5E5E7] p-5 sm:p-6 hover:border-[#1D1D1F] hover:shadow-md transition-all duration-300 group ${data.photographyGallery && data.photographyGallery.assets.length > 0 ? 'cursor-pointer' : 'cursor-default'} focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1D1D1F] flex flex-col justify-between`}
                >
                  <div>
                    <div className="flex items-center justify-between text-xs font-mono text-[#86868B] mb-2">
                      <span>01 // {data.photographyGallery.category}</span>
                      <span className="px-2.5 py-0.5 rounded-full bg-[#1D1D1F] text-white text-[10px] font-mono">
                        {data.photographyGallery.assets.length > 0 ? `${data.photographyGallery.assets.length} Photos` : 'Gallery'}
                      </span>
                    </div>

                    <h4 className="text-xl font-medium text-[#1D1D1F] group-hover:text-black mb-3 flex items-center justify-between">
                      <span>{data.photographyGallery.title}</span>
                      <ArrowUpRight className="w-4 h-4 text-[#86868B] group-hover:text-[#1D1D1F] transition-colors" />
                    </h4>

                    {/* Cover image preview or ready placeholder */}
                    {data.photographyGallery.assets.length > 0 && data.photographyGallery.assets[0].image ? (
                      <div className="relative w-full aspect-video rounded-xl overflow-hidden bg-[#E5E5E7] mb-3.5 border border-[#E5E5E7]/80 shadow-sm">
                        <img
                          src={data.photographyGallery.assets[0].image}
                          alt="Automotive Photography Cover"
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent opacity-80" />
                        <div className="absolute bottom-3 right-3 bg-black/75 backdrop-blur-md text-white text-[10px] font-mono px-2.5 py-1 rounded-full flex items-center gap-1.5 shadow-sm">
                          <Camera className="w-3.5 h-3.5" />
                          <span>{data.photographyGallery.assets.length} Photos</span>
                        </div>
                      </div>
                    ) : (
                      <div className="relative w-full aspect-video rounded-xl overflow-hidden bg-[#F0F0F2] border border-dashed border-[#D2D2D7] mb-3.5 flex items-center justify-center">
                        <div className="text-center p-4">
                          <Camera className="w-6 h-6 text-[#86868B] mx-auto mb-2" />
                          <span className="text-xs font-mono text-[#86868B]">Ready for Photography Uploads</span>
                        </div>
                      </div>
                    )}

                    <p className="text-xs text-[#515154] leading-relaxed">
                      {data.photographyGallery.description}
                    </p>
                  </div>
                </button>
              </div>
            </motion.div>
          )}

          {/* SubGalleries Section (e.g. Streetwear / Apparel Design) */}
          {data.subGalleries && data.subGalleries.length > 0 && (
            <div className="space-y-12 mt-16 pt-12 border-t border-[#E5E5E7]">
              {data.subGalleries.map((subGal, subIdx) => (
                <motion.div
                  key={subGal.title}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5 }}
                >
                  <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
                    <div>
                      <span className="text-xs font-mono uppercase tracking-[0.2em] text-[#86868B] block mb-2 flex items-center gap-2">
                        <ImageIcon className="w-4 h-4 text-[#1D1D1F]" /> {subGal.category}
                      </span>
                      <h3 className="text-2xl sm:text-3xl font-medium tracking-tight text-[#1D1D1F]">
                        {subGal.title}
                      </h3>
                    </div>
                    <p className="text-xs text-[#86868B] max-w-md leading-relaxed">
                      {subGal.subtitle}
                    </p>
                  </div>

                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                    {subGal.assets.map((asset, assetIdx) => (
                      <button
                        key={asset.number}
                        onClick={() => {
                          setActiveSubGalleryIndex(subIdx);
                          setSubGalleryItemIndex(assetIdx);
                        }}
                        className="group text-left rounded-xl overflow-hidden bg-[#FAFAFC] border border-[#E5E5E7] hover:border-[#1D1D1F] transition-all cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1D1D1F]"
                      >
                        <div className="aspect-square relative overflow-hidden bg-[#E5E5E7]">
                          <img
                            src={asset.image || asset.src}
                            alt={asset.title}
                            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                          />
                          <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                            <span className="text-white text-xs font-mono px-2.5 py-1 rounded-full bg-black/60 backdrop-blur-md">View</span>
                          </div>
                        </div>
                        <div className="p-3">
                          <p className="text-xs font-medium text-[#1D1D1F] truncate">{asset.title}</p>
                          <p className="text-[10px] font-mono text-[#86868B] truncate">{asset.category}</p>
                        </div>
                      </button>
                    ))}
                  </div>
                </motion.div>
              ))}
            </div>
          )}
          {data.galleryCta && (
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="mt-16 pt-12 border-t border-[#E5E5E7] max-w-3xl"
            >
              <span className="text-xs font-mono uppercase tracking-[0.2em] text-[#86868B] block mb-3">
                More Work
              </span>
              <h3 className="text-2xl sm:text-3xl font-medium tracking-tight text-[#1D1D1F] mb-4">
                {data.galleryCta.heading}
              </h3>
              <div className="space-y-3 text-base sm:text-lg text-[#515154] leading-relaxed mb-8 font-normal">
                {data.galleryCta.bodyParagraphs.map((para, i) => (
                  <p key={i}>{para}</p>
                ))}
              </div>
              <Link
                to={data.galleryCta.buttonPath}
                className="inline-flex items-center gap-2.5 px-6 py-3.5 bg-[#1D1D1F] text-white text-xs font-mono uppercase tracking-wider font-semibold rounded-full hover:bg-black active:scale-[0.98] transition-all cursor-pointer shadow-sm group"
              >
                <span>{data.galleryCta.buttonText}</span>
                <ArrowUpRight className="w-4 h-4 text-white/80 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
              </Link>
            </motion.div>
          )}
        </div>
      </section>

      {/* 5. CREATIVE PROCESS */}
      <section
        id="creative-process"
        className="w-full py-24 md:py-32 px-6 sm:px-12 md:px-16 lg:px-24 border-b border-[#E5E5E7] bg-[#FAFAFC] scroll-mt-16"
      >
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="mb-12"
          >
            <span className="text-xs font-mono uppercase tracking-[0.2em] text-[#86868B] block mb-3">
              05 // Creative Process
            </span>
            <h2 className="text-3xl sm:text-4xl font-medium tracking-tight text-[#1D1D1F]">
              Methodology & Execution
            </h2>
          </motion.div>

          {data.creativeProcessSteps ? (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {data.creativeProcessSteps.map((step, idx) => (
                <motion.div
                  key={step.number}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: idx * 0.1 }}
                  className="bg-white rounded-2xl border border-[#E5E5E7] p-8 flex flex-col justify-between"
                >
                  <div>
                    <span className="text-xs font-mono text-[#86868B] uppercase tracking-wider block mb-4">
                      Phase {step.number}
                    </span>
                    <h3 className="text-xl font-medium text-[#1D1D1F] mb-3">
                      {step.title}
                    </h3>
                    <p className="text-sm text-[#515154] leading-relaxed">
                      {step.description}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {data.creativePhilosophy && (
                <div className="p-8 rounded-2xl bg-white border border-[#E5E5E7]">
                  <span className="text-xs font-mono text-[#86868B] uppercase tracking-wider block mb-3">
                    My Creative Philosophy
                  </span>
                  <p className="text-sm sm:text-base text-[#515154] leading-relaxed">
                    {data.creativePhilosophy}
                  </p>
                </div>
              )}
              {data.aiPerspective && (
                <div className="p-8 rounded-2xl bg-white border border-[#E5E5E7]">
                  <span className="text-xs font-mono text-[#86868B] uppercase tracking-wider block mb-3">
                    My Perspective on AI
                  </span>
                  <p className="text-sm sm:text-base text-[#515154] leading-relaxed">
                    {data.aiPerspective}
                  </p>
                </div>
              )}
              {data.coreValues && (
                <div className="p-8 rounded-2xl bg-white border border-[#E5E5E7]">
                  <span className="text-xs font-mono text-[#86868B] uppercase tracking-wider block mb-4">
                    Core Values
                  </span>
                  <div className="flex flex-wrap gap-2">
                    {data.coreValues.map((val, idx) => (
                      <span
                        key={idx}
                        className="px-3.5 py-2 rounded-full bg-[#FAFAFC] border border-[#E5E5E7] text-xs font-mono text-[#1D1D1F] font-medium"
                      >
                        {val}
                      </span>
                    ))}
                  </div>
                </div>
              )}
              {data.longTermVision && (
                <div className="p-8 rounded-2xl bg-white border border-[#E5E5E7]">
                  <span className="text-xs font-mono text-[#86868B] uppercase tracking-wider block mb-3">
                    Long-Term Vision
                  </span>
                  <p className="text-sm sm:text-base text-[#515154] leading-relaxed">
                    {data.longTermVision}
                  </p>
                </div>
              )}
            </div>
          )}
        </div>
      </section>

      {/* 6. BIGGEST CHALLENGE */}
      <section
        id="biggest-challenge"
        className="w-full py-24 md:py-32 px-6 sm:px-12 md:px-16 lg:px-24 border-b border-[#E5E5E7] scroll-mt-16"
      >
        <div className="max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <span className="text-xs font-mono uppercase tracking-[0.2em] text-[#86868B] block mb-4">
              06 // Biggest Challenge
            </span>
            <h2 className="text-2xl sm:text-3xl font-medium tracking-tight text-[#1D1D1F] mb-6">
              {data.challengeTitle || 'Overcoming Ambiguity in Execution'}
            </h2>
            <div className="p-8 rounded-2xl bg-[#FAFAFC] border border-[#E5E5E7]">
              <p className="text-base sm:text-lg text-[#515154] leading-relaxed font-normal">
                {data.biggestChallenge || 'Structuring commercial output to communicate authentic brand value without relying on aggressive marketing tactics.'}
              </p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* IMPACT & RESULTS (IF AVAILABLE OR JMA AUTOS) */}
      {(data.showImpactResults || data.impactResults || data.id === 'jma-autos') && (
        <ImpactResultsSection metrics={data.impactResults} />
      )}

      {/* 7. REFLECTION */}
      <section
        id="reflection"
        className="w-full py-24 md:py-32 px-6 sm:px-12 md:px-16 lg:px-24 border-b border-[#E5E5E7] bg-[#FAFAFC] scroll-mt-16"
      >
        <div className="max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <span className="text-xs font-mono uppercase tracking-[0.2em] text-[#86868B] block mb-4">
              07 // Reflection & Key Takeaways
            </span>
            <h2 className="text-2xl sm:text-3xl font-medium tracking-tight text-[#1D1D1F] mb-6">
              Impact & Insights
            </h2>
            <div className="p-8 rounded-2xl bg-white border border-[#E5E5E7] mb-8">
              <p className="text-base sm:text-lg text-[#515154] leading-relaxed font-normal">
                {data.reflection || 'Consistent brand direction and cinematic storytelling establish direct credibility, creating long-term brand authority.'}
              </p>
            </div>

            {data.whatILearned && (
              <div className="p-8 rounded-2xl bg-white border border-[#E5E5E7]">
                <span className="text-xs font-mono text-[#86868B] uppercase tracking-wider block mb-4">
                  What I Learned
                </span>
                <div className="flex flex-wrap gap-3">
                  {data.whatILearned.map((skill, idx) => (
                    <span
                      key={idx}
                      className="px-4 py-2 rounded-full bg-[#FAFAFC] border border-[#E5E5E7] text-xs font-mono text-[#1D1D1F] font-medium flex items-center gap-2"
                    >
                      <CheckCircle2 className="w-3.5 h-3.5 text-[#1D1D1F]" />
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            )}
          </motion.div>
        </div>
      </section>

      {/* 8. NEXT PROJECT */}
      <section
        id="next-project"
        className="w-full py-24 md:py-32 px-6 sm:px-12 md:px-16 lg:px-24 bg-white scroll-mt-16"
      >
        <div className="max-w-7xl mx-auto">
          <span className="text-xs font-mono uppercase tracking-[0.2em] text-[#86868B] block mb-6">
            08 // Next Project
          </span>

          <Link
            to={data.nextProject.path}
            className="group flex flex-col md:flex-row md:items-center justify-between p-8 sm:p-12 rounded-2xl bg-[#FAFAFC] border border-[#E5E5E7] hover:border-[#D2D2D7] hover:shadow-md transition-all duration-300 cursor-pointer gap-6 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1D1D1F]"
          >
            <div>
              <span className="text-xs font-mono text-[#86868B] uppercase tracking-wider block mb-2">
                Project {data.nextProject.number}
              </span>
              <h3 className="text-3xl sm:text-4xl font-medium tracking-tight text-[#1D1D1F] group-hover:text-black transition-colors mb-2">
                {data.nextProject.title}
              </h3>
              <p className="text-xs sm:text-sm font-mono text-[#86868B]">
                {data.nextProject.category}
              </p>
            </div>

            <div className="inline-flex items-center gap-3 text-xs font-mono uppercase tracking-widest font-semibold text-[#1D1D1F] group-hover:translate-x-1 transition-transform">
              <span>View Case Study</span>
              <ArrowUpRight className="w-5 h-5" />
            </div>
          </Link>
        </div>
      </section>

      {/* Reusable Lightbox Modal */}
      <LightboxModal
        isOpen={isLightboxOpen}
        onClose={() => setIsLightboxOpen(false)}
        items={allLightboxItems}
        currentIndex={lightboxIndex}
        onSelectIndex={(newIdx) => setLightboxIndex(newIdx)}
        title={data.title}
      />

      {/* Automotive Photography Lightbox Modal */}
      {data.photographyGallery && data.photographyGallery.assets.length > 0 && (
        <LightboxModal
          isOpen={isPhotoLightboxOpen}
          onClose={() => setIsPhotoLightboxOpen(false)}
          items={data.photographyGallery.assets}
          currentIndex={photoLightboxIndex}
          onSelectIndex={(newIdx) => setPhotoLightboxIndex(newIdx)}
          title={data.photographyGallery.title}
        />
      )}
      {/* SubGalleries Lightbox Modal */}
      {data.subGalleries && activeSubGalleryIndex !== null && data.subGalleries[activeSubGalleryIndex] && (
        <LightboxModal
          isOpen={activeSubGalleryIndex !== null}
          onClose={() => setActiveSubGalleryIndex(null)}
          items={data.subGalleries[activeSubGalleryIndex].assets}
          currentIndex={subGalleryItemIndex}
          onSelectIndex={(newIdx) => setSubGalleryItemIndex(newIdx)}
          title={data.subGalleries[activeSubGalleryIndex].title}
        />
      )}
    </div>
  );
};

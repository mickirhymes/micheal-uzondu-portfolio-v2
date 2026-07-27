import React, { useState, useEffect, useRef } from 'react';
import { Play, Pause, Maximize, X, ChevronLeft, ChevronRight, Film, Image as ImageIcon, Sparkles, Volume2, VolumeX } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export interface MediaAsset {
  number: string;
  title: string;
  category: string;
  description?: string;
  src?: string;
  image?: string;
  type?: 'image' | 'video';
  poster?: string;
  aspectRatio?: 'video' | '4/3' | '1/1';
  onClickType?: 'photography' | 'subGallery' | 'team' | 'reel';
}

export interface HeroVideoMediaProps {
  src?: string;
  poster?: string;
  title: string;
}

export const HeroVideoMedia: React.FC<HeroVideoMediaProps> = ({ src, poster, title }) => {
  const [isLoaded, setIsLoaded] = useState(false);
  const [hasError, setHasError] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    if (videoRef.current && src) {
      const vid = videoRef.current;
      vid.muted = true;
      vid.defaultMuted = true;
      vid.playsInline = true;
      const playPromise = vid.play();
      if (playPromise !== undefined) {
        playPromise
          .then(() => {
            setIsLoaded(true);
          })
          .catch((err) => {
            console.warn('Hero video autoplay error:', err);
            setIsLoaded(true);
          });
      }
    }
  }, [src]);

  return (
    <div className="absolute inset-0 w-full h-full bg-[#08080A] overflow-hidden">
      {!hasError && src && (
        <video
          ref={videoRef}
          src={src}
          poster={poster}
          autoPlay
          loop
          muted
          playsInline
          preload="auto"
          onLoadedData={() => setIsLoaded(true)}
          onLoadedMetadata={() => setIsLoaded(true)}
          onCanPlay={() => setIsLoaded(true)}
          onPlay={() => setIsLoaded(true)}
          onError={() => setHasError(true)}
          className={`w-full h-full object-cover transition-opacity duration-700 ${
            !hasError ? 'opacity-100' : 'opacity-0'
          }`}
          aria-label={`Background showcase video for ${title}`}
        />
      )}

      {/* Premium ambient light placeholder background */}
      {(!isLoaded || hasError) && (
        <div className="absolute inset-0 bg-[#08080A] pointer-events-none">
          <motion.div
            animate={{
              scale: [1, 1.12, 1],
              opacity: [0.25, 0.35, 0.25],
              x: [0, 15, 0],
              y: [0, -15, 0],
            }}
            transition={{
              duration: 12,
              repeat: Infinity,
              ease: 'easeInOut',
            }}
            className="absolute -top-[20%] -left-[10%] w-[60vw] h-[60vw] rounded-full bg-gradient-to-br from-slate-700/30 via-slate-800/20 to-transparent blur-3xl"
          />
          <motion.div
            animate={{
              scale: [1, 1.15, 1],
              opacity: [0.15, 0.28, 0.15],
              x: [0, -20, 0],
              y: [0, 20, 0],
            }}
            transition={{
              duration: 16,
              repeat: Infinity,
              ease: 'easeInOut',
            }}
            className="absolute -bottom-[20%] -right-[10%] w-[60vw] h-[60vw] rounded-full bg-gradient-to-tl from-zinc-800/30 via-slate-900/20 to-transparent blur-3xl"
          />
          <div
            className="absolute inset-0 opacity-[0.07]"
            style={{
              backgroundImage: `radial-gradient(rgba(255, 255, 255, 0.3) 1px, transparent 1px)`,
              backgroundSize: '40px 40px',
            }}
          />
        </div>
      )}
    </div>
  );
};

export interface FeaturedReelMediaProps {
  src?: string;
  poster?: string;
  type?: 'video' | 'image';
  title: string;
  mainAssetLabel: string;
  onOpenLightbox: () => void;
}

export const FeaturedReelMedia: React.FC<FeaturedReelMediaProps> = ({
  src,
  poster,
  type = 'video',
  title,
  mainAssetLabel,
  onOpenLightbox,
}) => {
  const [isLoaded, setIsLoaded] = useState(false);
  const [hasError, setHasError] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);

  const isVideo = type === 'video' || (src && (src.endsWith('.mp4') || src.includes('.mp4')));

  useEffect(() => {
    if (videoRef.current && isVideo && src) {
      const vid = videoRef.current;
      vid.muted = true;
      vid.defaultMuted = true;
      vid.playsInline = true;
      const playPromise = vid.play();
      if (playPromise !== undefined) {
        playPromise
          .then(() => {
            setIsLoaded(true);
          })
          .catch((err) => {
            console.warn('Featured reel play error:', err);
            setIsLoaded(true);
          });
      }
    }
  }, [src, isVideo]);

  return (
    <motion.div
      id="featured-reel"
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6 }}
      tabIndex={0}
      role="button"
      aria-label={`Open ${title} featured reel in viewer`}
      onClick={onOpenLightbox}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          onOpenLightbox();
        }
      }}
      className="w-full aspect-video rounded-2xl bg-[#0F0F10] border border-[#E5E5E7] relative overflow-hidden group mb-10 flex items-center justify-center scroll-mt-20 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/80"
    >
      {!isLoaded && !hasError && (
        <div className="absolute inset-0 bg-[#1A1A1E] animate-pulse flex items-center justify-center z-0">
          <div className="w-10 h-10 rounded-full border-2 border-white/20 border-t-white animate-spin" />
        </div>
      )}

      {/* Background Media / Placeholder */}
      {isVideo && src ? (
        <video
          ref={videoRef}
          src={src}
          poster={poster}
          autoPlay
          muted
          playsInline
          loop
          preload="auto"
          onLoadedData={() => setIsLoaded(true)}
          onLoadedMetadata={() => setIsLoaded(true)}
          onCanPlay={() => setIsLoaded(true)}
          onPlay={() => setIsLoaded(true)}
          onError={() => setHasError(true)}
          className={`absolute inset-0 w-full h-full object-cover transition-all duration-500 group-hover:scale-105 ${
            !hasError ? 'opacity-90' : 'opacity-0'
          }`}
        />
      ) : src ? (
        <img
          src={src}
          alt={title}
          loading="lazy"
          onLoad={() => setIsLoaded(true)}
          onError={() => setHasError(true)}
          className={`absolute inset-0 w-full h-full object-cover transition-all duration-500 group-hover:scale-105 ${
            !hasError ? 'opacity-80' : 'opacity-0'
          }`}
        />
      ) : null}

      {/* Premium ambient light placeholder fallback */}
      {(!isLoaded || hasError) && (
        <div className="absolute inset-0 bg-gradient-to-br from-[#121215] via-[#1A1A20] to-[#0D0D10] flex flex-col items-center justify-center p-6 text-center">
          <div
            className="absolute inset-0 opacity-[0.05]"
            style={{
              backgroundImage: `radial-gradient(rgba(255, 255, 255, 0.4) 1px, transparent 1px)`,
              backgroundSize: '32px 32px',
            }}
          />
        </div>
      )}

      {/* Vignette Overlay */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent z-10" />

      {/* Play/View Trigger */}
      <div className="relative z-20 flex flex-col items-center gap-4 text-center px-6">
        <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-full border border-white/30 bg-white/10 backdrop-blur-md flex items-center justify-center pl-0.5 group-hover:scale-110 group-hover:bg-white group-hover:text-black transition-all duration-300 shadow-xl">
          <Play className="w-7 h-7 fill-white text-white group-hover:fill-black group-hover:text-black transition-colors" />
        </div>
        <div>
          <span className="text-xs font-mono uppercase tracking-widest text-white/70 block mb-1">
            {mainAssetLabel}
          </span>
          <h3 className="text-lg sm:text-xl font-medium text-white">
            {title}
          </h3>
        </div>
      </div>

      <div className="absolute bottom-6 left-6 right-6 z-20 flex items-center justify-between text-xs font-mono text-white/60">
        <span className="flex items-center gap-1.5">
          <Sparkles className="w-3.5 h-3.5 text-white/80" /> Featured Commercial Video
        </span>
        <span>01 // Showcase Frame</span>
      </div>
    </motion.div>
  );
};

export interface GalleryMediaCardProps {
  asset: MediaAsset;
  index: number;
  onOpenLightbox: (index: number) => void;
}

export const GalleryMediaCard: React.FC<GalleryMediaCardProps> = ({ asset, index, onOpenLightbox }) => {
  const [isLoaded, setIsLoaded] = useState(false);
  const [hasError, setHasError] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);
  const imgRef = useRef<HTMLImageElement>(null);

  const mediaSrc = asset.src || asset.image;
  const isVideo = asset.type === 'video' || (mediaSrc && (mediaSrc.endsWith('.mp4') || mediaSrc.includes('.mp4')));

  useEffect(() => {
    if (!isVideo && imgRef.current && imgRef.current.complete) {
      setIsLoaded(true);
    }
  }, [mediaSrc, isVideo]);

  useEffect(() => {
    if (videoRef.current && isVideo && mediaSrc) {
      const vid = videoRef.current;
      vid.muted = true;
      vid.defaultMuted = true;
      vid.playsInline = true;
      if (vid.readyState >= 2) {
        setIsLoaded(true);
      }
      const playPromise = vid.play();
      if (playPromise !== undefined) {
        playPromise
          .then(() => {
            setIsLoaded(true);
          })
          .catch((err) => {
            console.warn('Gallery video play error:', err);
            setIsLoaded(true);
          });
      }
    }
  }, [mediaSrc, isVideo]);

  const aspectClass =
    asset.aspectRatio === 'video'
      ? 'aspect-video'
      : asset.aspectRatio === '1/1'
      ? 'aspect-square'
      : 'aspect-[4/3]';

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.08 }}
      tabIndex={0}
      role="button"
      aria-label={`View ${asset.title} in lightbox`}
      onClick={() => onOpenLightbox(index)}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          onOpenLightbox(index);
        }
      }}
      className={`${aspectClass} rounded-xl bg-[#F5F5F7] border border-[#E5E5E7] relative overflow-hidden group p-6 flex flex-col justify-between hover:border-[#D2D2D7] hover:shadow-sm transition-all cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1D1D1F]`}
    >
      {/* Background Media when src/image is available */}
      {mediaSrc ? (
        <div className="absolute inset-0 w-full h-full overflow-hidden bg-[#EAEAEB]">
          {!isLoaded && !hasError && (
            <div className="absolute inset-0 bg-[#E1E1E6] animate-pulse flex items-center justify-center z-0" />
          )}

          {isVideo ? (
            <video
              ref={videoRef}
              src={mediaSrc}
              poster={asset.poster || asset.image}
              preload="auto"
              autoPlay
              muted
              playsInline
              loop
              onLoadedData={() => setIsLoaded(true)}
              onLoadedMetadata={() => setIsLoaded(true)}
              onCanPlay={() => setIsLoaded(true)}
              onPlay={() => setIsLoaded(true)}
              onError={() => setHasError(true)}
              className={`w-full h-full object-cover transition-transform duration-500 group-hover:scale-105 ${
                !hasError ? 'opacity-100' : 'opacity-0'
              }`}
            />
          ) : (
            <img
              ref={imgRef}
              src={mediaSrc}
              alt={asset.title}
              loading="lazy"
              onLoad={() => setIsLoaded(true)}
              onError={() => setHasError(true)}
              className={`w-full h-full object-cover transition-transform duration-500 group-hover:scale-105 ${
                !hasError ? 'opacity-100' : 'opacity-0'
              }`}
            />
          )}

          <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent opacity-60 group-hover:opacity-80 transition-opacity" />
        </div>
      ) : null}

      {/* Card Header Tag */}
      <div className="relative z-10 flex items-center justify-between text-xs font-mono text-[#86868B] group-hover:text-white transition-colors">
        <span className={mediaSrc ? 'text-white/80' : ''}>Asset {asset.number}</span>
        {isVideo ? (
          <Film className={`w-4 h-4 ${mediaSrc ? 'text-white/80' : 'text-[#86868B]'}`} />
        ) : (
          <ImageIcon className={`w-4 h-4 ${mediaSrc ? 'text-white/80' : 'text-[#86868B]'}`} />
        )}
      </div>

      {/* Center Label / Hover Indicator */}
      <div className="relative z-10 text-center py-4">
        <span className={`text-xs font-mono block mb-1 uppercase tracking-wider ${mediaSrc ? 'text-white/70' : 'text-[#86868B]'}`}>
          {asset.category}
        </span>
        <p className={`text-sm font-medium ${mediaSrc ? 'text-white' : 'text-[#1D1D1F]'}`}>
          {asset.title}
        </p>
      </div>

      {/* Card Footer Badge */}
      <div className="relative z-10 flex items-center justify-between text-[11px] font-mono text-[#86868B]">
        <span className={`uppercase tracking-wider ${mediaSrc ? 'text-white/60' : ''}`}>
          {mediaSrc ? (isVideo ? 'MP4 / Video' : 'JPG / PNG / WEBP') : 'Awaiting Media Asset'}
        </span>
        <div className={`p-1.5 rounded-full ${mediaSrc ? 'bg-white/20 text-white' : 'bg-[#E5E5E7] text-[#1D1D1F]'} group-hover:scale-110 transition-transform`}>
          {isVideo ? <Play className="w-3 h-3 fill-current" /> : <Maximize className="w-3 h-3" />}
        </div>
      </div>
    </motion.div>
  );
};

export interface LightboxModalProps {
  isOpen: boolean;
  onClose: () => void;
  items: MediaAsset[];
  currentIndex: number;
  onSelectIndex: (idx: number) => void;
  title: string;
}

export const LightboxModal: React.FC<LightboxModalProps> = ({
  isOpen,
  onClose,
  items,
  currentIndex,
  onSelectIndex,
  title,
}) => {
  const [isPlaying, setIsPlaying] = useState(true);
  const [isMuted, setIsMuted] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);
  const modalRef = useRef<HTMLDivElement>(null);

  const touchStartX = useRef<number | null>(null);
  const touchEndX = useRef<number | null>(null);

  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.targetTouches[0].clientX;
  };

  const handleTouchMove = (e: React.TouchEvent) => {
    touchEndX.current = e.targetTouches[0].clientX;
  };

  const handleTouchEnd = () => {
    if (touchStartX.current === null || touchEndX.current === null) return;
    const distance = touchStartX.current - touchEndX.current;
    if (Math.abs(distance) > 40 && totalCount > 1) {
      if (distance > 0) {
        onSelectIndex((currentIndex + 1) % totalCount);
      } else {
        onSelectIndex((currentIndex - 1 + totalCount) % totalCount);
      }
    }
    touchStartX.current = null;
    touchEndX.current = null;
  };

  const currentAsset = items[currentIndex] || items[0];
  const totalCount = items.length;
  const isVideo = currentAsset?.type === 'video' || (currentAsset?.src && (currentAsset.src.endsWith('.mp4') || currentAsset.src.includes('.mp4')));

  // Keyboard Navigation: Escape, ArrowLeft, ArrowRight
  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      } else if (e.key === 'ArrowLeft') {
        onSelectIndex((currentIndex - 1 + totalCount) % totalCount);
      } else if (e.key === 'ArrowRight') {
        onSelectIndex((currentIndex + 1) % totalCount);
      } else if (e.key === ' ' && isVideo) {
        e.preventDefault();
        setIsPlaying((prev) => !prev);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, currentIndex, totalCount, onClose, onSelectIndex, isVideo]);

  // Video play/pause effect
  useEffect(() => {
    if (videoRef.current && isVideo) {
      const vid = videoRef.current;
      vid.muted = isMuted;
      vid.defaultMuted = isMuted;
      vid.playsInline = true;
      if (isPlaying) {
        const playPromise = vid.play();
        if (playPromise !== undefined) {
          playPromise.catch((err) => {
            console.warn('Lightbox play error:', err);
            if (!isMuted) {
              vid.muted = true;
              setIsMuted(true);
              vid.play().catch(() => {});
            }
          });
        }
      } else {
        vid.pause();
      }
    }
  }, [isPlaying, currentIndex, isMuted, isVideo]);

  if (!isOpen || !currentAsset) return null;

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.25 }}
        ref={modalRef}
        className="fixed inset-0 z-50 bg-[#0A0A0C]/95 backdrop-blur-md text-white flex flex-col justify-between p-4 sm:p-8"
      >
        {/* Modal Top Bar */}
        <div className="w-full flex items-center justify-between pb-4 border-b border-white/10 z-10">
          <div className="flex items-center gap-3 font-mono text-xs text-white/70">
            <span className="text-white font-medium">{title}</span>
            <span className="text-white/30">•</span>
            <span>
              {currentAsset.number} / {totalCount.toString().padStart(2, '0')}
            </span>
          </div>

          <button
            onClick={onClose}
            aria-label="Close viewer"
            className="p-2 rounded-full bg-white/10 border border-white/20 text-white hover:bg-white/20 transition-all cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Center Content Display */}
        <div
          onTouchStart={handleTouchStart}
          onTouchMove={handleTouchMove}
          onTouchEnd={handleTouchEnd}
          className="relative flex-1 w-full max-w-5xl mx-auto flex items-center justify-center py-6 select-none"
        >
          {/* Previous Button */}
          {totalCount > 1 && (
            <button
              onClick={() => onSelectIndex((currentIndex - 1 + totalCount) % totalCount)}
              aria-label="Previous asset"
              className="absolute left-2 sm:left-4 z-20 p-3 rounded-full bg-black/40 border border-white/20 text-white hover:bg-white/20 hover:scale-105 transition-all cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
            >
              <ChevronLeft className="w-6 h-6" />
            </button>
          )}

          {/* Asset Viewer Frame */}
          <div className="w-full h-full max-h-[70vh] flex items-center justify-center relative rounded-2xl overflow-hidden bg-[#000000] border border-white/10 shadow-2xl">
            {(currentAsset.src || currentAsset.image) ? (
              isVideo ? (
                <video
                  ref={videoRef}
                  src={currentAsset.src || currentAsset.image}
                  poster={currentAsset.poster}
                  autoPlay
                  controls
                  loop
                  muted={isMuted}
                  playsInline
                  className="max-w-full max-h-full object-contain"
                />
              ) : (
                <img
                  src={currentAsset.src || currentAsset.image}
                  alt={currentAsset.title}
                  className="max-w-full max-h-full object-contain"
                />
              )
            ) : (
              /* High-resolution media placeholder preview */
              <div className="w-full h-full flex flex-col items-center justify-center p-8 text-center bg-gradient-to-b from-[#121216] to-[#0A0A0D]">
                <div className="w-16 h-16 rounded-2xl bg-white/5 border border-white/15 flex items-center justify-center mb-4">
                  {isVideo ? <Film className="w-8 h-8 text-white/70" /> : <ImageIcon className="w-8 h-8 text-white/70" />}
                </div>
                <span className="text-xs font-mono uppercase tracking-widest text-white/50 mb-1">
                  Asset Frame Ready // {currentAsset.number}
                </span>
                <h3 className="text-xl font-medium text-white mb-2">{currentAsset.title}</h3>
                <p className="text-xs font-mono text-white/60 max-w-md">
                  Full-resolution commercial showcase media asset.
                </p>
              </div>
            )}
          </div>

          {/* Next Button */}
          {totalCount > 1 && (
            <button
              onClick={() => onSelectIndex((currentIndex + 1) % totalCount)}
              aria-label="Next asset"
              className="absolute right-2 sm:right-4 z-20 p-3 rounded-full bg-black/40 border border-white/20 text-white hover:bg-white/20 hover:scale-105 transition-all cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
            >
              <ChevronRight className="w-6 h-6" />
            </button>
          )}
        </div>

        {/* Modal Bottom Metadata & Controls */}
        <div className="w-full pt-4 border-t border-white/10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 z-10 text-xs font-mono">
          <div className="space-y-1 max-w-xl">
            <div className="flex items-center gap-2">
              <span className="text-white/50 uppercase tracking-wider text-[11px]">Category:</span>
              <span className="text-white font-medium">{currentAsset.category}</span>
            </div>
            {currentAsset.description && (
              <p className="text-white/70 font-sans text-xs sm:text-sm leading-snug">
                {currentAsset.description}
              </p>
            )}
          </div>

          {isVideo && currentAsset.src && (
            <div className="flex items-center gap-3">
              <button
                onClick={() => setIsPlaying((p) => !p)}
                className="px-3 py-1.5 rounded-full bg-white/10 border border-white/20 text-white flex items-center gap-1.5 hover:bg-white/20 transition-all cursor-pointer"
              >
                {isPlaying ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
                <span>{isPlaying ? 'Pause' : 'Play'}</span>
              </button>

              <button
                onClick={() => setIsMuted((m) => !m)}
                className="px-3 py-1.5 rounded-full bg-white/10 border border-white/20 text-white flex items-center gap-1.5 hover:bg-white/20 transition-all cursor-pointer"
              >
                {isMuted ? <VolumeX className="w-3.5 h-3.5" /> : <Volume2 className="w-3.5 h-3.5" />}
                <span>{isMuted ? 'Unmute' : 'Mute'}</span>
              </button>
            </div>
          )}

          <div className="text-white/50 text-[11px]">
            Use <kbd className="px-1.5 py-0.5 rounded bg-white/10 border border-white/20">←</kbd> <kbd className="px-1.5 py-0.5 rounded bg-white/10 border border-white/20">→</kbd> to navigate, <kbd className="px-1.5 py-0.5 rounded bg-white/10 border border-white/20">ESC</kbd> to close
          </div>
        </div>
      </motion.div>
    </AnimatePresence>
  );
};

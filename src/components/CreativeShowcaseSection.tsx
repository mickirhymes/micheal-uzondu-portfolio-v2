import React, { useState } from 'react';
import { motion } from 'motion/react';
import { ArrowUpRight, Sparkles, Play, Images, Users, Camera } from 'lucide-react';
import { LightboxModal, MediaAsset } from './MediaSystem';

import creatorReelVid from '../assets/videos/creative-showcase/creator_reel.mp4';
import creativeTeamImg from '../assets/images/creative-showcase/creative-team/creative_team.jpg';

import noodlesFriedBoiledEggImg from '../assets/images/creative-showcase/chow-plug/noodles_fried_boiled_egg.jpg';
import chickenPuffpuffImg from '../assets/images/creative-showcase/chow-plug/chicken_puffpuff.jpg';
import jollofFriedChickenColeslawImg from '../assets/images/creative-showcase/chow-plug/jollof_fried_chicken_coleslaw.jpg';
import noodlesImg from '../assets/images/creative-showcase/chow-plug/noodles.jpg';
import jollofFriedBeefPlantainEggImg from '../assets/images/creative-showcase/chow-plug/jollof_fried_beef_plantain_egg.jpg';
import jollofChickenBulk01Img from '../assets/images/creative-showcase/chow-plug/jollof_chicken_bulk_01.jpg';
import spaghettiChickenImg from '../assets/images/creative-showcase/chow-plug/spaghetti_chicken.jpg';
import noodlesChickenPlantainImg from '../assets/images/creative-showcase/chow-plug/noodles_chicken_plantain.jpg';
import jollofChickenImg from '../assets/images/creative-showcase/chow-plug/jollof_chicken.jpg';
import jollofChickenBulk02Img from '../assets/images/creative-showcase/chow-plug/jollof_chicken_bulk_02.jpg';

import apparel01Img from '../assets/images/creative-showcase/apparel/design_01.jpg';
import apparel02Img from '../assets/images/creative-showcase/apparel/design_02.jpg';
import apparel03Img from '../assets/images/creative-showcase/apparel/design_03.jpg';
import apparel04Img from '../assets/images/creative-showcase/apparel/design_04.jpg';
import apparel05Img from '../assets/images/creative-showcase/apparel/design_05.jpg';
import apparel06Img from '../assets/images/creative-showcase/apparel/design_06.jpg';
import apparel07Img from '../assets/images/creative-showcase/apparel/design_07.jpg';
import apparel08Img from '../assets/images/creative-showcase/apparel/design_08.jpg';

const apparelImageList = [
  { img: apparel01Img, title: 'Concept Design 01' },
  { img: apparel02Img, title: 'Concept Design 02' },
  { img: apparel03Img, title: 'Concept Design 03' },
  { img: apparel04Img, title: 'Concept Design 04' },
  { img: apparel05Img, title: 'Concept Design 05' },
  { img: apparel06Img, title: 'Concept Design 06' },
  { img: apparel07Img, title: 'Concept Design 07' },
  { img: apparel08Img, title: 'Concept Design 08' },
];

const apparelGallery: MediaAsset[] = apparelImageList.map((item, idx) => ({
  number: String(idx + 1).padStart(2, '0'),
  title: `Apparel Design — ${item.title}`,
  category: 'Fashion • Streetwear • Brand',
  description: 'A collection of visual concepts, merchandise graphics and apparel design experiments created across personal and collaborative brand projects.',
  type: 'image',
  image: item.img,
}));

const creatorReelAsset: MediaAsset = {
  number: '01',
  title: 'Creator Reel',
  category: 'Behind the Scenes • Lifestyle',
  description: 'A personal reel showcasing my work behind the camera, creative process, production moments and everyday lifestyle as a multimedia creative.',
  type: 'video',
  src: creatorReelVid,
};

const chowPlugImageList = [
  { img: noodlesFriedBoiledEggImg, title: 'Fried Noodles with Boiled Egg' },
  { img: chickenPuffpuffImg, title: 'Crispy Chicken & Puff Puff' },
  { img: jollofFriedChickenColeslawImg, title: 'Jollof & Fried Rice with Chicken & Coleslaw' },
  { img: noodlesImg, title: 'Signature Stir-Fried Noodles' },
  { img: jollofFriedBeefPlantainEggImg, title: 'Special Combo: Jollof, Fried Rice, Beef, Plantain & Egg' },
  { img: jollofChickenBulk01Img, title: 'Bulk Catering Service (Package 1)' },
  { img: spaghettiChickenImg, title: 'Stir-Fried Spaghetti with Peppered Chicken' },
  { img: noodlesChickenPlantainImg, title: 'Noodles with Peppered Chicken & Fried Plantain' },
  { img: jollofChickenImg, title: 'Smokey Jollof Rice & Chicken' },
  { img: jollofChickenBulk02Img, title: 'Bulk Catering Service (Package 2)' },
];

const chowPlugGallery: MediaAsset[] = chowPlugImageList.map((item, idx) => ({
  number: String(idx + 1).padStart(2, '0'),
  title: `Chow Plug — ${item.title}`,
  category: 'Food Brand • Catering • Entrepreneurship',
  description: 'Chow Plug is my entrepreneurial food brand where I previously operated a walk-in food outlet and now provide catering for events and bulk food orders. This gallery showcases a selection of meals and catering work from my journey.',
  type: 'image',
  image: item.img,
}));

const creativeTeamAsset: MediaAsset = {
  number: '03',
  title: 'Creative Team',
  category: 'Collaboration • Production',
  description: 'One of the greatest parts of my creative journey has been collaborating with talented teams to deliver meaningful productions. This photo represents one of those moments.',
  type: 'image',
  image: creativeTeamImg,
};

export const CreativeShowcaseSection: React.FC = () => {
  // Lightbox Modal state
  const [isLightboxOpen, setIsLightboxOpen] = useState<boolean>(false);
  const [lightboxIndex, setLightboxIndex] = useState<number>(0);
  const [activeModalItems, setActiveModalItems] = useState<MediaAsset[]>([creatorReelAsset]);
  const [activeModalTitle, setActiveModalTitle] = useState<string>('Creative Showcase');

  const handleOpenModal = (items: MediaAsset[], title: string, index: number = 0) => {
    setActiveModalItems(items);
    setActiveModalTitle(title);
    setLightboxIndex(index);
    setIsLightboxOpen(true);
  };

  return (
    <section id="creative-showcase" className="w-full bg-[#FAFAFC] text-[#1D1D1F] border-t border-[#E5E5E7] py-20 md:py-28 px-6 sm:px-12 md:px-16 lg:px-24">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-12 md:mb-16 border-b border-[#E5E5E7] pb-8">
          <div>
            <span className="text-xs font-mono uppercase tracking-widest text-[#86868B] block mb-3 flex items-center gap-2">
              <Camera className="w-4 h-4 text-[#1D1D1F]" /> Visuals &amp; Side Projects
            </span>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-medium tracking-tight text-[#1D1D1F]">
              Creative Showcase
            </h2>
          </div>
          <p className="text-xs sm:text-sm text-[#86868B] max-w-md leading-relaxed">
            A curated collection of creative work, entrepreneurial ventures, apparel experiments and behind-the-scenes moments.
          </p>
        </div>

        {/* Creative Showcase Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-20">
          {/* PROJECT 01: Creator Reel */}
          <button
            onClick={() => handleOpenModal([creatorReelAsset], 'Creator Reel', 0)}
            className="text-left rounded-2xl bg-white border border-[#E5E5E7] p-5 sm:p-6 hover:border-[#1D1D1F] hover:shadow-md transition-all duration-300 group cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1D1D1F] flex flex-col justify-between h-full"
          >
            <div>
              <div className="flex items-center justify-between text-xs font-mono text-[#86868B] mb-2">
                <span>01 // Reel</span>
                <span className="px-2 py-0.5 rounded-full bg-[#1D1D1F] text-white text-[10px]">Video</span>
              </div>

              <h3 className="text-lg font-medium text-[#1D1D1F] group-hover:text-black mb-3 flex items-center justify-between">
                <span>Creator Reel</span>
                <ArrowUpRight className="w-4 h-4 text-[#86868B] group-hover:text-[#1D1D1F] transition-colors" />
              </h3>

              {/* Embedded Video Cover Preview */}
              <div className="relative w-full aspect-video rounded-xl overflow-hidden bg-[#121214] mb-3.5 border border-[#E5E5E7]/80 shadow-sm">
                <video
                  src={creatorReelVid}
                  preload="metadata"
                  muted
                  playsInline
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-black/30 group-hover:bg-black/40 transition-colors flex items-center justify-center">
                  <div className="w-10 h-10 rounded-full bg-white/90 text-[#1D1D1F] flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform">
                    <Play className="w-4 h-4 fill-current ml-0.5" />
                  </div>
                </div>
              </div>

              <p className="text-xs text-[#515154] leading-relaxed">
                A personal reel showcasing my work behind the camera, creative process, production moments and lifestyle.
              </p>
            </div>
          </button>

          {/* PROJECT 02: Chow Plug Gallery */}
          <button
            onClick={() => handleOpenModal(chowPlugGallery, 'Chow Plug Gallery', 0)}
            className="text-left rounded-2xl bg-white border border-[#E5E5E7] p-5 sm:p-6 hover:border-[#1D1D1F] hover:shadow-md transition-all duration-300 group cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1D1D1F] flex flex-col justify-between h-full"
          >
            <div>
              <div className="flex items-center justify-between text-xs font-mono text-[#86868B] mb-2">
                <span>02 // Catering</span>
                <span className="px-2 py-0.5 rounded-full bg-[#1D1D1F] text-white text-[10px]">Gallery</span>
              </div>

              <h3 className="text-lg font-medium text-[#1D1D1F] group-hover:text-black mb-3 flex items-center justify-between">
                <span>Chow Plug</span>
                <ArrowUpRight className="w-4 h-4 text-[#86868B] group-hover:text-[#1D1D1F] transition-colors" />
              </h3>

              {/* Embedded Gallery Cover Image Preview */}
              <div className="relative w-full aspect-video rounded-xl overflow-hidden bg-[#E5E5E7] mb-3.5 border border-[#E5E5E7]/80 shadow-sm">
                <img
                  src={chowPlugGallery[0].image}
                  alt="Chow Plug Gallery Cover"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent opacity-80" />
                <div className="absolute bottom-2.5 right-2.5 bg-black/75 backdrop-blur-md text-white text-[10px] font-mono px-2 py-0.5 rounded-full flex items-center gap-1 shadow-sm">
                  <Images className="w-3 h-3" />
                  <span>{chowPlugGallery.length} Photos</span>
                </div>
              </div>

              <p className="text-xs text-[#515154] leading-relaxed">
                Entrepreneurial food brand providing catering for events and bulk meal services.
              </p>
            </div>
          </button>

          {/* PROJECT 03: Creative Team */}
          <button
            onClick={() => handleOpenModal([creativeTeamAsset], 'Creative Team', 0)}
            className="text-left rounded-2xl bg-white border border-[#E5E5E7] p-5 sm:p-6 hover:border-[#1D1D1F] hover:shadow-md transition-all duration-300 group cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1D1D1F] flex flex-col justify-between h-full"
          >
            <div>
              <div className="flex items-center justify-between text-xs font-mono text-[#86868B] mb-2">
                <span>03 // Team</span>
                <span className="px-2 py-0.5 rounded-full bg-[#1D1D1F] text-white text-[10px]">Photo</span>
              </div>

              <h3 className="text-lg font-medium text-[#1D1D1F] group-hover:text-black mb-3 flex items-center justify-between">
                <span>Creative Team</span>
                <ArrowUpRight className="w-4 h-4 text-[#86868B] group-hover:text-[#1D1D1F] transition-colors" />
              </h3>

              {/* Embedded Creative Team Image Preview */}
              <div className="relative w-full aspect-video rounded-xl overflow-hidden bg-[#E5E5E7] mb-3.5 border border-[#E5E5E7]/80 shadow-sm">
                <img
                  src={creativeTeamImg}
                  alt="Creative Team Showcase"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent opacity-60" />
                <div className="absolute bottom-2.5 right-2.5 bg-black/75 backdrop-blur-md text-white text-[10px] font-mono px-2 py-0.5 rounded-full flex items-center gap-1 shadow-sm">
                  <Users className="w-3 h-3" />
                  <span>Team</span>
                </div>
              </div>

              <p className="text-xs text-[#515154] leading-relaxed">
                Collaborating with talented teams on creative video and media productions.
              </p>
            </div>
          </button>

          {/* PROJECT 04: Apparel Design */}
          <button
            onClick={() => {
              if (apparelGallery.length > 0) {
                handleOpenModal(apparelGallery, 'Apparel Design', 0);
              }
            }}
            className="text-left rounded-2xl bg-white border border-[#E5E5E7] p-5 sm:p-6 hover:border-[#1D1D1F] hover:shadow-md transition-all duration-300 group cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1D1D1F] flex flex-col justify-between h-full"
          >
            <div>
              <div className="flex items-center justify-between text-xs font-mono text-[#86868B] mb-2">
                <span>04 // Apparel</span>
                <span className="px-2 py-0.5 rounded-full bg-[#1D1D1F] text-white text-[10px]">Gallery</span>
              </div>

              <h3 className="text-lg font-medium text-[#1D1D1F] group-hover:text-black mb-3 flex items-center justify-between">
                <span>Apparel Design</span>
                <ArrowUpRight className="w-4 h-4 text-[#86868B] group-hover:text-[#1D1D1F] transition-colors" />
              </h3>

              {/* Embedded Apparel Cover Image Preview */}
              <div className="relative w-full aspect-video rounded-xl overflow-hidden bg-[#E5E5E7] mb-3.5 border border-[#E5E5E7]/80 shadow-sm">
                <img
                  src={apparelGallery[0].image}
                  alt="Apparel Design Cover"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent opacity-80" />
                <div className="absolute bottom-2.5 right-2.5 bg-black/75 backdrop-blur-md text-white text-[10px] font-mono px-2 py-0.5 rounded-full flex items-center gap-1 shadow-sm">
                  <Images className="w-3 h-3" />
                  <span>{apparelGallery.length} Designs</span>
                </div>
              </div>

              <p className="text-xs text-[#515154] leading-relaxed">
                Merchandise graphics, streetwear visual concepts and apparel experiments.
              </p>
            </div>
          </button>
        </div>
      </div>

      {/* Lightbox Modal */}
      <LightboxModal
        isOpen={isLightboxOpen}
        onClose={() => setIsLightboxOpen(false)}
        items={activeModalItems}
        currentIndex={lightboxIndex}
        onSelectIndex={(newIdx) => setLightboxIndex(newIdx)}
        title={activeModalTitle}
      />
    </section>
  );
};

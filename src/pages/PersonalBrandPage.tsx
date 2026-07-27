import React from 'react';
import { CaseStudyLayout, CaseStudyData } from '../components/CaseStudyLayout';
import { MediaAsset } from '../components/MediaSystem';

import creatorReelVid from '../assets/videos/creative-showcase/creator_reel.mp4';
import creativeTeamImg from '../assets/images/creative-showcase/creative-team/creative_team-1.jpg';

import noodlesFriedBoiledEggImg from '../assets/images/creative-showcase/chow-plug/noodles_fried_boiled_egg.jpg';
import chickenPuffpuffImg from '../assets/images/creative-showcase/chow-plug/chicken_puffpuff.jpg';
import jollofFriedChickenColeslawImg from '../assets/images/creative-showcase/chow-plug/jollof_fried_chicken_coleslaw.jpg';
import noodlesImg from '../assets/images/creative-showcase/chow-plug/noodles.jpg';
import jollofFriedBeefPlantainEggImg from '../assets/images/creative-showcase/chow-plug/jollof_fried_beef_plantain_egg.jpg';
import jollofChickenBulk01Img from '../assets/images/creative-showcase/chow-plug/jollof_chicken_bulk_01.jpg';
import spaghettiChickenImg from '../assets/images/creative-showcase/chow-plug/spaghetti_chicken.jpg';
import noodlesChickenPlantainImg from '../assets/images/creative-showcase/chow-plug/noodles_chicken_plantain.jpg';
import jollofChickenBulk02Img from '../assets/images/creative-showcase/chow-plug/jollof_chicken_bulk_02.jpg';

import apparel01Img from '../assets/images/creative-showcase/apparel/design_01.jpg';
import apparel02Img from '../assets/images/creative-showcase/apparel/design_02.jpg';
import apparel03Img from '../assets/images/creative-showcase/apparel/design_03.jpg';
import apparel04Img from '../assets/images/creative-showcase/apparel/design_04.jpg';
import apparel05Img from '../assets/images/creative-showcase/apparel/design_05.jpg';
import apparel06Img from '../assets/images/creative-showcase/apparel/design_06.jpg';
import apparel07Img from '../assets/images/creative-showcase/apparel/design_07.jpg';
import apparel08Img from '../assets/images/creative-showcase/apparel/design_08.jpg';

const chowPlugImageList = [
  { img: noodlesFriedBoiledEggImg, title: 'Fried Noodles with Boiled Egg' },
  { img: chickenPuffpuffImg, title: 'Crispy Chicken & Puff Puff' },
  { img: jollofFriedChickenColeslawImg, title: 'Jollof & Fried Rice with Chicken & Coleslaw' },
  { img: noodlesImg, title: 'Signature Stir-Fried Noodles' },
  { img: jollofFriedBeefPlantainEggImg, title: 'Special Combo: Jollof, Fried Rice, Beef, Plantain & Egg' },
  { img: jollofChickenBulk01Img, title: 'Bulk Catering Service (Package 1)' },
  { img: spaghettiChickenImg, title: 'Stir-Fried Spaghetti with Peppered Chicken' },
  { img: noodlesChickenPlantainImg, title: 'Noodles with Peppered Chicken & Fried Plantain' },
  { img: jollofChickenBulk02Img, title: 'Bulk Catering Service (Package 2)' },
];

const chowPlugAssets: MediaAsset[] = chowPlugImageList.map((item, idx) => ({
  number: String(idx + 1).padStart(2, '0'),
  title: `Chow Plug — ${item.title}`,
  category: 'Food Brand • Catering • Entrepreneurship',
  description: 'Chow Plug is my entrepreneurial food brand providing event catering and bulk food orders.',
  type: 'image',
  image: item.img,
  src: item.img,
}));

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

const apparelAssets: MediaAsset[] = apparelImageList.map((item, idx) => ({
  number: String(idx + 1).padStart(2, '0'),
  title: `Apparel Design — ${item.title}`,
  category: 'Fashion • Streetwear • Brand',
  description: 'A collection of visual concepts, merchandise graphics and apparel design experiments.',
  type: 'image',
  image: item.img,
  src: item.img,
}));

const personalBrandData: CaseStudyData = {
  id: 'personal-brand',
  numberTag: '03 // Creative Showcase',
  tag: 'Creative Director & Brand Creator',
  achievementBadge: 'Director Reels • Chow Plug Brand • Streetwear',
  title: 'Creative Showcase — Visual Direction & Entrepreneurship',
  subtitle: 'Building a Creative Career Through Curiosity',
  shortDescription: 'A curated showcase documenting creative direction, director reels, Chow Plug food brand catering, streetwear apparel experiments, and behind-the-scenes filmmaking.',
  categoryTagline: 'Creative Direction • Storytelling • Content Strategy',
  heroVideoSrc: creatorReelVid,
  status: {
    label: 'Published Showcase',
    variant: 'completed',
  },
  metadata: {
    role: 'Creative Director & Brand Creator',
    services: 'Creative Direction, Video Production, Brand Design, Catering',
    tools: 'Premiere Pro, DaVinci Resolve, Figma, AI Workflows',
    industryOrType: 'Multidisciplinary Creative',
  },
  primaryAction: {
    label: 'Watch Creator Reel',
    targetId: 'gallery-section',
  },
  secondaryAction: {
    label: 'View Showcase',
    targetId: 'project-overview',
  },
  hookText: '“I don\'t believe creativity is about following trends. I believe it\'s about asking better questions, exploring different perspectives and building solutions that people genuinely connect with.”',
  overviewDescription: 'Exploring storytelling, design, technology and AI to create meaningful digital experiences across commercial video direction, culinary entrepreneurship, and brand design.',
  roleDetails: [
    {
      title: 'Creative Direction & Storytelling',
      description: 'Guiding creative concepts, shot lists, and brand narratives across video reels, social campaigns, and identity systems.',
    },
    {
      title: 'Culinary Brand Entrepreneurship (Chow Plug)',
      description: 'Founded and operated Chow Plug, managing walk-in outlet operations, event catering, menu presentation, and visual marketing.',
    },
    {
      title: 'Apparel Design & Visual Identity',
      description: 'Designed streetwear concept graphics, apparel merchandise, and experimental brand collateral combining bold typography with streetwear aesthetics.',
    },
  ],
  mainReelMedia: {
    src: creatorReelVid,
    type: 'video',
    title: 'Creator Director Reel',
  },
  gallery: {
    title: 'Creative Showcase Gallery',
    subtitle: 'Director Reels, Chow Plug Catering & Streetwear Apparel Design',
    mainAssetLabel: 'Featured Director Reel',
    assets: [
      {
        number: '01',
        title: 'Creator Director Reel',
        category: 'Behind the Scenes • Film',
        src: creatorReelVid,
        image: creativeTeamImg,
        poster: creativeTeamImg,
        type: 'video',
        aspectRatio: 'video',
        onClickType: 'reel',
      },
      {
        number: '02',
        title: 'Chow Plug Catering',
        category: 'Food Brand • Catering',
        src: noodlesFriedBoiledEggImg,
        image: noodlesFriedBoiledEggImg,
        type: 'image',
        aspectRatio: '4/3',
        onClickType: 'photography',
      },
      {
        number: '03',
        title: 'Creative Team Production',
        category: 'Behind the Scenes',
        src: creativeTeamImg,
        image: creativeTeamImg,
        type: 'image',
        aspectRatio: '4/3',
        onClickType: 'reel',
      },
      {
        number: '04',
        title: 'Apparel & Streetwear Concepts',
        category: 'Merchandise Design',
        src: apparel01Img,
        image: apparel01Img,
        type: 'image',
        aspectRatio: '4/3',
        onClickType: 'subGallery',
      },
    ],
  },
  photographyGallery: {
    title: 'Chow Plug Culinary & Catering Showcase',
    subtitle: 'A curated gallery of signature meals, bulk catering packages, and food presentation from Chow Plug.',
    category: 'Food Catering & Presentation',
    description: 'Chow Plug is my entrepreneurial food brand providing catering for events and bulk food orders. This gallery showcases a selection of meals and catering work.',
    assets: chowPlugAssets,
  },
  subGalleries: [
    {
      title: 'Streetwear & Merchandise Apparel Design',
      subtitle: 'Concept designs, merchandise graphics and brand apparel experiments.',
      category: 'Fashion & Streetwear Design',
      description: 'A collection of visual concepts, merchandise graphics and apparel design experiments created across personal and collaborative brand projects.',
      assets: apparelAssets,
    },
  ],
  creativeProcessSteps: [
    {
      number: '01',
      title: 'Research & Deep Thinking',
      description: 'Asking better questions, uncovering underlying brand objectives, and exploring multiple storytelling angles before production.',
    },
    {
      number: '02',
      title: 'Multidisciplinary Execution',
      description: 'Combining filmmaking, graphic design systems, and AI workflows to turn concept ideas into high-fidelity outputs.',
    },
    {
      number: '03',
      title: 'Refinement & Delivery',
      description: 'Polishing every visual asset, video transition, and presentation detail to deliver intentional, high-impact experiences.',
    },
  ],
  biggestChallenge: 'Balancing diverse creative pursuits — commercial video sets, culinary brand logistics, and digital interface design — while maintaining a unified level of excellence.',
  reflection: 'Every project reinforces that curiosity and continuous learning are the ultimate drivers of creative growth.',
  nextProject: {
    number: '01',
    title: 'JMA Autos',
    category: 'Creative Direction • Video Production • Brand Strategy',
    path: '/work/jma-autos',
  },
};

export const PersonalBrandPage: React.FC = () => {
  return <CaseStudyLayout data={personalBrandData} />;
};

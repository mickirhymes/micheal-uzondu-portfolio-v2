import React from 'react';
import { CaseStudyLayout, CaseStudyData } from '../components/CaseStudyLayout';
import { MediaAsset } from '../components/MediaSystem';
import { jmaMetrics } from '../components/ImpactResultsSection';
import jmaHeroVideo from '../assets/videos/jma/hero.mp4';
import jmaCommercialReel from '../assets/videos/jma/commercial_reel.mp4';
import jmaShortForm from '../assets/videos/jma/short_form_content.mp4';
import jmaShortForm2 from '../assets/videos/jma/short_form_content_2.mp4';
import jmaBrandCampaign from '../assets/images/jma/brand_campaign.png';

// Dynamically discover any photography images uploaded to src/assets/images/jma/photography/
const jmaPhotoGlob = import.meta.glob<{ default: string }>('../assets/images/jma/photography/*.{png,jpg,jpeg,webp,svg}', { eager: true });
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
    description: 'A curated collection of premium automotive photography captured during my time at JMA Autos, showcasing attention to detail, composition, lighting and visual storytelling used for marketing, inventory presentation and brand campaigns.',
    type: 'image',
    image: module.default,
  };
});

export const JmaAutosPage: React.FC = () => {
  const caseStudyData: CaseStudyData = {
    id: 'jma-autos',
    numberTag: '01 // JMA Autos',
    tag: 'Head of Media & Creative Department',
    achievementBadge: '100+ Videos Produced • Creative Direction • Brand Strategy',
    title: 'JMA Autos — Driving Trust Through Visual Storytelling',
    subtitle: 'Driving Trust Through Visual Storytelling',
    shortDescription: 'Transformed the digital presence of an automobile import brand through monthly commercial reels, vehicle walkthroughs, and brand collateral that built remote buyer confidence.',
    categoryTagline: 'Creative Direction • Video Production • Brand Design',
    heroVideoSrc: jmaHeroVideo,
    status: {
      label: 'Completed',
      variant: 'completed',
    },
    metadata: {
      role: 'Head of Media & Creative Department',
      services: 'Creative Direction, Video Production, Graphic Design',
      tools: 'Premiere Pro, DaVinci Resolve, CapCut',
      industryOrType: 'Automotive Import',
    },
    primaryAction: {
      label: 'Watch Featured Reel',
      targetId: 'featured-reel',
    },
    secondaryAction: {
      label: 'View Gallery',
      targetId: 'gallery-section',
    },
    hookText: '“Helping an automobile brand earn trust through cinematic storytelling, thoughtful design and consistent visual communication.”',
    overviewDescription: 'Helped shape the digital presence of an automobile import company by creating compelling visual content, producing commercial videos, designing brand assets and developing social media content that communicated professionalism, trust and quality.',
    roleDetails: [
      {
        title: 'Creative Direction & Media Strategy',
        description: 'Shaped the overall visual tone and media roadmap, ensuring every video and asset reinforced professionalism, vehicle reliability and brand consistency.',
      },
      {
        title: 'Commercial Video Production',
        description: 'Filmed and edited commercial reels and detailed vehicle walkthroughs using Premiere Pro and DaVinci Resolve for digital and social channels.',
      },
      {
        title: 'Brand Assets & Graphic Design',
        description: 'Created digital marketing graphics, promotional materials, and social media content tailored for automobile buyers.',
      },
    ],
    mainReelMedia: {
      type: 'video',
      title: 'Commercial Reel',
      src: jmaCommercialReel,
    },
    gallery: {
      title: 'Selected Work Gallery',
      subtitle: 'Primary Media & Stills',
      mainAssetLabel: 'Featured Commercial Reel',
      assets: [
        {
          number: '01',
          title: 'Commercial Reel',
          category: 'Commercial Video',
          src: jmaCommercialReel,
          type: 'video',
          aspectRatio: 'video',
        },
        {
          number: '02',
          title: 'Brand Campaign',
          category: 'Brand Design',
          src: jmaBrandCampaign,
          type: 'image',
          aspectRatio: '4/3',
        },
        {
          number: '03',
          title: 'Lifestyle Content',
          category: 'Social Media',
          src: jmaShortForm,
          type: 'video',
          aspectRatio: '4/3',
        },
        {
          number: '04',
          title: 'Short-Form Content II',
          category: 'Video Production',
          src: jmaShortForm2,
          type: 'video',
          aspectRatio: '4/3',
        },
      ],
    },
    photographyGallery: {
      title: 'Automotive Photography',
      subtitle: 'A curated collection of premium vehicle photography captured during my time at JMA Autos, highlighting composition, lighting, attention to detail and visual storytelling.',
      category: 'Vehicle Photography',
      description: 'A curated collection of premium automotive photography captured during my time at JMA Autos, showcasing attention to detail, composition, lighting and visual storytelling used for marketing, inventory presentation and brand campaigns.',
      assets: jmaPhotographyAssets,
    },
    galleryCta: {
      heading: 'Want to see more of my work?',
      bodyParagraphs: [
        'This case study showcases selected projects from my time at JMA Autos.',
        'If you’d like to explore more commercial videos, automotive content, behind-the-scenes work, and additional creative projects, you can find them in my portfolio section.',
      ],
      buttonText: 'View More Projects',
      buttonPath: '/cv#portfolio',
    },
    creativeProcessSteps: [
      {
        number: '01',
        title: 'Discovery & Brand Positioning',
        description: 'Analyzed buyer expectations and established a visual direction centered on vehicle condition transparency, craftsmanship and trust.',
      },
      {
        number: '02',
        title: 'Production & Asset Design',
        description: 'Captured high-resolution video footage of inventory and designed responsive graphics with clear, elegant typography.',
      },
      {
        number: '03',
        title: 'Distribution & Refinement',
        description: 'Published targeted social content and commercial reels across digital platforms to build audience engagement.',
      },
    ],
    biggestChallenge: 'Establishing immediate buyer confidence in imported vehicles where customers must trust car quality remotely. This was overcome by producing transparent vehicle walkthroughs, unedited detail shots, and clean commercial reels.',
    reflection: 'Demonstrated how consistent creative direction, cinematic video production, and high visual standards build immediate brand authority and buyer confidence.',
    impactResults: jmaMetrics,
    showImpactResults: true,
    nextProject: {
      number: '02',
      title: 'UX Master Learning Map',
      category: 'UX Design • UI Design • Frontend Development',
      path: '/work/ux-master',
    },
  };

  return <CaseStudyLayout data={caseStudyData} />;
};

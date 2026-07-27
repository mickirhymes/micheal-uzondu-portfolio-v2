import React from 'react';
import { CaseStudyLayout, CaseStudyData } from '../components/CaseStudyLayout';

import uxHomepage from '../assets/images/ux-master/ux_homepage.png';
import uxRoadmap from '../assets/images/ux-master/ux_roadmap.png';
import uxCurriculum from '../assets/images/ux-master/ux_curriculum.png';
import uxProgress from '../assets/images/ux-master/ux_progress.png';
import uxDashboard from '../assets/images/ux-master/ux_dashboard.png';
import uxLogin from '../assets/images/ux-master/ux_master_homepage.png';

const uxMasterData: CaseStudyData = {
  id: 'ux-master',
  numberTag: '02 // UX Master Learning Map',
  tag: 'Creator, Product Designer & Developer',
  achievementBadge: 'Free Access • Interactive Nodes • Figma & React',
  title: 'UX Master Learning Map — Designing a Better Learning Journey',
  subtitle: 'Building an accessible, self-paced learning platform for aspiring UI/UX designers.',
  shortDescription: 'A self-initiated EdTech platform solving resource fragmentation through an interactive learning map that makes foundational UI/UX education freely accessible.',
  categoryTagline: 'Product Design • UI/UX • Frontend Development',
  heroImageSrc: uxHomepage,
  status: {
    label: 'Published Project',
    variant: 'completed',
  },
  metadata: {
    role: 'Project Creator, Product Designer & Frontend Developer',
    services: 'Product Design, UI/UX Design, Curriculum Architecture, Frontend Development',
    tools: 'Figma, React, TypeScript, Tailwind CSS, GitHub, Vercel',
    industryOrType: 'EdTech / Self-Paced Learning Platform',
  },
  mainReelMedia: {
    src: uxHomepage,
    type: 'image',
    title: 'Designing a Better Learning Journey',
  },
  primaryAction: {
    label: 'Explore Platform Gallery',
    targetId: 'gallery-section',
  },
  secondaryAction: {
    label: 'Read Case Study',
    targetId: 'project-overview',
  },
  hookText: '“Making quality UI/UX education more accessible by creating a structured learning experience for complete beginners.”',
  overviewDescription: 'A comprehensive self-initiated learning platform designed to solve resource fragmentation and make foundational UI/UX education freely accessible to aspiring designers worldwide.',
  challengeText: 'Many aspiring UI/UX designers struggle to find a clear learning path, especially when paid courses are beyond their reach. Learning resources are often scattered, making it difficult to know where to begin or what to learn next.',
  goalText: 'Design and build an interactive learning platform that provides a structured, self-paced roadmap for complete beginners while helping me grow as both a designer and frontend developer.',
  roleDetails: [
    {
      title: 'Project Creator & Product Designer',
      description: 'Defined the core product vision, mapped out the learning architecture, created intuitive user flows, and designed accessible interface layouts.',
    },
    {
      title: 'UI/UX Designer',
      description: 'Crafted a clean, high-contrast visual design system, responsive module cards, navigation structures, and progress visualization states.',
    },
    {
      title: 'Frontend Developer (Learning)',
      description: 'Built the interactive web application using React, TypeScript, and Tailwind CSS, managed version control with GitHub, and deployed on Vercel.',
    },
  ],
  whatIBuilt: [
    'Designed the complete learning experience.',
    'Created a structured UI/UX curriculum.',
    'Built an interactive web application.',
    'Developed user flows and interface layouts.',
    'Integrated GitHub into my development workflow.',
    'Deployed the application using Vercel.',
  ],
  whyIBuiltIt: 'While learning UI/UX myself, I realised how difficult it was to find one clear roadmap that connected everything together. I also knew there were many people like me who wanted to learn but couldn\'t afford expensive courses. So I decided to build the resource I wished I had when I started.',
  gallery: {
    title: 'Application Gallery & Interface Screenshots',
    subtitle: 'Interactive Platform Screenshots & Architecture Diagrams',
    mainAssetLabel: 'UX Master Learning Map Application Interface',
    assets: [
      {
        number: '01',
        title: 'Homepage & Interactive Level Map',
        category: 'Interface Design',
        src: uxHomepage,
        image: uxHomepage,
      },
      {
        number: '02',
        title: 'Learning Roadmap & Curriculum Nodes',
        category: 'Interactive Map',
        src: uxRoadmap,
        image: uxRoadmap,
      },
      {
        number: '03',
        title: 'Curriculum & Module Architecture',
        category: 'Curriculum',
        src: uxCurriculum,
        image: uxCurriculum,
      },
      {
        number: '04',
        title: 'Progress Tracker & Analytics',
        category: 'User State',
        src: uxProgress,
        image: uxProgress,
      },
      {
        number: '05',
        title: 'Dashboard Overview',
        category: 'Dashboard',
        src: uxDashboard,
        image: uxDashboard,
      },
      {
        number: '06',
        title: 'Authentication & Login',
        category: 'User Auth',
        src: uxLogin,
        image: uxLogin,
      },
    ],
  },
  creativeProcessSteps: [
    {
      number: '01',
      title: 'Curriculum & Roadmap Architecture',
      description: 'Organized core UI/UX design concepts into progressive, bite-sized learning modules that build upon each other logically from beginner fundamentals to advanced implementation.',
    },
    {
      number: '02',
      title: 'Interface Design & Prototyping',
      description: 'Developed an uncluttered, accessible UI with high readability, responsive module cards, intuitive progress indicators, and frictionless navigation.',
    },
    {
      number: '03',
      title: 'Frontend Development & Deployment',
      description: 'Translated design specifications into production React and TypeScript code, established a clean GitHub workflow, and deployed the live app on Vercel.',
    },
  ],
  challengeTitle: 'Implementing User Authentication & State Persistence',
  biggestChallenge: 'Implementing Google Authentication so users could securely sign in and save their learning progress.',
  whatILearned: [
    'Product thinking',
    'Frontend development',
    'GitHub workflow',
    'Vercel deployment',
    'Building confidence through self-learning',
  ],
  reflection: 'Building and deploying a real product without formal mentorship reinforced my belief that curiosity, consistency and continuous learning are some of the most valuable skills a creative professional can develop.',
  nextProject: {
    number: '03',
    title: 'Personal Brand',
    category: 'Creative Direction • Storytelling • Content Creation',
    path: '/work/personal-brand',
  },
};

export const UxMasterPage: React.FC = () => {
  return <CaseStudyLayout data={uxMasterData} />;
};

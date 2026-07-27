import React, { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

interface RouteSeo {
  title: string;
  description?: string;
  canonicalPath?: string;
}

const SEO_MAP: Record<string, RouteSeo> = {
  '/': {
    title: 'Micheal Uzondu | Portfolio',
    description:
      'Multimedia Creative specializing in video production, graphic design, UX design, content strategy, social media management, automotive photography and brand storytelling.',
    canonicalPath: '/',
  },
  '/work': {
    title: 'Selected Work | Micheal Uzondu',
    description:
      'Explore featured creative projects, video production, graphic design, UX case studies and marketing campaigns by Micheal Uzondu.',
    canonicalPath: '/work',
  },
  '/about': {
    title: 'About | Micheal Uzondu',
    description:
      'Learn more about Micheal Uzondu — Multimedia Creative & Digital Marketing Professional with expertise in visual storytelling, strategy and production.',
    canonicalPath: '/about',
  },
  '/resume': {
    title: 'Resume & CV | Micheal Uzondu',
    description:
      'View professional background, technical experience, software competencies, key achievements and education of Micheal Uzondu.',
    canonicalPath: '/resume',
  },
  '/cv': {
    title: 'Resume & CV | Micheal Uzondu',
    description:
      'View professional background, technical experience, software competencies, key achievements and education of Micheal Uzondu.',
    canonicalPath: '/resume',
  },
  '/contact': {
    title: 'Contact | Micheal Uzondu',
    description:
      "Get in touch with Micheal Uzondu for video production, creative direction, graphic design, UX design and digital marketing collaborations.",
    canonicalPath: '/contact',
  },
  '/work/jma-autos': {
    title: 'JMA Autos Case Study | Micheal Uzondu',
    description:
      'End-to-end multimedia branding, video production, automotive photography and content strategy for JMA Autos.',
    canonicalPath: '/work/jma-autos',
  },
  '/projects/jma-autos': {
    title: 'JMA Autos Case Study | Micheal Uzondu',
    description:
      'End-to-end multimedia branding, video production, automotive photography and content strategy for JMA Autos.',
    canonicalPath: '/work/jma-autos',
  },
  '/work/ux-master': {
    title: 'UX Master Learning Map | Micheal Uzondu',
    description:
      'Interactive UX design roadmap and learning system transforming complex product design concepts into structured visual guides.',
    canonicalPath: '/work/ux-master',
  },
  '/projects/ux-master': {
    title: 'UX Master Learning Map | Micheal Uzondu',
    description:
      'Interactive UX design roadmap and learning system transforming complex product design concepts into structured visual guides.',
    canonicalPath: '/work/ux-master',
  },
  '/work/personal-brand': {
    title: 'Personal Brand Identity System | Micheal Uzondu',
    description:
      'A cohesive brand identity, typography hierarchy, design system and editorial portfolio framework for Micheal Uzondu.',
    canonicalPath: '/work/personal-brand',
  },
  '/projects/personal-brand': {
    title: 'Personal Brand Identity System | Micheal Uzondu',
    description:
      'A cohesive brand identity, typography hierarchy, design system and editorial portfolio framework for Micheal Uzondu.',
    canonicalPath: '/work/personal-brand',
  },
};

export const SeoManager: React.FC = () => {
  const location = useLocation();

  useEffect(() => {
    const seo = SEO_MAP[location.pathname] || SEO_MAP['/'];

    // Update Browser Tab Title
    document.title = seo.title;

    // Update Meta Description
    let metaDescription = document.querySelector('meta[name="description"]');
    if (!metaDescription) {
      metaDescription = document.createElement('meta');
      metaDescription.setAttribute('name', 'description');
      document.head.appendChild(metaDescription);
    }
    if (seo.description) {
      metaDescription.setAttribute('content', seo.description);
    }

    // Update OpenGraph Title & Description
    const ogTitle = document.querySelector('meta[property="og:title"]');
    if (ogTitle) ogTitle.setAttribute('content', seo.title);

    const ogDesc = document.querySelector('meta[property="og:description"]');
    if (ogDesc && seo.description) ogDesc.setAttribute('content', seo.description);

    // Update Canonical URL
    let canonicalLink = document.querySelector('link[rel="canonical"]');
    if (!canonicalLink) {
      canonicalLink = document.createElement('link');
      canonicalLink.setAttribute('rel', 'canonical');
      document.head.appendChild(canonicalLink);
    }
    const targetPath = seo.canonicalPath || location.pathname;
    canonicalLink.setAttribute('href', `https://michealuzondu.com${targetPath}`);
  }, [location]);

  return null;
};

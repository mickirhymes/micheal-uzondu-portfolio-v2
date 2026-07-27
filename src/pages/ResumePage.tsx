import React from 'react';
import { motion } from 'motion/react';
import { Mail, Phone, Linkedin, MapPin, Download, GraduationCap, Award, ArrowRight, ExternalLink } from 'lucide-react';
import { Link } from 'react-router-dom';
import resumePdf from '../assets/documents/resume.pdf';

export const ResumePage: React.FC = () => {
  return (
    <div className="w-full min-h-screen bg-white text-[#1D1D1F] pt-28 md:pt-36 pb-24 px-6 sm:px-12 md:px-16 lg:px-24 selection:bg-[#1D1D1F] selection:text-white">
      <div className="max-w-4xl mx-auto">
        {/* Header Section */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="mb-16 border-b border-[#E5E5E7] pb-12"
        >
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-8">
            <div>
              <div className="flex items-center gap-2 mb-4">
                <span className="px-3.5 py-1.5 rounded-full bg-[#1D1D1F] text-white text-xs font-mono uppercase tracking-widest">
                  CV
                </span>
                <span className="text-xs font-mono uppercase tracking-widest text-[#86868B]">
                  // Curriculum Vitae
                </span>
              </div>

              <h1 className="text-4xl sm:text-5xl md:text-6xl font-medium tracking-tight text-[#1D1D1F] leading-[1.08] mb-3 uppercase">
                MICHEAL UZONDU
              </h1>

              <p className="text-lg sm:text-xl text-[#1D1D1F] font-normal tracking-tight mb-2">
                Video Editor • Content Creator • Social Media Manager
              </p>

              <div className="flex items-center gap-1.5 text-sm text-[#86868B]">
                <MapPin className="w-4 h-4 text-[#86868B]" />
                <span>Lagos, Nigeria</span>
              </div>
            </div>

            <a
              href={resumePdf}
              download="Micheal_Uzondu_CV.pdf"
              className="inline-flex items-center gap-2.5 px-6 py-3 bg-[#1D1D1F] text-white text-xs font-mono uppercase tracking-wider font-semibold rounded-full hover:bg-black transition-all shrink-0 cursor-pointer self-start md:self-end"
            >
              <Download className="w-4 h-4 text-white/80" />
              <span>Download CV</span>
            </a>
          </div>

          {/* Minimal, Clean & Premium Contact Information Row */}
          <div className="pt-6 border-t border-[#F0F0F2] flex flex-wrap items-center gap-x-8 gap-y-3 text-xs sm:text-sm text-[#515154]">
            <a
              href="mailto:uzondumicheal11@gmail.com"
              className="inline-flex items-center gap-2 text-[#515154] hover:text-[#1D1D1F] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1D1D1F] rounded"
            >
              <Mail className="w-4 h-4 text-[#86868B]" />
              <span>uzondumicheal11@gmail.com</span>
            </a>

            <a
              href="tel:+2349164275365"
              className="inline-flex items-center gap-2 text-[#515154] hover:text-[#1D1D1F] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1D1D1F] rounded"
            >
              <Phone className="w-4 h-4 text-[#86868B]" />
              <span>+234 916 427 5365</span>
            </a>

            <a
              href="https://linkedin.com/in/micheal-uzondu-800b37295"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-[#515154] hover:text-[#1D1D1F] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1D1D1F] rounded"
            >
              <Linkedin className="w-4 h-4 text-[#86868B]" />
              <span>linkedin.com/in/micheal-uzondu-800b37295</span>
            </a>
          </div>
        </motion.div>

        {/* Portfolio & Additional Work Section */}
        <motion.section
          id="portfolio"
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.05, ease: [0.16, 1, 0.3, 1] }}
          className="space-y-6 mb-16 scroll-mt-28"
        >
          <div className="flex items-center gap-3 pb-2 border-b border-[#E5E5E7]">
            <h2 className="text-sm font-semibold tracking-tight text-[#1D1D1F] uppercase font-mono">
              Portfolio & Additional Work
            </h2>
          </div>

          <div className="p-8 sm:p-10 bg-[#FAFAFC] border border-[#E5E5E7] rounded-2xl space-y-6 hover:border-[#D2D2D7] transition-all">
            <div className="space-y-4 text-base sm:text-lg text-[#333336] font-normal leading-relaxed tracking-tight max-w-3xl">
              <p>
                This folder contains a selection of my creative work, including commercial videos, branding projects, UI/UX case studies, photography, motion graphics, and other projects.
              </p>
              <p className="text-sm sm:text-base text-[#86868B]">
                Please note that this is only a curated selection of my work and does not include every project I've completed.
              </p>
            </div>

            <div className="pt-2">
              <a
                href="https://drive.google.com/drive/folders/1ePsUwlIC0xhV8T0G-102PG3JcQXyarqs?usp=share_link"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2.5 px-6 py-3.5 bg-[#1D1D1F] text-white text-xs font-mono uppercase tracking-wider font-semibold rounded-full hover:bg-black active:scale-[0.98] transition-all cursor-pointer shadow-sm group"
              >
                <span>Open Portfolio Folder</span>
                <ExternalLink className="w-4 h-4 text-white/80 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
              </a>
            </div>
          </div>
        </motion.section>

        {/* Professional Summary Section */}
        <motion.section
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
          className="space-y-6 mb-16"
        >
          <div className="flex items-center gap-3 pb-2 border-b border-[#E5E5E7]">
            <h2 className="text-sm font-semibold tracking-tight text-[#1D1D1F] uppercase font-mono">
              Professional Summary
            </h2>
          </div>

          <div className="space-y-5 text-base sm:text-lg text-[#333336] font-normal leading-relaxed tracking-tight max-w-3xl">
            <p>
              Creative multimedia professional with 3+ years of experience in videography, video editing, and social media content creation (2023–Present), backed by nearly 4 years of prior experience in customer service and sales (2018–2021).
            </p>
            <p>
              Skilled in producing and color grading video content using Adobe Premiere Pro, Final Cut Pro, DaVinci Resolve and CapCut, while also creating social media and marketing graphics using Adobe Photoshop, Adobe Illustrator and Canva.
            </p>
            <p>
              Experienced in collaborating with creative and marketing teams to plan content, increase social media engagement and strengthen brand awareness.
            </p>
            <p>
              Combines strong storytelling instincts with reliable delivery and client-facing professionalism.
            </p>
          </div>
        </motion.section>

        {/* Core Skills Section */}
        <motion.section
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
          className="space-y-8 mb-16"
        >
          <div className="flex items-center gap-3 pb-2 border-b border-[#E5E5E7]">
            <h2 className="text-sm font-semibold tracking-tight text-[#1D1D1F] uppercase font-mono">
              Core Skills
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Category 01 */}
            <div className="p-6 sm:p-8 bg-[#FAFAFC] border border-[#E5E5E7] rounded-2xl flex flex-col justify-between space-y-4 hover:border-[#D2D2D7] transition-all">
              <div>
                <div className="text-xs font-mono uppercase tracking-widest text-[#86868B] mb-2">
                  01 // Production
                </div>
                <h3 className="text-lg font-medium text-[#1D1D1F] tracking-tight mb-4">
                  Video Production & Editing
                </h3>
                <ul className="space-y-2.5 text-sm text-[#515154] leading-normal">
                  <li className="flex items-start gap-2.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#1D1D1F] mt-2 shrink-0" />
                    <span>Videography & Camera Operation</span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#1D1D1F] mt-2 shrink-0" />
                    <span>Video Editing (Adobe Premiere Pro, Final Cut Pro, CapCut)</span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#1D1D1F] mt-2 shrink-0" />
                    <span>Color Grading (DaVinci Resolve)</span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#1D1D1F] mt-2 shrink-0" />
                    <span>Lighting & Audio / Sound Setup</span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#1D1D1F] mt-2 shrink-0" />
                    <span>Short-Form Content Creation (Reels, TikTok, YouTube Shorts)</span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#1D1D1F] mt-2 shrink-0" />
                    <span>Storytelling & Creative Concept Development</span>
                  </li>
                </ul>
              </div>
            </div>

            {/* Category 02 */}
            <div className="p-6 sm:p-8 bg-[#FAFAFC] border border-[#E5E5E7] rounded-2xl flex flex-col justify-between space-y-4 hover:border-[#D2D2D7] transition-all">
              <div>
                <div className="text-xs font-mono uppercase tracking-widest text-[#86868B] mb-2">
                  02 // Design
                </div>
                <h3 className="text-lg font-medium text-[#1D1D1F] tracking-tight mb-4">
                  Graphic Design & Creative Software
                </h3>
                <ul className="space-y-2.5 text-sm text-[#515154] leading-normal">
                  <li className="flex items-start gap-2.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#1D1D1F] mt-2 shrink-0" />
                    <span>Adobe Photoshop, Illustrator & Acrobat</span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#1D1D1F] mt-2 shrink-0" />
                    <span>Canva</span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#1D1D1F] mt-2 shrink-0" />
                    <span>Social Media Graphics & Brand Visual Content</span>
                  </li>
                </ul>
              </div>
            </div>

            {/* Category 03 */}
            <div className="p-6 sm:p-8 bg-[#FAFAFC] border border-[#E5E5E7] rounded-2xl flex flex-col justify-between space-y-4 hover:border-[#D2D2D7] transition-all">
              <div>
                <div className="text-xs font-mono uppercase tracking-widest text-[#86868B] mb-2">
                  03 // Marketing
                </div>
                <h3 className="text-lg font-medium text-[#1D1D1F] tracking-tight mb-4">
                  Social Media & Digital Marketing
                </h3>
                <ul className="space-y-2.5 text-sm text-[#515154] leading-normal">
                  <li className="flex items-start gap-2.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#1D1D1F] mt-2 shrink-0" />
                    <span>Social Media Content Creation & Management (Instagram, TikTok, YouTube)</span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#1D1D1F] mt-2 shrink-0" />
                    <span>Content Planning & Scheduling</span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#1D1D1F] mt-2 shrink-0" />
                    <span>Community Management & Audience Engagement</span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#1D1D1F] mt-2 shrink-0" />
                    <span>Brand Awareness Campaigns</span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#1D1D1F] mt-2 shrink-0" />
                    <span>Content Strategy</span>
                  </li>
                </ul>
              </div>
            </div>

            {/* Category 04 */}
            <div className="p-6 sm:p-8 bg-[#FAFAFC] border border-[#E5E5E7] rounded-2xl flex flex-col justify-between space-y-4 hover:border-[#D2D2D7] transition-all">
              <div>
                <div className="text-xs font-mono uppercase tracking-widest text-[#86868B] mb-2">
                  04 // Client Experience
                </div>
                <h3 className="text-lg font-medium text-[#1D1D1F] tracking-tight mb-4">
                  Sales & Client Relations
                </h3>
                <ul className="space-y-2.5 text-sm text-[#515154] leading-normal">
                  <li className="flex items-start gap-2.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#1D1D1F] mt-2 shrink-0" />
                    <span>Customer Service & Client Relationship Management</span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#1D1D1F] mt-2 shrink-0" />
                    <span>Multi-Channel Support (Phone, Email, Chat)</span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#1D1D1F] mt-2 shrink-0" />
                    <span>Sales Target Achievement & Territory Management</span>
                  </li>
                </ul>
              </div>
            </div>

            {/* Category 05 - Spans 2 cols on md+ if odd number, or sits cleanly */}
            <div className="p-6 sm:p-8 bg-[#FAFAFC] border border-[#E5E5E7] rounded-2xl flex flex-col justify-between space-y-4 hover:border-[#D2D2D7] transition-all md:col-span-2">
              <div>
                <div className="text-xs font-mono uppercase tracking-widest text-[#86868B] mb-2">
                  05 // Administration
                </div>
                <h3 className="text-lg font-medium text-[#1D1D1F] tracking-tight mb-4">
                  Productivity & Administration
                </h3>
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-2.5 text-sm text-[#515154] leading-normal">
                  <li className="flex items-start gap-2.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#1D1D1F] mt-2 shrink-0" />
                    <span>Microsoft Office Suite (Word, Excel, PowerPoint, Outlook)</span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#1D1D1F] mt-2 shrink-0" />
                    <span>Data Entry, Reporting & Record-Keeping</span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#1D1D1F] mt-2 shrink-0" />
                    <span>Inventory Management (FIFO/FEFO)</span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#1D1D1F] mt-2 shrink-0" />
                    <span>Office Administration & Documentation</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </motion.section>
        {/* Professional Experience Section */}
        <motion.section
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
          className="space-y-8 mb-16"
        >
          <div className="flex items-center gap-3 pb-2 border-b border-[#E5E5E7]">
            <h2 className="text-sm font-semibold tracking-tight text-[#1D1D1F] uppercase font-mono">
              Professional Experience
            </h2>
          </div>

          <div className="space-y-8">
            {/* ROLE 01 - Featured Current Role */}
            <div className="relative p-8 sm:p-10 bg-[#FAFAFC] border-2 border-[#1D1D1F] rounded-2xl space-y-6 shadow-sm hover:shadow-md transition-all">
              <div className="flex flex-wrap items-start justify-between gap-4 border-b border-[#E5E5E7] pb-6">
                <div>
                  <div className="inline-flex items-center gap-2 px-3 py-1 bg-[#1D1D1F] text-white text-[11px] font-mono uppercase tracking-widest rounded-full mb-3">
                    <span>Featured Position</span>
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                  </div>
                  <h3 className="text-2xl sm:text-3xl font-medium text-[#1D1D1F] tracking-tight mb-2">
                    Head of Media and Creative Department
                  </h3>
                  <div className="text-base sm:text-lg font-medium text-[#333336]">
                    JMA Integrated Services Limited (JMA Autos)
                  </div>
                </div>

                <div className="text-right sm:text-right shrink-0 font-mono text-xs sm:text-sm text-[#86868B]">
                  <div className="font-semibold text-[#1D1D1F]">2024 – Present</div>
                  <div>Lagos, Nigeria</div>
                </div>
              </div>

              <ul className="space-y-3 text-sm sm:text-base text-[#333336] leading-relaxed">
                <li className="flex items-start gap-3">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#1D1D1F] mt-2.5 shrink-0" />
                  <span>Shoot and edit an average of 9–13 videos per month, including product showcases, vehicle reviews, in-house content and branded campaigns for social media.</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#1D1D1F] mt-2.5 shrink-0" />
                  <span>Complete approximately 6 major photography sets monthly covering vehicle inventory, documentation and executive/lifestyle content.</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#1D1D1F] mt-2.5 shrink-0" />
                  <span>Design 4–6 promotional graphics and marketing flyers each month for product launches, seasonal campaigns and brand-awareness initiatives.</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#1D1D1F] mt-2.5 shrink-0" />
                  <span>Produce ongoing branded content series including CEO lifestyle content, the "We're Back JMA" campaign and the "More Than A Ride" podcast.</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#1D1D1F] mt-2.5 shrink-0" />
                  <span>Collaborate with the creative and marketing team to develop shared content calendars and campaign scripts while maintaining excellent content consistency and supporting brand visibility.</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#1D1D1F] mt-2.5 shrink-0" />
                  <span>Support marketing and sales operations by preparing customer-facing documentation and visual assets.</span>
                </li>
              </ul>
            </div>

            {/* ROLE 02 */}
            <div className="p-6 sm:p-8 bg-[#FAFAFC] border border-[#E5E5E7] rounded-2xl space-y-5 hover:border-[#D2D2D7] transition-all">
              <div className="flex flex-wrap items-start justify-between gap-4 border-b border-[#E5E5E7] pb-5">
                <div>
                  <div className="text-xs font-mono uppercase tracking-widest text-[#86868B] mb-1">
                    02 // Role
                  </div>
                  <h3 className="text-xl sm:text-2xl font-medium text-[#1D1D1F] tracking-tight mb-1">
                    Videographer / Video Editor / Graphic Designer (Part-Time)
                  </h3>
                  <div className="text-base font-medium text-[#515154]">
                    Covenant Nation
                  </div>
                </div>

                <div className="text-right shrink-0 font-mono text-xs sm:text-sm text-[#86868B]">
                  <div className="font-semibold text-[#1D1D1F]">2023 – Present</div>
                  <div>Lagos, Nigeria</div>
                </div>
              </div>

              <ul className="space-y-2.5 text-sm sm:text-base text-[#515154] leading-relaxed">
                <li className="flex items-start gap-3">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#86868B] mt-2.5 shrink-0" />
                  <span>Plan, shoot and edit weekly Sunday live-service productions and weekday event coverage.</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#86868B] mt-2.5 shrink-0" />
                  <span>Operate camera equipment while managing lighting and audio setup for live and recorded productions.</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#86868B] mt-2.5 shrink-0" />
                  <span>Edit video content using Adobe Premiere Pro, Final Cut Pro and CapCut, including colour grading in DaVinci Resolve.</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#86868B] mt-2.5 shrink-0" />
                  <span>Produce short-form highlight videos and reels for social media engagement.</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#86868B] mt-2.5 shrink-0" />
                  <span>Collaborate with the media team to ensure timely delivery of high-quality creative content.</span>
                </li>
              </ul>
            </div>

            {/* ROLE 03 */}
            <div className="p-6 sm:p-8 bg-[#FAFAFC] border border-[#E5E5E7] rounded-2xl space-y-5 hover:border-[#D2D2D7] transition-all">
              <div className="flex flex-wrap items-start justify-between gap-4 border-b border-[#E5E5E7] pb-5">
                <div>
                  <div className="text-xs font-mono uppercase tracking-widest text-[#86868B] mb-1">
                    03 // Role
                  </div>
                  <h3 className="text-xl sm:text-2xl font-medium text-[#1D1D1F] tracking-tight mb-1">
                    Founder & Catering Lead
                  </h3>
                  <div className="text-base font-medium text-[#515154]">
                    Chow Plug
                  </div>
                </div>

                <div className="text-right shrink-0 font-mono text-xs sm:text-sm text-[#86868B]">
                  <div className="font-semibold text-[#1D1D1F]">2022 – Present (Part-Time)</div>
                  <div>Lagos, Nigeria</div>
                </div>
              </div>

              <ul className="space-y-2.5 text-sm sm:text-base text-[#515154] leading-relaxed">
                <li className="flex items-start gap-3">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#86868B] mt-2.5 shrink-0" />
                  <span>Founded and managed Chow Plug, a food brand specializing in freshly prepared meals and catering services.</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#86868B] mt-2.5 shrink-0" />
                  <span>Previously operated a walk-in food outlet serving jollof rice, fried rice, chicken and chips, shawarma, coleslaw, small chops and other freshly prepared meals.</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#86868B] mt-2.5 shrink-0" />
                  <span>Managed customer orders, food preparation, inventory and day-to-day business operations.</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#86868B] mt-2.5 shrink-0" />
                  <span>Currently focus on catering for events, private functions and bulk food orders while working full-time in media and creative production.</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#86868B] mt-2.5 shrink-0" />
                  <span>Built strong customer relationships through quality service, consistency and timely delivery.</span>
                </li>
              </ul>
            </div>

            {/* ROLE 04 */}
            <div className="p-6 sm:p-8 bg-[#FAFAFC] border border-[#E5E5E7] rounded-2xl space-y-5 hover:border-[#D2D2D7] transition-all">
              <div className="flex flex-wrap items-start justify-between gap-4 border-b border-[#E5E5E7] pb-5">
                <div>
                  <div className="text-xs font-mono uppercase tracking-widest text-[#86868B] mb-1">
                    04 // Role
                  </div>
                  <h3 className="text-xl sm:text-2xl font-medium text-[#1D1D1F] tracking-tight mb-1">
                    Head Chef & Sales Manager (Part-Time)
                  </h3>
                  <div className="text-base font-medium text-[#515154]">
                    Asin Yang
                  </div>
                </div>

                <div className="text-right shrink-0 font-mono text-xs sm:text-sm text-[#86868B]">
                  <div className="font-semibold text-[#1D1D1F]">Nov 2021 – Aug 2022</div>
                  <div>Lagos, Nigeria</div>
                </div>
              </div>

              <ul className="space-y-2.5 text-sm sm:text-base text-[#515154] leading-relaxed">
                <li className="flex items-start gap-3">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#86868B] mt-2.5 shrink-0" />
                  <span>Promoted food products while providing culinary support, cooking guidance and menu-planning advice.</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#86868B] mt-2.5 shrink-0" />
                  <span>Consistently achieved assigned sales targets while managing a sales territory and tracking performance.</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#86868B] mt-2.5 shrink-0" />
                  <span>Maintained accurate customer records and submitted regular sales reports.</span>
                </li>
              </ul>
            </div>

            {/* ROLE 05 */}
            <div className="p-6 sm:p-8 bg-[#FAFAFC] border border-[#E5E5E7] rounded-2xl space-y-5 hover:border-[#D2D2D7] transition-all">
              <div className="flex flex-wrap items-start justify-between gap-4 border-b border-[#E5E5E7] pb-5">
                <div>
                  <div className="text-xs font-mono uppercase tracking-widest text-[#86868B] mb-1">
                    05 // Role
                  </div>
                  <h3 className="text-xl sm:text-2xl font-medium text-[#1D1D1F] tracking-tight mb-1">
                    Customer Care Representative
                  </h3>
                  <div className="text-base font-medium text-[#515154]">
                    Exclusive Mansion
                  </div>
                </div>

                <div className="text-right shrink-0 font-mono text-xs sm:text-sm text-[#86868B]">
                  <div className="font-semibold text-[#1D1D1F]">January 2018 – November 2021</div>
                  <div>Lagos, Nigeria</div>
                </div>
              </div>

              <ul className="space-y-2.5 text-sm sm:text-base text-[#515154] leading-relaxed">
                <li className="flex items-start gap-3">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#86868B] mt-2.5 shrink-0" />
                  <span>Responded to customer enquiries through calls, emails, chats and messaging platforms while maintaining a professional and courteous approach.</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#86868B] mt-2.5 shrink-0" />
                  <span>Resolved customer complaints promptly and empathetically, contributing to strong customer satisfaction.</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#86868B] mt-2.5 shrink-0" />
                  <span>Maintained accurate records, performed data entry, generated reports and collaborated effectively with team members.</span>
                </li>
              </ul>
            </div>
          </div>
        </motion.section>

        {/* Education Section */}
        <motion.section
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4, ease: [0.16, 1, 0.3, 1] }}
          className="space-y-8 mb-16"
        >
          <div className="flex items-center gap-3 pb-2 border-b border-[#E5E5E7]">
            <h2 className="text-sm font-semibold tracking-tight text-[#1D1D1F] uppercase font-mono">
              Education
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="p-6 sm:p-8 bg-[#FAFAFC] border border-[#E5E5E7] rounded-2xl flex flex-col justify-between space-y-4 hover:border-[#D2D2D7] transition-all">
              <div>
                <div className="flex items-center justify-between gap-2 mb-3">
                  <span className="text-xs font-mono uppercase tracking-widest text-[#86868B]">
                    Tertiary Education
                  </span>
                  <span className="font-mono text-xs font-semibold text-[#1D1D1F]">
                    2021 – 2024
                  </span>
                </div>
                <h3 className="text-xl font-medium text-[#1D1D1F] tracking-tight mb-1">
                  Ogun State Polytechnic
                </h3>
                <p className="text-base text-[#515154] font-normal">
                  Business Administration
                </p>
              </div>
            </div>

            <div className="p-6 sm:p-8 bg-[#FAFAFC] border border-[#E5E5E7] rounded-2xl flex flex-col justify-between space-y-4 hover:border-[#D2D2D7] transition-all">
              <div>
                <div className="flex items-center justify-between gap-2 mb-3">
                  <span className="text-xs font-mono uppercase tracking-widest text-[#86868B]">
                    Secondary Education
                  </span>
                </div>
                <h3 className="text-xl font-medium text-[#1D1D1F] tracking-tight mb-1">
                  Birchfreeman High School
                </h3>
                <p className="text-base text-[#515154] font-normal">
                  S.S.C.E. (WAEC)
                </p>
              </div>
            </div>
          </div>
        </motion.section>

        {/* Certifications & Professional Development Section */}
        <motion.section
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.5, ease: [0.16, 1, 0.3, 1] }}
          className="space-y-8 mb-20"
        >
          <div className="flex items-center gap-3 pb-2 border-b border-[#E5E5E7]">
            <h2 className="text-sm font-semibold tracking-tight text-[#1D1D1F] uppercase font-mono">
              Certifications & Professional Development
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6">
            <div className="p-6 bg-[#FAFAFC] border border-[#E5E5E7] rounded-2xl space-y-3 hover:border-[#D2D2D7] transition-all flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between gap-2 text-xs font-mono text-[#86868B] mb-2">
                  <span className="uppercase tracking-wider">Coursera</span>
                  <span className="font-semibold text-[#1D1D1F]">2025</span>
                </div>
                <h3 className="text-base font-medium text-[#1D1D1F] leading-snug">
                  Canva Design Essentials
                </h3>
              </div>
            </div>

            <div className="p-6 bg-[#FAFAFC] border border-[#E5E5E7] rounded-2xl space-y-3 hover:border-[#D2D2D7] transition-all flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between gap-2 text-xs font-mono text-[#86868B] mb-2">
                  <span className="uppercase tracking-wider">Coursera</span>
                  <span className="font-semibold text-[#1D1D1F]">2025</span>
                </div>
                <h3 className="text-base font-medium text-[#1D1D1F] leading-snug">
                  Creative Design Tools: Adobe Photoshop, Illustrator & Acrobat
                </h3>
              </div>
            </div>

            <div className="p-6 bg-[#FAFAFC] border border-[#E5E5E7] rounded-2xl space-y-3 hover:border-[#D2D2D7] transition-all flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between gap-2 text-xs font-mono text-[#86868B] mb-2">
                  <span className="uppercase tracking-wider">Coursera</span>
                  <span className="font-semibold text-[#1D1D1F]">2025</span>
                </div>
                <h3 className="text-base font-medium text-[#1D1D1F] leading-snug">
                  DaVinci Resolve 19 Masterclass
                </h3>
              </div>
            </div>

            <div className="p-6 bg-[#FAFAFC] border border-[#E5E5E7] rounded-2xl space-y-3 hover:border-[#D2D2D7] transition-all flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between gap-2 text-xs font-mono text-[#86868B] mb-2">
                  <span className="uppercase tracking-wider">TREV</span>
                  <span className="font-semibold text-[#1D1D1F]">2026</span>
                </div>
                <h3 className="text-base font-medium text-[#1D1D1F] leading-snug">
                  Master Your AI — AI Literacy Course
                </h3>
                <p className="text-xs text-[#6E6E73] mt-1.5 leading-relaxed">
                  (AI Fundamentals, Prompt Engineering, Content Creation & Tool Integration)
                </p>
              </div>
            </div>

            <div className="p-6 bg-[#FAFAFC] border border-[#E5E5E7] rounded-2xl space-y-3 hover:border-[#D2D2D7] transition-all flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between gap-2 text-xs font-mono text-[#86868B] mb-2">
                  <span className="uppercase tracking-wider">Maritime Organisation of Nigeria</span>
                  <span className="font-semibold text-[#1D1D1F]">2020</span>
                </div>
                <h3 className="text-base font-medium text-[#1D1D1F] leading-snug">
                  Certificate of Competency and Proficiency
                </h3>
              </div>
            </div>

            <div className="p-6 bg-[#FAFAFC] border border-[#E5E5E7] rounded-2xl space-y-3 hover:border-[#D2D2D7] transition-all flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between gap-2 text-xs font-mono text-[#86868B] mb-2">
                  <span className="uppercase tracking-wider">Maritime Organisation of Nigeria</span>
                </div>
                <h3 className="text-base font-medium text-[#1D1D1F] leading-snug">
                  Member
                </h3>
              </div>
            </div>
          </div>
        </motion.section>

        {/* Closing Call to Action Section */}
        <motion.section
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="p-8 sm:p-12 md:p-16 rounded-3xl bg-[#1D1D1F] text-white space-y-8 relative overflow-hidden"
        >
          <div className="max-w-2xl space-y-4">
            <span className="px-3 py-1 rounded-full bg-white/10 text-white/80 text-xs font-mono uppercase tracking-widest inline-block">
              // Get In Touch
            </span>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-medium tracking-tight leading-[1.1]">
              Let's Build Something Meaningful Together.
            </h2>
            <p className="text-base sm:text-lg text-[#A1A1A6] font-normal leading-relaxed">
              Whether you're looking for a creative partner, a video editor, a content strategist or someone who enjoys solving problems through creativity and technology, I'd love to hear from you.
            </p>
            <p className="text-sm sm:text-base text-white/90 font-medium">
              Every great collaboration starts with a conversation.
            </p>
          </div>

          <div className="pt-4 flex flex-wrap items-center gap-4">
            <Link
              to="/contact"
              className="inline-flex items-center gap-2.5 px-8 py-4 bg-white text-[#1D1D1F] text-xs font-mono uppercase tracking-wider font-semibold rounded-full hover:bg-[#F2F2F7] transition-all group"
            >
              <span>Start a Conversation</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </Link>

            <a
              href={resumePdf}
              download="Micheal_Uzondu_CV.pdf"
              className="inline-flex items-center gap-2.5 px-8 py-4 bg-white/10 text-white border border-white/20 text-xs font-mono uppercase tracking-wider font-semibold rounded-full hover:bg-white/20 transition-all cursor-pointer"
            >
              <Download className="w-4 h-4 text-white/80" />
              <span>Download CV</span>
            </a>
          </div>
        </motion.section>
      </div>
    </div>
  );
};



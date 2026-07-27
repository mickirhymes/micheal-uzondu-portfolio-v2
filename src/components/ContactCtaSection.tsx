import React from 'react';
import { motion } from 'motion/react';
import { Link } from 'react-router-dom';
import {
  ArrowUpRight,
  Mail,
  Phone,
  Linkedin,
  Instagram,
  FileText,
  ExternalLink,
  Sparkles,
  MessageCircle,
} from 'lucide-react';

export const ContactCtaSection: React.FC = () => {
  return (
    <section className="w-full bg-[#1D1D1F] text-white py-24 md:py-32 px-6 sm:px-12 md:px-16 lg:px-24 selection:bg-white selection:text-black border-t border-white/10 relative overflow-hidden">
      <div className="max-w-7xl mx-auto">
        {/* Top Eyebrow & Title Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-end mb-12 md:mb-16 pb-12 border-b border-white/10">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-8"
          >
            <span className="text-xs font-mono uppercase tracking-[0.2em] text-white/60 block mb-4 flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-white" /> Start A Conversation
            </span>
            <h2 className="text-3xl sm:text-5xl md:text-6xl font-medium tracking-tight text-white leading-[1.1] mb-6">
              Let&apos;s Create Something Exceptional
            </h2>
            <p className="text-base sm:text-lg text-white/70 leading-relaxed font-normal max-w-2xl">
              Whether you&apos;re hiring, collaborating, or building your next big idea, I&apos;d love to hear from you.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-4 flex lg:justify-end"
          >
            <div className="p-5 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-sm text-xs font-mono text-white/70 space-y-2 w-full max-w-xs">
              <div className="flex items-center justify-between text-white font-semibold border-b border-white/10 pb-2 mb-2">
                <span>Availability</span>
                <span className="inline-flex items-center gap-1.5 text-[10px] text-emerald-400">
                  <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" /> Open For Hire
                </span>
              </div>
              <p className="text-[11px] text-white/60 leading-relaxed">
                Accepting new projects, full-time creative roles &amp; brand collaborations.
              </p>
            </div>
          </motion.div>
        </div>

        {/* Action Buttons: Primary ("Let's Talk"), Secondary ("Download CV"), Tertiary ("View Full Portfolio Drive") */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.15 }}
          className="flex flex-wrap items-center gap-4 mb-16"
        >
          {/* Primary Button */}
          <Link
            to="/contact"
            className="inline-flex items-center justify-center gap-2.5 px-8 py-4 bg-white text-[#1D1D1F] text-xs sm:text-sm font-mono uppercase tracking-wider font-semibold rounded-full hover:bg-white/90 active:scale-[0.98] transition-all duration-300 cursor-pointer shadow-md group"
          >
            <span>Let&apos;s Talk</span>
            <ArrowUpRight className="w-4 h-4 text-[#1D1D1F] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform duration-200" />
          </Link>

          {/* Secondary Button */}
          <Link
            to="/resume"
            className="inline-flex items-center justify-center gap-2.5 px-8 py-4 border border-white/20 bg-white/5 text-white text-xs sm:text-sm font-mono uppercase tracking-wider font-semibold rounded-full hover:bg-white/15 hover:border-white/40 active:scale-[0.98] transition-all duration-300 cursor-pointer"
          >
            <FileText className="w-4 h-4 text-white/80" />
            <span>Download CV</span>
          </Link>

          {/* Tertiary Button */}
          <a
            href="https://drive.google.com/drive/folders/15IOfU8uG-mX0RkWy23s5U2f37vG93HlS"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2.5 px-8 py-4 border border-white/15 bg-transparent text-white/80 hover:text-white text-xs sm:text-sm font-mono uppercase tracking-wider font-semibold rounded-full hover:bg-white/10 hover:border-white/30 active:scale-[0.98] transition-all duration-300 cursor-pointer"
          >
            <ExternalLink className="w-4 h-4 text-white/60" />
            <span>View Full Portfolio Drive</span>
          </a>
        </motion.div>

        {/* Elegant Contact & Socials Bar */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 pt-12 border-t border-white/10"
        >
          {/* Email */}
          <a
            href="mailto:uzondumicheal11@gmail.com"
            className="p-5 rounded-2xl bg-white/5 border border-white/10 hover:border-white/30 hover:bg-white/10 transition-all duration-300 group flex items-center justify-between"
          >
            <div className="flex items-center gap-3.5">
              <div className="p-2.5 rounded-xl bg-white/10 text-white group-hover:scale-110 transition-transform duration-300">
                <Mail className="w-4 h-4" />
              </div>
              <div>
                <span className="text-[10px] font-mono text-white/50 uppercase block">Email</span>
                <span className="text-xs font-mono text-white group-hover:text-white font-medium">
                  uzondumicheal11@gmail.com
                </span>
              </div>
            </div>
            <ArrowUpRight className="w-4 h-4 text-white/40 group-hover:text-white transition-colors" />
          </a>

          {/* Phone */}
          <a
            href="https://wa.me/2349164275365?text=Hi%20Micheal!%20I%20came%20across%20your%20portfolio%20and%20I'd%20love%20to%20connect."
            target="_blank"
            rel="noopener noreferrer"
            className="p-5 rounded-2xl bg-white/5 border border-white/10 hover:border-white/30 hover:bg-white/10 transition-all duration-300 group flex items-center justify-between"
          >
            <div className="flex items-center gap-3.5">
              <div className="p-2.5 rounded-xl bg-white/10 text-white group-hover:scale-110 transition-transform duration-300">
                <Phone className="w-4 h-4" />
              </div>
              <div>
                <span className="text-[10px] font-mono text-white/50 uppercase block">Phone / WhatsApp</span>
                <span className="text-xs font-mono text-white group-hover:text-white font-medium">
                  +234 916 427 5365
                </span>
              </div>
            </div>
            <ArrowUpRight className="w-4 h-4 text-white/40 group-hover:text-white transition-colors" />
          </a>

          {/* LinkedIn */}
          <a
            href="https://www.linkedin.com/in/micheal-uzondu-800b37295"
            target="_blank"
            rel="noopener noreferrer"
            className="p-5 rounded-2xl bg-white/5 border border-white/10 hover:border-white/30 hover:bg-white/10 transition-all duration-300 group flex items-center justify-between"
          >
            <div className="flex items-center gap-3.5">
              <div className="p-2.5 rounded-xl bg-white/10 text-white group-hover:scale-110 transition-transform duration-300">
                <Linkedin className="w-4 h-4" />
              </div>
              <div>
                <span className="text-[10px] font-mono text-white/50 uppercase block">LinkedIn</span>
                <span className="text-xs font-mono text-white group-hover:text-white font-medium">
                  Micheal Uzondu
                </span>
              </div>
            </div>
            <ArrowUpRight className="w-4 h-4 text-white/40 group-hover:text-white transition-colors" />
          </a>

          {/* Instagram */}
          <a
            href="https://www.instagram.com/mickirhymes_xx"
            target="_blank"
            rel="noopener noreferrer"
            className="p-5 rounded-2xl bg-white/5 border border-white/10 hover:border-white/30 hover:bg-white/10 transition-all duration-300 group flex items-center justify-between"
          >
            <div className="flex items-center gap-3.5">
              <div className="p-2.5 rounded-xl bg-white/10 text-white group-hover:scale-110 transition-transform duration-300">
                <Instagram className="w-4 h-4" />
              </div>
              <div>
                <span className="text-[10px] font-mono text-white/50 uppercase block">Instagram</span>
                <span className="text-xs font-mono text-white group-hover:text-white font-medium">
                  @mickirhymes_xx
                </span>
              </div>
            </div>
            <ArrowUpRight className="w-4 h-4 text-white/40 group-hover:text-white transition-colors" />
          </a>
        </motion.div>
      </div>
    </section>
  );
};


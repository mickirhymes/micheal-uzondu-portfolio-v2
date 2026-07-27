import React from 'react';
import { ArrowRight, User } from 'lucide-react';
import { motion } from 'motion/react';
import { Link } from 'react-router-dom';

export const AboutPreviewSection: React.FC = () => {
  return (
    <section className="w-full bg-white text-[#1D1D1F] py-20 md:py-28 px-6 sm:px-12 md:px-16 lg:px-24 border-t border-[#E5E5E7]">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
        {/* Left Column: Heading & Tag */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="lg:col-span-5"
        >
          <span className="text-xs font-mono uppercase tracking-widest text-[#86868B] block mb-3 flex items-center gap-2">
            <User className="w-4 h-4 text-[#1D1D1F]" /> About
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-medium tracking-tight text-[#1D1D1F] leading-[1.15]">
            Multidisciplinary Creative & Problem Solver
          </h2>
        </motion.div>

        {/* Right Column: Brief Narrative & CTA Link */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="lg:col-span-7 flex flex-col items-start space-y-6"
        >
          <p className="text-base sm:text-lg text-[#515154] leading-relaxed font-normal">
            I combine design, visual media, and technology to build functional experiences and compelling brand stories. My approach centers on clarity, structure, and craftsmanship across every medium.
          </p>

          <Link
            to="/about"
            className="inline-flex items-center gap-2 text-xs sm:text-sm font-mono uppercase tracking-widest font-semibold text-[#1D1D1F] hover:text-black group pt-2 transition-colors"
          >
            <span>Learn More About Me</span>
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </Link>
        </motion.div>
      </div>
    </section>
  );
};

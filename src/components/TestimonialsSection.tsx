import React from 'react';
import { MessageSquareQuote, Star, Linkedin, Clock } from 'lucide-react';
import { motion } from 'motion/react';

export interface Testimonial {
  id: string;
  name?: string;
  role?: string;
  company?: string;
  avatar?: string;
  text?: string;
  rating?: number; // 1 to 5
  linkedinUrl?: string;
  isPlaceholder?: boolean;
}

// Default initial testimonials array.
export const initialTestimonials: Testimonial[] = [
  {
    id: 'testimonial-1',
    name: 'Mr. Daniel',
    role: 'Chow Plug Client',
    rating: 5,
    text: 'Delicious food, generous portions, and excellent customer service. Every order arrived fresh and exceeded my expectations.',
  },
  {
    id: 'testimonial-2',
    name: 'Drew',
    role: 'Event Photography Client',
    rating: 5,
    text: 'The photos captured every special moment beautifully. Professional, punctual, and a pleasure to work with.',
  },
  {
    id: 'testimonial-3',
    name: 'Mr. Ola',
    role: 'Graphic Design Client',
    rating: 5,
    text: 'Creative designs were delivered exactly as requested. The fast turnaround and attention to detail made the entire process seamless.',
  },
  {
    id: 'testimonial-4',
    name: 'Goodness',
    role: 'Creative Collaborator',
    rating: 5,
    text: 'Michael brought a fresh perspective, technical precision, and incredible focus to the project. He handled every stage of production with confidence and professionalism. I would rate him five stars.',
  },
  {
    id: 'testimonial-5',
    name: 'Mrs. Grace',
    role: 'Chow Plug Client',
    rating: 5,
    text: 'Professional, dependable, and an amazing cook. Michael consistently exceeded my expectations and delivered exactly what I and my colleagues envisioned.',
  },
  {
    id: 'testimonial-6',
    name: 'Miss Gabriella',
    role: 'Media Team Collaborator',
    rating: 5,
    text: 'From filming to editing, Michael handled every stage with excellence. The final result exceeded our expectations and received amazing feedback. I still love the birthday edit he created for me last year.',
  },
];

interface TestimonialCardProps {
  testimonial: Testimonial;
  index: number;
}

export const TestimonialCard: React.FC<TestimonialCardProps> = ({ testimonial, index }) => {
  const isPlaceholder = testimonial.isPlaceholder || !testimonial.text;

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      className="rounded-2xl bg-[#FAFAFC] border border-[#E5E5E7] p-6 sm:p-8 hover:border-[#1D1D1F] hover:shadow-md transition-all duration-300 flex flex-col justify-between h-full group"
    >
      {isPlaceholder ? (
        /* Coming Soon / Placeholder Card Layout */
        <div className="flex flex-col justify-between h-full space-y-6">
          <div>
            {/* Header / Badge */}
            <div className="flex items-center justify-between mb-6">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#F0F0F2] border border-[#E5E5E7] text-[#86868B] text-[11px] font-mono tracking-wider uppercase">
                <Clock className="w-3 h-3 text-[#86868B]" />
                <span>Coming Soon</span>
              </span>
              <div className="flex items-center gap-1">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-3.5 h-3.5 text-[#D2D2D7]" />
                ))}
              </div>
            </div>

            {/* Main Text */}
            <p className="text-sm sm:text-base text-[#515154] leading-relaxed font-normal italic">
              &ldquo;Real testimonials from clients and collaborators will appear here soon.&rdquo;
            </p>
          </div>

          {/* Muted Author Footer Placeholder */}
          <div className="pt-6 border-t border-[#E5E5E7]/70 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-full bg-[#E5E5E7]/60 border border-[#D2D2D7] flex items-center justify-center text-[#86868B]">
                <MessageSquareQuote className="w-4 h-4 text-[#86868B]" />
              </div>
              <div>
                <span className="block text-xs font-medium text-[#86868B] font-mono uppercase tracking-wider">
                  Testimonial Pending
                </span>
                <span className="block text-[11px] text-[#A1A1A6]">
                  Client &amp; Partner Feedback
                </span>
              </div>
            </div>
          </div>
        </div>
      ) : (
        /* Real Testimonial Card Layout */
        <div className="flex flex-col justify-between h-full space-y-6">
          <div>
            {/* Star Rating & Optional LinkedIn */}
            <div className="flex items-center justify-between mb-5">
              <div className="flex items-center gap-1">
                {[...Array(5)].map((_, i) => {
                  const filled = i < (testimonial.rating ?? 5);
                  return (
                    <Star
                      key={i}
                      className={`w-4 h-4 ${
                        filled ? 'text-[#1D1D1F] fill-[#1D1D1F]' : 'text-[#D2D2D7]'
                      }`}
                    />
                  );
                })}
              </div>
              {testimonial.linkedinUrl && (
                <a
                  href={testimonial.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-1.5 rounded-full text-[#86868B] hover:text-[#0A66C2] hover:bg-[#F0F0F2] transition-colors"
                  title="View LinkedIn Profile"
                  aria-label={`${testimonial.name ?? 'Client'}'s LinkedIn Profile`}
                >
                  <Linkedin className="w-4 h-4" />
                </a>
              )}
            </div>

            {/* Testimonial Quote */}
            <blockquote className="text-sm sm:text-base text-[#1D1D1F] leading-relaxed font-normal">
              &ldquo;{testimonial.text}&rdquo;
            </blockquote>
          </div>

          {/* Author Details Footer */}
          <div className="pt-6 border-t border-[#E5E5E7] flex items-center gap-3">
            {testimonial.avatar ? (
              <img
                src={testimonial.avatar}
                alt={testimonial.name ?? 'Testimonial Author'}
                className="w-10 h-10 rounded-full object-cover border border-[#E5E5E7]"
              />
            ) : (
              <div className="w-10 h-10 rounded-full bg-[#1D1D1F] text-white flex items-center justify-center font-mono text-xs font-semibold uppercase">
                {testimonial.name
                  ? testimonial.name
                      .split(' ')
                      .map((n) => n[0])
                      .slice(0, 2)
                      .join('')
                  : 'AU'}
              </div>
            )}
            <div>
              <h4 className="text-sm font-medium text-[#1D1D1F]">
                {testimonial.name}
              </h4>
              <p className="text-xs text-[#86868B]">
                {testimonial.role}
                {testimonial.company ? ` • ${testimonial.company}` : ''}
              </p>
            </div>
          </div>
        </div>
      )}
    </motion.div>
  );
};

interface TestimonialsSectionProps {
  testimonials?: Testimonial[];
}

export const TestimonialsSection: React.FC<TestimonialsSectionProps> = ({
  testimonials = initialTestimonials,
}) => {
  return (
    <section
      id="reviews"
      className="w-full bg-white text-[#1D1D1F] py-14 md:py-20 px-6 sm:px-12 md:px-16 lg:px-24 border-t border-[#E5E5E7] scroll-mt-20 md:scroll-mt-24"
    >
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10 border-b border-[#E5E5E7] pb-6">
          <div>
            <span className="text-xs font-mono uppercase tracking-widest text-[#86868B] block mb-2 flex items-center gap-2">
              <MessageSquareQuote className="w-4 h-4 text-[#1D1D1F]" /> Endorsements
            </span>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-medium tracking-tight text-[#1D1D1F]">
              Trusted by Clients &amp; Collaborators
            </h2>
          </div>
          <p className="text-xs sm:text-sm text-[#86868B] max-w-md leading-relaxed">
            Real feedback from clients and creative collaborators across video, design, and catering.
          </p>
        </div>

        {/* Responsive Testimonial Grid: 1 col mobile, 2 col tablet, 3 col desktop */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {testimonials.map((item, index) => (
            <TestimonialCard key={item.id} testimonial={item} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
};

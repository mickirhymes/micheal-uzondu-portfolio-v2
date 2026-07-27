import React, { useEffect, useState, useRef } from 'react';
import { motion, useInView } from 'motion/react';
import { TrendingUp, Award, BarChart3, Film, Camera, Palette, Share2, Mic, Eye, Users, Car } from 'lucide-react';

export interface MetricItem {
  id: string;
  number: string;
  title: string;
  description: string;
  icon?: React.ReactNode;
}

export const jmaMetrics: MetricItem[] = [
  {
    id: 'videos',
    number: '120+',
    title: 'Videos Produced & Edited',
    description: 'Commercial reels, vehicle walkthroughs and promotional video clips created for brand channels.',
    icon: <Film className="w-4 h-4 text-[#1D1D1F]" />,
  },
  {
    id: 'shoots',
    number: '80+',
    title: 'Automotive Photo Shoots',
    description: 'High-resolution inventory, exterior detail and lifestyle automotive photography.',
    icon: <Camera className="w-4 h-4 text-[#1D1D1F]" />,
  },
  {
    id: 'designs',
    number: '60+',
    title: 'Marketing Designs Created',
    description: 'Digital promotional graphics, campaign assets and brand communication designs.',
    icon: <Palette className="w-4 h-4 text-[#1D1D1F]" />,
  },
  {
    id: 'social',
    number: '250+',
    title: 'Social Media Content Pieces Published',
    description: 'Curated short-form videos, reels and photo posts across active brand platforms.',
    icon: <Share2 className="w-4 h-4 text-[#1D1D1F]" />,
  },
  {
    id: 'podcast',
    number: '10+',
    title: 'Podcast & Long-Form Productions',
    description: 'In-depth studio interviews, brand storytelling sessions and founder discussions.',
    icon: <Mic className="w-4 h-4 text-[#1D1D1F]" />,
  },
  {
    id: 'views',
    number: '500K+',
    title: 'Organic Content Views Generated',
    description: 'Combined organic video views and engagement across social media channels.',
    icon: <Eye className="w-4 h-4 text-[#1D1D1F]" />,
  },
  {
    id: 'leads',
    number: '45+',
    title: 'Qualified Leads Supported',
    description: 'Inquiries and buyer engagements directly driven through visual content marketing.',
    icon: <Users className="w-4 h-4 text-[#1D1D1F]" />,
  },
  {
    id: 'listings',
    number: '100+',
    title: 'Vehicle Listings & Marketing Assets Produced',
    description: 'Comprehensive inventory visual packages designed for online showcase.',
    icon: <Car className="w-4 h-4 text-[#1D1D1F]" />,
  },
];

interface AnimatedNumberProps {
  value: string;
}

export const AnimatedNumber: React.FC<AnimatedNumberProps> = ({ value }) => {
  const ref = useRef<HTMLSpanElement>(null);
  const isInView = useInView(ref, { once: true, margin: '-50px' });
  const [displayValue, setDisplayValue] = useState('0');

  useEffect(() => {
    if (!isInView) return;

    const match = value.match(/^(\d+)(.*)$/);
    if (!match) {
      setDisplayValue(value);
      return;
    }

    const targetNumber = parseInt(match[1], 10);
    const suffix = match[2] || '';
    const duration = 1400; // ms
    const steps = 35;
    const stepTime = duration / steps;
    let currentStep = 0;

    const timer = setInterval(() => {
      currentStep++;
      const progress = currentStep / steps;
      // Ease out quadratic calculation
      const easedProgress = 1 - Math.pow(1 - progress, 2);
      const currentNumber = Math.round(targetNumber * easedProgress);

      setDisplayValue(`${currentNumber}${suffix}`);

      if (currentStep >= steps) {
        clearInterval(timer);
        setDisplayValue(value);
      }
    }, stepTime);

    return () => clearInterval(timer);
  }, [isInView, value]);

  return <span ref={ref}>{displayValue}</span>;
};

interface ImpactResultsSectionProps {
  title?: string;
  subtitle?: string;
  metrics?: MetricItem[];
}

export const ImpactResultsSection: React.FC<ImpactResultsSectionProps> = ({
  title = 'Impact & Results',
  subtitle = 'A snapshot of the creative output and measurable impact delivered through my work at JMA Autos.',
  metrics = jmaMetrics,
}) => {
  return (
    <section
      id="impact-results"
      className="w-full bg-white text-[#1D1D1F] py-20 md:py-28 px-6 sm:px-12 md:px-16 lg:px-24 border-t border-[#E5E5E7]"
    >
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-12 md:mb-16 border-b border-[#E5E5E7] pb-8">
          <div>
            <span className="text-xs font-mono uppercase tracking-widest text-[#86868B] block mb-3 flex items-center gap-2">
              <TrendingUp className="w-4 h-4 text-[#1D1D1F]" /> Performance &amp; Output
            </span>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-medium tracking-tight text-[#1D1D1F]">
              {title}
            </h2>
          </div>
          <p className="text-xs sm:text-sm text-[#86868B] max-w-md leading-relaxed">
            {subtitle}
          </p>
        </div>

        {/* Statistic Cards Grid: Desktop: 4 columns, Tablet: 2 columns, Mobile: 2 columns */}
        <div className="grid grid-cols-2 md:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
          {metrics.map((item, index) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.06 }}
              className="rounded-2xl bg-[#FAFAFC] border border-[#E5E5E7] p-5 sm:p-6 md:p-7 hover:border-[#1D1D1F] hover:shadow-md transition-all duration-300 flex flex-col justify-between group h-full"
            >
              <div>
                {/* Header / Icon Badge */}
                <div className="flex items-center justify-between mb-4">
                  <div className="p-2 rounded-xl bg-white border border-[#E5E5E7] shadow-sm group-hover:scale-105 transition-transform duration-300">
                    {item.icon || <BarChart3 className="w-4 h-4 text-[#1D1D1F]" />}
                  </div>
                  <span className="text-[10px] font-mono text-[#86868B] uppercase tracking-wider">
                    0{index + 1}
                  </span>
                </div>

                {/* Large Number with Count-Up Animation */}
                <div className="text-3xl sm:text-4xl lg:text-5xl font-semibold tracking-tight text-[#1D1D1F] mb-3 group-hover:text-black transition-colors font-sans">
                  <AnimatedNumber value={item.number} />
                </div>

                {/* Short Title */}
                <h3 className="text-xs sm:text-sm font-medium text-[#1D1D1F] mb-2 leading-snug">
                  {item.title}
                </h3>

                {/* Small Supporting Description */}
                <p className="text-[11px] sm:text-xs text-[#515154] leading-relaxed">
                  {item.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

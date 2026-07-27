import React, { useState, useEffect } from 'react';
import { Menu, X, ArrowLeft, Send } from 'lucide-react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'motion/react';
import portrait from '../assets/images/about/portrait.jpg';

export const Navbar: React.FC = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState<string>('home');
  const [isScrolled, setIsScrolled] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  const isHomePage = location.pathname === '/';
  const isWorkSubpage = location.pathname.startsWith('/work/') || location.pathname.startsWith('/projects/');
  const backTarget = isWorkSubpage ? '/#work' : '/';

  const navItems = [
    { label: 'Home', sectionId: 'home' },
    { label: 'About', sectionId: 'about' },
    { label: 'Featured Work', sectionId: 'work' },
    { label: 'Tools', sectionId: 'tools' },
    { label: 'Process', sectionId: 'process' },
    { label: 'CV', sectionId: 'cv' },
    { label: 'Reviews', sectionId: 'reviews' },
    { label: 'Contact', sectionId: 'contact' },
  ];

  // Scroll detection for compact sticky header
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 30) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll(); // Initial check

    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Track active section on scroll using IntersectionObserver
  useEffect(() => {
    if (!isHomePage) return;

    const sectionElements = navItems
      .map((item) => document.getElementById(item.sectionId))
      .filter(Boolean) as HTMLElement[];

    const observerCallback: IntersectionObserverCallback = (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          setActiveSection(entry.target.id);
        }
      });
    };

    const observerOptions: IntersectionObserverInit = {
      root: null,
      rootMargin: '-20% 0px -50% 0px', // Highlights as section passes upper viewport
      threshold: 0,
    };

    const observer = new IntersectionObserver(observerCallback, observerOptions);
    sectionElements.forEach((el) => observer.observe(el));

    return () => {
      sectionElements.forEach((el) => observer.unobserve(el));
      observer.disconnect();
    };
  }, [isHomePage]);

  // Handle hash in URL on initial page load or navigation
  useEffect(() => {
    if (location.hash && isHomePage) {
      const targetId = location.hash.replace('#', '');
      const element = document.getElementById(targetId);
      if (element) {
        setTimeout(() => {
          element.scrollIntoView({ behavior: 'smooth' });
          setActiveSection(targetId);
        }, 100);
      }
    }
  }, [location.hash, isHomePage]);

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, sectionId: string) => {
    e.preventDefault();
    setMobileMenuOpen(false);

    if (isHomePage) {
      const element = document.getElementById(sectionId);
      if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
        window.history.pushState(null, '', `#${sectionId}`);
        setActiveSection(sectionId);
      }
    } else {
      navigate(`/#${sectionId}`);
    }
  };

  // Close mobile menu on Escape key press
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && mobileMenuOpen) {
        setMobileMenuOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [mobileMenuOpen]);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 bg-white/95 backdrop-blur-md border-b transition-all duration-300 ease-out ${
        isScrolled
          ? 'border-[#E5E5E7] shadow-[0_4px_20px_rgba(0,0,0,0.03)] py-2.5'
          : 'border-[#E5E5E7]/80 py-3.5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 sm:px-12 md:px-16 lg:px-24 flex items-center justify-between gap-4">
        {/* LEFT SIDE: Circular Portrait + Micheal Uzondu */}
        <div className="flex items-center gap-3">
          {!isHomePage && (
            <Link
              to={backTarget}
              className="inline-flex items-center gap-1.5 text-xs font-mono uppercase text-[#86868B] hover:text-[#1D1D1F] transition-colors pr-3 border-r border-[#E5E5E7] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1D1D1F] rounded"
            >
              <ArrowLeft className="w-3.5 h-3.5" /> Back
            </Link>
          )}

          <a
            href="/#home"
            onClick={(e) => handleNavClick(e, 'home')}
            className="flex items-center gap-2.5 group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1D1D1F] rounded-full"
          >
            <div className="relative w-8 h-8 rounded-full overflow-hidden border border-[#E5E5E7] shadow-2xs group-hover:scale-105 transition-transform duration-200">
              <img
                src={portrait}
                alt="Micheal Uzondu"
                className="w-full h-full object-cover object-center"
              />
            </div>
            <span className="text-xs sm:text-sm font-semibold tracking-tight text-[#1D1D1F] font-sans group-hover:opacity-75 transition-opacity whitespace-nowrap">
              Micheal Uzondu
            </span>
          </a>
        </div>

        {/* CENTER: Navigation Links */}
        <nav className="hidden lg:flex items-center gap-2 xl:gap-3.5" aria-label="Main Navigation">
          {navItems.map((item) => {
            const active = isHomePage && activeSection === item.sectionId;
            return (
              <a
                key={item.label}
                href={`/#${item.sectionId}`}
                onClick={(e) => handleNavClick(e, item.sectionId)}
                aria-current={active ? 'page' : undefined}
                className={`text-[11px] xl:text-xs font-medium px-2.5 py-1.5 transition-colors tracking-wide relative focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1D1D1F] rounded-md whitespace-nowrap ${
                  active
                    ? 'text-[#1D1D1F] font-semibold'
                    : 'text-[#6E6E73] hover:text-[#1D1D1F]'
                }`}
              >
                {item.label}
                {active && (
                  <motion.span
                    layoutId="activeNavIndicator"
                    className="absolute bottom-0 left-2.5 right-2.5 h-[2px] bg-[#1D1D1F] rounded-full"
                    transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                  />
                )}
              </a>
            );
          })}
        </nav>

        {/* RIGHT SIDE: CTA Button + Mobile Menu Trigger */}
        <div className="flex items-center gap-3">
          <a
            href="/#contact"
            onClick={(e) => handleNavClick(e, 'contact')}
            className="hidden sm:inline-flex items-center justify-center gap-2 px-4 py-2 bg-[#1D1D1F] hover:bg-black text-white text-xs font-mono font-medium uppercase tracking-wider rounded-full transition-all duration-200 cursor-pointer shadow-2xs hover:shadow-md active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1D1D1F] focus-visible:ring-offset-2 whitespace-nowrap"
          >
            <span>Let's Work Together</span>
            <Send className="w-3 h-3 text-white/80" />
          </a>

          {/* Mobile Menu Trigger */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-expanded={mobileMenuOpen}
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="lg:hidden p-2 text-[#1D1D1F] hover:bg-[#F5F5F7] rounded-full transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1D1D1F] cursor-pointer"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25, ease: 'easeInOut' }}
            className="lg:hidden bg-white/98 backdrop-blur-lg border-b border-[#E5E5E7] px-6 py-6 space-y-4 shadow-lg overflow-hidden"
          >
            <div className="grid grid-cols-1 gap-1">
              {navItems.map((item) => {
                const active = isHomePage && activeSection === item.sectionId;
                return (
                  <a
                    key={item.label}
                    href={`/#${item.sectionId}`}
                    onClick={(e) => handleNavClick(e, item.sectionId)}
                    aria-current={active ? 'page' : undefined}
                    className={`block text-sm font-medium transition-colors py-2 px-3 rounded-lg ${
                      active
                        ? 'text-[#1D1D1F] font-semibold bg-[#FAFAFC] border border-[#E5E5E7]'
                        : 'text-[#6E6E73] hover:text-[#1D1D1F] hover:bg-[#F5F5F7]'
                    }`}
                  >
                    {item.label}
                  </a>
                );
              })}
            </div>

            <div className="pt-2 border-t border-[#F0F0F2]">
              <a
                href="/#contact"
                onClick={(e) => handleNavClick(e, 'contact')}
                className="w-full flex items-center justify-center gap-2 px-5 py-3 bg-[#1D1D1F] text-white text-xs font-mono font-medium uppercase tracking-wider rounded-full shadow-sm hover:bg-black transition-all"
              >
                <span>Let's Work Together</span>
                <Send className="w-3.5 h-3.5" />
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};


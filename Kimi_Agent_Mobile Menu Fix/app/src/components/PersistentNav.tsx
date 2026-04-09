import { useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Menu, X } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const PersistentNav = () => {
  const navRef = useRef<HTMLElement>(null);
  const bottomLeftRef = useRef<HTMLDivElement>(null);
  const bottomRightRef = useRef<HTMLDivElement>(null);
  const mobileMenuRef = useRef<HTMLDivElement>(null);
  const [isVisible, setIsVisible] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    // Entrance animation on load
    const tl = gsap.timeline({ delay: 0.5 });
    
    tl.fromTo(navRef.current,
      { opacity: 0, y: -10 },
      { opacity: 1, y: 0, duration: 0.6, ease: 'power2.out' }
    );
    
    tl.fromTo([bottomLeftRef.current, bottomRightRef.current],
      { opacity: 0, y: 10 },
      { opacity: 1, y: 0, duration: 0.6, ease: 'power2.out', stagger: 0.1 },
      '-=0.3'
    );

    // Show/hide nav based on scroll
    const showTrigger = ScrollTrigger.create({
      start: 'top -100',
      onUpdate: (self) => {
        setIsVisible(self.progress > 0);
      }
    });

    return () => {
      showTrigger.kill();
    };
  }, []);

  // Mobile menu animation
  useEffect(() => {
    if (mobileMenuRef.current) {
      if (mobileMenuOpen) {
        gsap.fromTo(mobileMenuRef.current,
          { opacity: 0, y: -20 },
          { opacity: 1, y: 0, duration: 0.3, ease: 'power2.out' }
        );
      } else {
        gsap.to(mobileMenuRef.current,
          { opacity: 0, y: -20, duration: 0.2, ease: 'power2.in' }
        );
      }
    }
  }, [mobileMenuOpen]);

  const scrollToSection = (sectionId: string) => {
    setMobileMenuOpen(false);
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const navLinks = [
    { label: 'Menu', id: 'section-sushi' },
    { label: 'Gallery', id: 'section-gallery' },
    { label: 'Visit', id: 'section-visit' },
  ];

  return (
    <>
      {/* Top Navigation */}
      <nav
        ref={navRef}
        className={`fixed top-0 left-0 right-0 z-[100] px-6 md:px-10 py-5 flex justify-between items-center transition-all duration-300 ${
          isVisible || mobileMenuOpen ? 'bg-[#0B0C0E]/90 backdrop-blur-md' : ''
        }`}
      >
        {/* Logo */}
        <button 
          onClick={() => scrollToSection('section-hero')}
          className="font-display font-bold text-xl tracking-tight text-[#F7F7F5] hover:text-[#C9A46B] transition-colors"
        >
          IKKAI
        </button>
        
        {/* Desktop Nav Links */}
        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <button
              key={link.id}
              onClick={() => scrollToSection(link.id)}
              className="nav-link text-xs uppercase tracking-[0.14em] font-medium"
            >
              {link.label}
            </button>
          ))}
          <button
            onClick={() => scrollToSection('section-visit')}
            className="btn-primary text-xs uppercase tracking-[0.14em] ml-4"
          >
            Reserve
          </button>
        </div>
        
        {/* Mobile Menu Button */}
        <button
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="md:hidden text-[#F7F7F5] p-2 hover:text-[#C9A46B] transition-colors"
          aria-label="Toggle menu"
        >
          {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </nav>

      {/* Mobile Menu Dropdown */}
      <div
        ref={mobileMenuRef}
        className={`fixed top-[72px] left-0 right-0 z-[99] bg-[#0B0C0E]/95 backdrop-blur-lg border-b border-white/10 md:hidden ${
          mobileMenuOpen ? 'pointer-events-auto' : 'pointer-events-none opacity-0'
        }`}
      >
        <div className="px-6 py-6 space-y-4">
          {navLinks.map((link) => (
            <button
              key={link.id}
              onClick={() => scrollToSection(link.id)}
              className="block w-full text-left text-[#F7F7F5] text-lg font-medium py-2 hover:text-[#C9A46B] transition-colors"
            >
              {link.label}
            </button>
          ))}
          <button
            onClick={() => scrollToSection('section-visit')}
            className="btn-primary w-full text-center mt-4"
          >
            Reserve a Table
          </button>
        </div>
      </div>

      {/* Bottom Left - Address */}
      <div
        ref={bottomLeftRef}
        className="fixed bottom-5 left-6 md:left-10 z-[100] text-[#B9B5AD] text-xs tracking-wide hidden md:block"
      >
        109 S Main St, Naperville
      </div>

      {/* Bottom Right - Phone */}
      <div
        ref={bottomRightRef}
        className="fixed bottom-5 right-6 md:right-10 z-[100] text-[#B9B5AD] text-xs tracking-wide hidden md:block"
      >
        (630) 355-5516
      </div>
    </>
  );
};

export default PersistentNav;

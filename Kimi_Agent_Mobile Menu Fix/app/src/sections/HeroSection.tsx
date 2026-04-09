import { useRef, useLayoutEffect } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const HeroSection = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const imageFrameRef = useRef<HTMLDivElement>(null);
  const headlineRef = useRef<HTMLHeadingElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const scrollCueRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const section = sectionRef.current;
    const imageFrame = imageFrameRef.current;
    const headline = headlineRef.current;
    const panel = panelRef.current;
    const scrollCue = scrollCueRef.current;

    if (!section || !imageFrame || !headline || !panel) return;

    const ctx = gsap.context(() => {
      // Auto-play entrance animation on load
      const loadTl = gsap.timeline({ delay: 0.2 });

      // Image frame entrance
      loadTl.fromTo(imageFrame,
        { opacity: 0, scale: 1.06, y: 18 },
        { opacity: 1, scale: 1, y: 0, duration: 0.9, ease: 'power2.out' }
      );

      // Headline entrance (word by word)
      const words = headline.querySelectorAll('.word');
      loadTl.fromTo(words,
        { opacity: 0, y: 40, rotateX: 35 },
        { opacity: 1, y: 0, rotateX: 0, duration: 0.8, ease: 'power3.out', stagger: 0.06 },
        '-=0.5'
      );

      // Panel entrance
      loadTl.fromTo(panel,
        { opacity: 0, x: 60 },
        { opacity: 1, x: 0, duration: 0.7, ease: 'power2.out' },
        '-=0.45'
      );

      // Scroll cue
      if (scrollCue) {
        loadTl.fromTo(scrollCue,
          { opacity: 0 },
          { opacity: 1, duration: 0.5 },
          '-=0.2'
        );
      }

      // Scroll-driven exit animation
      const scrollTl = gsap.timeline({
        scrollTrigger: {
          trigger: section,
          start: 'top top',
          end: '+=130%',
          pin: true,
          scrub: 0.6,
          onLeaveBack: () => {
            // Reset all elements to visible when scrolling back to top
            gsap.set(imageFrame, { opacity: 1, x: 0, scale: 1 });
            gsap.set(words, { opacity: 1, y: 0, rotateX: 0 });
            gsap.set(panel, { opacity: 1, x: 0 });
            if (scrollCue) gsap.set(scrollCue, { opacity: 1 });
          }
        }
      });

      // ENTRANCE (0% - 30%): Hold - elements already in settle state from load animation
      // SETTLE (30% - 70%): Static - no animations

      // EXIT (70% - 100%)
      // Headline exit
      scrollTl.fromTo(headline,
        { y: 0, opacity: 1 },
        { y: '-28vh', opacity: 0, ease: 'power2.in' },
        0.7
      );

      // Image frame exit
      scrollTl.fromTo(imageFrame,
        { x: 0, scale: 1, opacity: 1 },
        { x: '-18vw', scale: 0.96, opacity: 0.35, ease: 'power2.in' },
        0.7
      );

      // Panel exit
      scrollTl.fromTo(panel,
        { x: 0, opacity: 1 },
        { x: '10vw', opacity: 0.2, ease: 'power2.in' },
        0.7
      );

      // Scroll cue fade out early
      if (scrollCue) {
        scrollTl.to(scrollCue,
          { opacity: 0, duration: 0.1 },
          0.3
        );
      }

    }, section);

    return () => ctx.revert();
  }, []);

  const scrollToMenu = () => {
    const element = document.getElementById('section-sushi');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const scrollToReserve = () => {
    const element = document.getElementById('section-visit');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section
      ref={sectionRef}
      id="section-hero"
      className="section-pinned z-10"
    >
      {/* Image Frame - Desktop */}
      <div
        ref={imageFrameRef}
        className="image-frame absolute hidden md:block"
        style={{
          width: '78vw',
          height: '72vh',
          top: '14vh',
          left: '11vw',
        }}
      >
        <img
          src="/hero_platter.jpg"
          alt="IKKAI Sushi Platter"
          className="w-full h-full object-cover"
        />
      </div>

      {/* Image Frame - Mobile */}
      <div
        className="image-frame absolute md:hidden"
        style={{
          width: '92vw',
          height: '45vh',
          top: '12vh',
          left: '4vw',
        }}
      >
        <img
          src="/hero_platter.jpg"
          alt="IKKAI Sushi Platter"
          className="w-full h-full object-cover"
        />
      </div>

      {/* Headline - Desktop */}
      <h1
        ref={headlineRef}
        className="headline-display absolute text-center hidden md:block"
        style={{
          fontSize: 'clamp(56px, 10vw, 140px)',
          top: '50%',
          left: '50%',
          transform: 'translate(-50%, -50%)',
          zIndex: 10,
          perspective: '1000px',
        }}
      >
        <span className="word inline-block">IKKAI</span>
      </h1>

      {/* Headline - Mobile */}
      <h1
        className="headline-display absolute text-center md:hidden"
        style={{
          fontSize: 'clamp(48px, 15vw, 80px)',
          top: '60vh',
          left: '50%',
          transform: 'translate(-50%, -50%)',
          zIndex: 10,
        }}
      >
        IKKAI
      </h1>

      {/* Content Panel - Desktop */}
      <div
        ref={panelRef}
        className="content-panel absolute hidden md:block p-6 md:p-8"
        style={{
          right: '6vw',
          top: '18vh',
          width: 'clamp(280px, 22vw, 360px)',
        }}
      >
        <h2 className="font-display font-bold text-lg md:text-xl text-[#F7F7F5] mb-3">
          Modern Japanese
        </h2>
        <p className="text-[#B9B5AD] text-sm leading-relaxed mb-6">
          Omakase-quality sushi in a quiet downtown setting. Seasonal fish, precise cuts, and warm hospitality.
        </p>
        <div className="flex flex-col gap-3">
          <button onClick={scrollToMenu} className="btn-primary text-center text-sm">
            View Menu
          </button>
          <button onClick={scrollToReserve} className="btn-secondary text-center text-sm">
            Reserve a Table
          </button>
        </div>
      </div>

      {/* Content Panel - Mobile (Bottom Sheet Style) */}
      <div
        className="content-panel absolute md:hidden p-5"
        style={{
          left: '4vw',
          right: '4vw',
          bottom: '8vh',
          width: 'auto',
        }}
      >
        <h2 className="font-display font-bold text-base text-[#F7F7F5] mb-2">
          Modern Japanese
        </h2>
        <p className="text-[#B9B5AD] text-xs leading-relaxed mb-4">
          Omakase-quality sushi in a quiet downtown setting.
        </p>
        <div className="flex gap-3">
          <button onClick={scrollToMenu} className="btn-primary text-center text-xs flex-1 py-2">
            View Menu
          </button>
          <button onClick={scrollToReserve} className="btn-secondary text-center text-xs flex-1 py-2">
            Reserve
          </button>
        </div>
      </div>

      {/* Scroll Cue - Desktop Only */}
      <div
        ref={scrollCueRef}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 text-[#B9B5AD] text-xs tracking-widest uppercase hidden md:block"
        style={{ zIndex: 10 }}
      >
        Scroll to explore
      </div>
    </section>
  );
};

export default HeroSection;

import { useRef, useLayoutEffect } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

interface MenuItem {
  name: string;
  price: string;
}

interface MenuSectionProps {
  id: string;
  headline: string;
  panelTitle: string;
  imageSrc: string;
  items: MenuItem[];
  note?: string;
  zIndex: number;
}

const MenuSection = ({
  id,
  headline,
  panelTitle,
  imageSrc,
  items,
  note,
  zIndex,
}: MenuSectionProps) => {
  const sectionRef = useRef<HTMLElement>(null);
  const imageFrameRef = useRef<HTMLDivElement>(null);
  const mobileImageRef = useRef<HTMLDivElement>(null);
  const headlineRef = useRef<HTMLHeadingElement>(null);
  const mobileHeadlineRef = useRef<HTMLHeadingElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const mobilePanelRef = useRef<HTMLDivElement>(null);
  const itemsRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const section = sectionRef.current;
    const imageFrame = imageFrameRef.current;
    const mobileImage = mobileImageRef.current;
    const headlineEl = headlineRef.current;
    const mobileHeadlineEl = mobileHeadlineRef.current;
    const panel = panelRef.current;
    const mobilePanel = mobilePanelRef.current;

    if (!section || !imageFrame || !headlineEl || !panel) return;

    const ctx = gsap.context(() => {
      const scrollTl = gsap.timeline({
        scrollTrigger: {
          trigger: section,
          start: 'top top',
          end: '+=130%',
          pin: true,
          scrub: 0.6,
        }
      });

      const allImages = [imageFrame, mobileImage].filter(Boolean);
      const allHeadlines = [headlineEl, mobileHeadlineEl].filter(Boolean);
      const allPanels = [panel, mobilePanel].filter(Boolean);

      // ENTRANCE (0% - 30%)
      scrollTl.fromTo(allImages,
        { x: '18vw', opacity: 0, scale: 1.05 },
        { x: 0, opacity: 1, scale: 1, ease: 'none' },
        0
      );

      scrollTl.fromTo(allHeadlines,
        { y: '18vh', opacity: 0, rotateX: 25 },
        { y: 0, opacity: 1, rotateX: 0, ease: 'none' },
        0
      );

      scrollTl.fromTo(allPanels,
        { x: '10vw', opacity: 0 },
        { x: 0, opacity: 1, ease: 'none' },
        0.05
      );

      // EXIT (70% - 100%)
      scrollTl.fromTo(allImages,
        { x: 0, opacity: 1, scale: 1 },
        { x: '-18vw', opacity: 0.35, scale: 0.97, ease: 'power2.in' },
        0.7
      );

      scrollTl.fromTo(allHeadlines,
        { y: 0, opacity: 1 },
        { y: '-18vh', opacity: 0.2, ease: 'power2.in' },
        0.7
      );

      scrollTl.fromTo(allPanels,
        { x: 0, opacity: 1 },
        { x: '8vw', opacity: 0.2, ease: 'power2.in' },
        0.7
      );

    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id={id}
      className="section-pinned"
      style={{ zIndex }}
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
          src={imageSrc}
          alt={headline}
          className="w-full h-full object-cover"
        />
      </div>

      {/* Image Frame - Mobile */}
      <div
        ref={mobileImageRef}
        className="image-frame absolute md:hidden"
        style={{
          width: '92vw',
          height: '42vh',
          top: '12vh',
          left: '4vw',
        }}
      >
        <img
          src={imageSrc}
          alt={headline}
          className="w-full h-full object-cover"
        />
      </div>

      {/* Headline - Desktop */}
      <h2
        ref={headlineRef}
        className="headline-display absolute text-center hidden md:block"
        style={{
          fontSize: 'clamp(48px, 9vw, 120px)',
          top: '50%',
          left: '50%',
          transform: 'translate(-50%, -50%)',
          zIndex: 10,
          perspective: '1000px',
        }}
      >
        {headline}
      </h2>

      {/* Headline - Mobile */}
      <h2
        ref={mobileHeadlineRef}
        className="headline-display absolute text-center md:hidden"
        style={{
          fontSize: 'clamp(42px, 14vw, 72px)',
          top: '56vh',
          left: '50%',
          transform: 'translate(-50%, -50%)',
          zIndex: 10,
        }}
      >
        {headline}
      </h2>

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
        <h3 className="font-display font-bold text-base md:text-lg text-[#F7F7F5] mb-4 uppercase tracking-wide">
          {panelTitle}
        </h3>
        
        <div ref={itemsRef} className="space-y-0">
          {items.map((item, index) => (
            <div key={index} className="menu-item">
              <span className="menu-item-name">{item.name}</span>
              <span className="menu-item-price">{item.price}</span>
            </div>
          ))}
        </div>
        
        {note && (
          <p className="mt-4 text-[#C9A46B] text-xs italic">
            {note}
          </p>
        )}
      </div>

      {/* Content Panel - Mobile (Bottom Sheet Style) */}
      <div
        ref={mobilePanelRef}
        className="content-panel absolute md:hidden p-4"
        style={{
          left: '4vw',
          right: '4vw',
          bottom: '6vh',
          width: 'auto',
          maxHeight: '32vh',
          overflowY: 'auto',
        }}
      >
        <h3 className="font-display font-bold text-sm text-[#F7F7F5] mb-3 uppercase tracking-wide">
          {panelTitle}
        </h3>
        
        <div className="space-y-0">
          {items.map((item, index) => (
            <div key={index} className="menu-item py-1.5">
              <span className="menu-item-name text-xs">{item.name}</span>
              <span className="menu-item-price text-xs">{item.price}</span>
            </div>
          ))}
        </div>
        
        {note && (
          <p className="mt-3 text-[#C9A46B] text-xs italic">
            {note}
          </p>
        )}
      </div>
    </section>
  );
};

export default MenuSection;

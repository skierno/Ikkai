import { useRef, useLayoutEffect } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const GallerySection = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const headingRef = useRef<HTMLDivElement>(null);
  const tile1Ref = useRef<HTMLDivElement>(null);
  const tile2Ref = useRef<HTMLDivElement>(null);
  const tile3Ref = useRef<HTMLDivElement>(null);
  const tile4Ref = useRef<HTMLDivElement>(null);
  const tile5Ref = useRef<HTMLDivElement>(null);
  const paragraph1Ref = useRef<HTMLParagraphElement>(null);
  const paragraph2Ref = useRef<HTMLParagraphElement>(null);

  useLayoutEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const ctx = gsap.context(() => {
      // Heading animation
      gsap.fromTo(headingRef.current,
        { opacity: 0, y: 30 },
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: headingRef.current,
            start: 'top 80%',
            toggleActions: 'play none none reverse',
          }
        }
      );

      // Gallery tiles animation
      const tiles = [tile1Ref.current, tile2Ref.current, tile3Ref.current, tile4Ref.current, tile5Ref.current];
      
      tiles.forEach((tile, index) => {
        if (!tile) return;
        gsap.fromTo(tile,
          { opacity: 0, y: 40, scale: 0.98 },
          {
            opacity: 1,
            y: 0,
            scale: 1,
            duration: 0.7,
            ease: 'power2.out',
            scrollTrigger: {
              trigger: tile,
              start: 'top 85%',
              toggleActions: 'play none none reverse',
            },
            delay: index * 0.08
          }
        );
      });

      // Paragraphs animation
      gsap.fromTo([paragraph1Ref.current, paragraph2Ref.current],
        { opacity: 0, y: 24 },
        {
          opacity: 1,
          y: 0,
          duration: 0.7,
          ease: 'power2.out',
          stagger: 0.12,
          scrollTrigger: {
            trigger: paragraph1Ref.current,
            start: 'top 85%',
            toggleActions: 'play none none reverse',
          }
        }
      );

    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="section-gallery"
      className="relative bg-[#0B0C0E] py-20 md:py-28"
      style={{ zIndex: 80 }}
    >
      <div className="px-6 md:px-10 max-w-7xl mx-auto">
        {/* Heading */}
        <div ref={headingRef} className="mb-12 md:mb-16">
          <h2 className="font-display font-bold text-3xl md:text-5xl text-[#F7F7F5] mb-3">
            A few favorites
          </h2>
          <p className="text-[#B9B5AD] text-base md:text-lg">
            Made daily, served simply.
          </p>
        </div>

        {/* Mosaic Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6 mb-16 md:mb-20">
          {/* Large tile - spans 2x2 on desktop */}
          <div
            ref={tile1Ref}
            className="gallery-tile col-span-2 row-span-2 aspect-square md:aspect-auto"
          >
            <img
              src="/gallery_1.jpg"
              alt="Tempura"
              className="w-full h-full object-cover"
            />
          </div>

          {/* Small tile */}
          <div ref={tile2Ref} className="gallery-tile aspect-square">
            <img
              src="/gallery_2.jpg"
              alt="Hand Roll"
              className="w-full h-full object-cover"
            />
          </div>

          {/* Small tile */}
          <div ref={tile3Ref} className="gallery-tile aspect-square">
            <img
              src="/gallery_3.jpg"
              alt="Chef preparing sushi"
              className="w-full h-full object-cover"
            />
          </div>

          {/* Medium tile - spans 2 columns on mobile, 1 on desktop */}
          <div
            ref={tile4Ref}
            className="gallery-tile col-span-2 md:col-span-1 aspect-[2/1] md:aspect-square"
          >
            <img
              src="/gallery_4.jpg"
              alt="Restaurant interior"
              className="w-full h-full object-cover"
            />
          </div>

          {/* Small tile */}
          <div ref={tile5Ref} className="gallery-tile aspect-square">
            <img
              src="/gallery_5.jpg"
              alt="Sushi preparation"
              className="w-full h-full object-cover"
            />
          </div>
        </div>

        {/* Paragraphs */}
        <div className="grid md:grid-cols-2 gap-8 md:gap-12">
          <p
            ref={paragraph1Ref}
            className="text-[#B9B5AD] text-sm md:text-base leading-relaxed"
          >
            We prep every morning: rice, dashi, sauces, pickles. The goal is balance—vinegar, salt, fat, heat—so every bite feels clean and complete.
          </p>
          <p
            ref={paragraph2Ref}
            className="text-[#B9B5AD] text-sm md:text-base leading-relaxed"
          >
            Fish arrives multiple times a week. What doesn't meet the line becomes staff meal. What does meet the line becomes your plate.
          </p>
        </div>
      </div>
    </section>
  );
};

export default GallerySection;

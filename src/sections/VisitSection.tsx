import { useRef, useLayoutEffect } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { MapPin, Phone, Clock, Car } from 'lucide-react';

const VisitSection = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const infoBlocksRef = useRef<HTMLDivElement>(null);
  const mapRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const ctx = gsap.context(() => {
      // Title animation
      gsap.fromTo(titleRef.current,
        { opacity: 0, y: 24 },
        {
          opacity: 1,
          y: 0,
          duration: 0.7,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: titleRef.current,
            start: 'top 85%',
            toggleActions: 'play none none reverse',
          }
        }
      );

      // Info blocks animation
      const infoBlocks = infoBlocksRef.current?.children;
      if (infoBlocks) {
        gsap.fromTo(infoBlocks,
          { opacity: 0, y: 18 },
          {
            opacity: 1,
            y: 0,
            duration: 0.6,
            ease: 'power2.out',
            stagger: 0.1,
            scrollTrigger: {
              trigger: infoBlocksRef.current,
              start: 'top 85%',
              toggleActions: 'play none none reverse',
            }
          }
        );
      }

      // Map animation
      gsap.fromTo(mapRef.current,
        { opacity: 0, x: 40, scale: 0.98 },
        {
          opacity: 1,
          x: 0,
          scale: 1,
          duration: 0.8,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: mapRef.current,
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
      id="section-visit"
      className="relative min-h-screen py-20 md:py-28"
      style={{ 
        zIndex: 90,
        backgroundColor: '#F4F1EA'
      }}
    >
      <div className="px-6 md:px-10 max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-start">
          {/* Left Column - Content */}
          <div>
            <h2
              ref={titleRef}
              className="font-display font-bold text-4xl md:text-5xl lg:text-6xl text-[#0B0C0E] mb-10 md:mb-12"
            >
              Visit IKKAI
            </h2>

            <div ref={infoBlocksRef} className="space-y-8">
              {/* Address */}
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-full bg-[#0B0C0E]/10 flex items-center justify-center flex-shrink-0">
                  <MapPin className="w-5 h-5 text-[#0B0C0E]" />
                </div>
                <div>
                  <h3 className="font-display font-semibold text-[#0B0C0E] mb-1">
                    Address
                  </h3>
                  <p className="text-[#0B0C0E]/70 text-sm md:text-base">
                    109 S Main St<br />
                    Naperville, IL 60540
                  </p>
                </div>
              </div>

              {/* Phone */}
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-full bg-[#0B0C0E]/10 flex items-center justify-center flex-shrink-0">
                  <Phone className="w-5 h-5 text-[#0B0C0E]" />
                </div>
                <div>
                  <h3 className="font-display font-semibold text-[#0B0C0E] mb-1">
                    Phone
                  </h3>
                  <a
                    href="tel:+16303555516"
                    className="text-[#0B0C0E]/70 text-sm md:text-base hover:text-[#C9A46B] transition-colors"
                  >
                    (630) 355-5516
                  </a>
                </div>
              </div>

              {/* Hours */}
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-full bg-[#0B0C0E]/10 flex items-center justify-center flex-shrink-0">
                  <Clock className="w-5 h-5 text-[#0B0C0E]" />
                </div>
                <div>
                  <h3 className="font-display font-semibold text-[#0B0C0E] mb-1">
                    Hours
                  </h3>
                  <div className="text-[#0B0C0E]/70 text-sm md:text-base space-y-1">
                    <p>Tue–Thu: 12–2:30pm, 5–9pm</p>
                    <p>Fri: 12–2:30pm, 5–10pm</p>
                    <p>Sat–Sun: 1–10pm</p>
                    <p className="text-[#0B0C0E]/50">Mon: Closed</p>
                  </div>
                </div>
              </div>

              {/* Parking Note */}
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-full bg-[#0B0C0E]/10 flex items-center justify-center flex-shrink-0">
                  <Car className="w-5 h-5 text-[#0B0C0E]" />
                </div>
                <div>
                  <h3 className="font-display font-semibold text-[#0B0C0E] mb-1">
                    Parking
                  </h3>
                  <p className="text-[#0B0C0E]/70 text-sm md:text-base">
                    Street + garage parking nearby
                  </p>
                </div>
              </div>

              {/* CTAs */}
              <div className="flex flex-col sm:flex-row gap-4 pt-4">
                <a
                  href="tel:+16303555516"
                  className="inline-flex items-center justify-center px-8 py-3 bg-[#C9A46B] text-[#0B0C0E] font-semibold text-sm rounded-lg hover:bg-[#b8945a] transition-colors"
                >
                  Reserve a Table
                </a>
                <a
                  href="tel:+16303555516"
                  className="inline-flex items-center justify-center px-8 py-3 border border-[#0B0C0E]/25 text-[#0B0C0E] font-semibold text-sm rounded-lg hover:border-[#C9A46B] hover:text-[#C9A46B] transition-colors"
                >
                  Call
                </a>
              </div>
            </div>
          </div>

          {/* Right Column - Map */}
          <div
            ref={mapRef}
            className="rounded-xl overflow-hidden shadow-xl border border-[#0B0C0E]/10"
            style={{ height: '400px', minHeight: '400px' }}
          >
            <iframe
              src="https://maps.google.com/maps?q=109+S+Main+St,+Naperville,+IL+60540&t=&z=16&ie=UTF8&iwloc=&output=embed"
              width="100%"
              height="100%"
              style={{ border: 0, filter: 'grayscale(20%) contrast(1.1)' }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="IKKAI Location"
            />
          </div>
        </div>

        {/* Footer */}
        <div className="mt-20 pt-8 border-t border-[#0B0C0E]/10">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-[#0B0C0E]/50 text-sm">
              © 2026 IKKAI Japanese Restaurant. All rights reserved.
            </p>
            <div className="flex items-center gap-6">
              <a href="#" className="text-[#0B0C0E]/50 text-sm hover:text-[#C9A46B] transition-colors">
                Privacy
              </a>
              <a href="#" className="text-[#0B0C0E]/50 text-sm hover:text-[#C9A46B] transition-colors">
                Terms
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default VisitSection;

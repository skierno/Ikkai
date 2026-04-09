import { useEffect, useRef, useLayoutEffect } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import HeroSection from './sections/HeroSection';
import MenuSection from './sections/MenuSection';
import GallerySection from './sections/GallerySection';
import VisitSection from './sections/VisitSection';
import PersistentNav from './components/PersistentNav';

gsap.registerPlugin(ScrollTrigger);

function App() {
  const mainRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    // Wait for all sections to mount and create their ScrollTriggers
    const timer = setTimeout(() => {
      const pinned = ScrollTrigger.getAll()
        .filter(st => st.vars.pin)
        .sort((a, b) => a.start - b.start);
      
      const maxScroll = ScrollTrigger.maxScroll(window);
      
      if (!maxScroll || pinned.length === 0) return;

      const pinnedRanges = pinned.map(st => ({
        start: st.start / maxScroll,
        end: (st.end ?? st.start) / maxScroll,
        center: (st.start + ((st.end ?? st.start) - st.start) * 0.5) / maxScroll,
      }));

      ScrollTrigger.create({
        snap: {
          snapTo: (value: number) => {
            const inPinned = pinnedRanges.some(r => value >= r.start - 0.02 && value <= r.end + 0.02);
            if (!inPinned) return value;
            
            const target = pinnedRanges.reduce((closest, r) =>
              Math.abs(r.center - value) < Math.abs(closest - value) ? r.center : closest,
              pinnedRanges[0]?.center ?? 0
            );
            return target;
          },
          duration: { min: 0.15, max: 0.35 },
          delay: 0,
          ease: "power2.out"
        }
      });
    }, 500);

    return () => {
      clearTimeout(timer);
    };
  }, []);

  useEffect(() => {
    // Refresh ScrollTrigger on resize
    const handleResize = () => {
      ScrollTrigger.refresh();
    };

    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  return (
    <div ref={mainRef} className="relative">
      {/* Noise overlay */}
      <div className="noise-overlay" />
      
      {/* Vignette */}
      <div className="vignette" />
      
      {/* Persistent Navigation */}
      <PersistentNav />
      
      {/* Sections */}
      <main className="relative">
        {/* Section 1: Hero - IKKAI */}
        <HeroSection />
        
        {/* Section 2: SUSHI */}
        <MenuSection
          id="section-sushi"
          headline="SUSHI"
          panelTitle="Nigiri & Sashimi"
          imageSrc="/nigiri_set.jpg"
          items={[
            { name: "Chef's Omakase (8 pcs)", price: "$38" },
            { name: "Salmon (2 pcs)", price: "$7" },
            { name: "Tuna (2 pcs)", price: "$8" },
            { name: "Yellowtail (2 pcs)", price: "$9" },
            { name: "Eel (2 pcs)", price: "$9" },
            { name: "Scallop (2 pcs)", price: "$10" },
          ]}
          note="Ask about today's specials"
          zIndex={20}
        />
        
        {/* Section 3: MAKI */}
        <MenuSection
          id="section-maki"
          headline="MAKI"
          panelTitle="Classic & House Rolls"
          imageSrc="/maki_roll.jpg"
          items={[
            { name: "Cucumber Maki", price: "$5" },
            { name: "Avocado Maki", price: "$6" },
            { name: "Spicy Tuna Roll", price: "$9" },
            { name: "Salmon Roll", price: "$9" },
            { name: "IKKAI Roll", price: "$14" },
            { name: "Rainbow Roll", price: "$16" },
          ]}
          zIndex={30}
        />
        
        {/* Section 4: NIGIRI */}
        <MenuSection
          id="section-nigiri"
          headline="NIGIRI"
          panelTitle="Premium Cuts"
          imageSrc="/nigiri_closeup.jpg"
          items={[
            { name: "Otoro (fatty tuna)", price: "$14" },
            { name: "Chu-toro", price: "$12" },
            { name: "Amaebi (sweet shrimp)", price: "$11" },
            { name: "Uni (sea urchin)", price: "MP" },
            { name: "Tamago", price: "$5" },
            { name: "Inari (tofu pocket)", price: "$5" },
          ]}
          zIndex={40}
        />
        
        {/* Section 5: SALADS */}
        <MenuSection
          id="section-salads"
          headline="SALADS"
          panelTitle="Starters & Salads"
          imageSrc="/seaweed_salad.jpg"
          items={[
            { name: "Seaweed Salad", price: "$6" },
            { name: "Cucumber Sunomono", price: "$6" },
            { name: "Avocado Salad", price: "$8" },
            { name: "Crab Salad", price: "$10" },
            { name: "Edamame", price: "$5" },
            { name: "Miso Soup", price: "$4" },
          ]}
          zIndex={50}
        />
        
        {/* Section 6: DESSERTS */}
        <MenuSection
          id="section-desserts"
          headline="DESSERTS"
          panelTitle="Sweet Finish"
          imageSrc="/mochi_dessert.jpg"
          items={[
            { name: "Matcha Ice Cream", price: "$6" },
            { name: "Mochi Ice Cream (3 pcs)", price: "$7" },
            { name: "Black Sesame Panna Cotta", price: "$8" },
            { name: "Yuzu Sorbet", price: "$6" },
          ]}
          zIndex={60}
        />
        
        {/* Section 7: DRINKS */}
        <MenuSection
          id="section-drinks"
          headline="DRINKS"
          panelTitle="Drinks"
          imageSrc="/sake_pour.jpg"
          items={[
            { name: "Hot Sake (carafe)", price: "$12" },
            { name: "Cold Sake (carafe)", price: "$14" },
            { name: "Japanese Beer", price: "$8" },
            { name: "Green Tea", price: "$4" },
            { name: "Plum Wine", price: "$9" },
            { name: "Japanese Highball", price: "$11" },
          ]}
          zIndex={70}
        />
        
        {/* Section 8: GALLERY */}
        <GallerySection />
        
        {/* Section 9: VISIT */}
        <VisitSection />
      </main>
    </div>
  );
}

export default App;

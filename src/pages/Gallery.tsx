import { useState } from "react";
import { motion, AnimatePresence, useScroll, useTransform } from "motion/react";
import { useRef } from "react";
import { AnimatedText } from "../components/ui/AnimatedText";

const categories = ["All", "Lashes & Brows", "Tattoos", "Braces"];

const galleryImages = [
  { id: 1, src: "https://images.unsplash.com/photo-1549439602-43ebca2327af?auto=format&fit=crop&q=80&w=800", category: "Lashes & Brows", span: "row-span-2" },
  { id: 2, src: "https://images.unsplash.com/photo-1598371839696-5e5bb00fc538?auto=format&fit=crop&q=80&w=800", category: "Tattoos", span: "row-span-1" },
  { id: 3, src: "https://images.unsplash.com/photo-1609840114035-3c981b782dfe?auto=format&fit=crop&q=80&w=800", category: "Braces", span: "row-span-1" },
  { id: 4, src: "https://images.unsplash.com/photo-1512496015851-a1fbbfc6d46c?auto=format&fit=crop&q=80&w=800", category: "Lashes & Brows", span: "row-span-1" },
  { id: 5, src: "https://images.unsplash.com/photo-1611604548018-d56bbd85d681?auto=format&fit=crop&q=80&w=800", category: "Tattoos", span: "row-span-2" },
  { id: 6, src: "https://images.unsplash.com/photo-1596704017254-9b121068fb31?auto=format&fit=crop&q=80&w=800", category: "Lashes & Brows", span: "row-span-1" },
];

export function Gallery() {
  const [activeCategory, setActiveCategory] = useState("All");
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({ target: containerRef, offset: ["start start", "end start"] });
  const heroY = useTransform(scrollYProgress, [0, 1], ["0%", "50%"]);

  const filteredImages = activeCategory === "All" 
    ? galleryImages 
    : galleryImages.filter(img => img.category === activeCategory);

  return (
    <div className="flex flex-col relative" ref={containerRef}>
      {/* Hero Section */}
      <section className="bg-charcoal text-alabaster pt-40 pb-32 md:pt-48 md:pb-40 px-4 md:px-6 relative overflow-hidden h-[60vh] min-h-[450px] flex items-center justify-center">
        <motion.div 
          style={{ y: heroY }}
          className="absolute inset-0 opacity-40 bg-[url('https://images.unsplash.com/photo-1582090124840-02bcac4fb8e9?auto=format&fit=crop&q=80&w=2000')] bg-cover bg-center mix-blend-luminosity"
        ></motion.div>
        
        <div className="absolute inset-0 bg-gradient-to-b from-charcoal/90 via-transparent to-charcoal"></div>
        <div className="absolute inset-x-0 bottom-0 top-1/2 bg-gradient-to-t from-charcoal to-transparent pointer-events-none z-10"></div>
        
        <div className="max-w-4xl mx-auto text-center relative z-20 w-full mt-10">
          <AnimatedText 
            text="The Lookbook." 
            className="text-5xl md:text-7xl lg:text-[7rem] font-serif mb-6 font-light drop-shadow-2xl text-white tracking-tight"
          />
          <motion.p
            initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4, duration: 1 }}
            className="text-lg md:text-xl font-light text-alabaster/70 max-w-2xl mx-auto leading-relaxed tracking-wide font-sans mt-4"
          >
            Curated artistry. Browse our portfolio of previous transformations, refined to perfection.
          </motion.p>
        </div>
      </section>

      {/* Main Content Section */}
      <section className="py-24 md:py-32 px-4 md:px-6 max-w-7xl mx-auto w-full relative z-30 bg-alabaster rounded-t-[3rem] md:rounded-t-[5rem] -mt-16 md:-mt-24 shadow-[0_-20px_50px_rgba(0,0,0,0.2)] blur-0">
        <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-rosegold/5 rounded-bl-[100%] pointer-events-none"></div>
        
        <div className="relative z-10">
          <div className="flex flex-wrap justify-center gap-4 mb-16 md:mb-24">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-8 py-3 rounded-full uppercase tracking-wider text-xs transition-colors duration-500 font-medium ${activeCategory === cat ? 'bg-rosegold text-white drop-shadow-md' : 'bg-transparent text-charcoal/50 border border-charcoal/10 hover:border-rosegold hover:text-rosegold'}`}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8 auto-rows-[300px]">
            <AnimatePresence mode="popLayout">
              {filteredImages.map((img) => (
                <motion.div
                  layout
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ duration: 0.5, ease: "easeOut" }}
                  key={img.id}
                  className={`relative group overflow-hidden rounded-[2rem] bg-charcoal/5 ${img.span} shadow-md hover:shadow-2xl transition-all duration-700`}
                >
                  <img 
                    src={img.src} 
                    alt={`${img.category} transformation`}
                    className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105 mix-blend-luminosity hover:mix-blend-normal hover:grayscale-0 grayscale transition-all"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-charcoal/90 via-charcoal/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex flex-col justify-end p-8">
                     <span className="text-white font-serif italic text-3xl drop-shadow-md transform translate-y-4 group-hover:translate-y-0 transition-transform duration-500 font-light">{img.category}</span>
                     <span className="text-rosegold uppercase tracking-[0.2em] text-[10px] mt-2 block opacity-0 group-hover:opacity-100 transition-opacity duration-700 delay-100">Bespoke Procedure</span>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>
        </div>
      </section>
    </div>
  );
}

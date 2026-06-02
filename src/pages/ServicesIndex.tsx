import { services } from "../data/services";
import { Link } from "react-router-dom";
import { motion, useScroll, useTransform } from "motion/react";
import { ArrowRight, Star } from "lucide-react";
import { useRef } from "react";
import { AnimatedText } from "../components/ui/AnimatedText";

export function ServicesIndex() {
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({ target: containerRef, offset: ["start start", "end start"] });
  const heroY = useTransform(scrollYProgress, [0, 1], ["0%", "50%"]);

  return (
    <div className="flex flex-col relative" ref={containerRef}>
      {/* Hero Section */}
      <section className="bg-charcoal text-alabaster pt-40 pb-32 md:pt-48 md:pb-40 px-4 md:px-6 relative overflow-hidden h-[70vh] min-h-[500px] flex items-center justify-center">
        <motion.div 
          style={{ y: heroY }}
          className="absolute inset-0 opacity-30 bg-[url('https://images.unsplash.com/photo-1512496015851-a1dc8a4715f5?auto=format&fit=crop&q=80&w=2000')] bg-cover bg-center mix-blend-luminosity"
        ></motion.div>
        
        <div className="absolute inset-0 bg-gradient-to-b from-charcoal/80 via-transparent to-charcoal"></div>
        <div className="absolute inset-x-0 bottom-0 top-1/2 bg-gradient-to-t from-charcoal to-transparent pointer-events-none z-10"></div>
        
        <div className="max-w-4xl mx-auto text-center relative z-20 w-full mt-10">
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 1 }}
            className="flex items-center justify-center gap-3 mb-6"
          >
            <Star className="w-4 h-4 text-rosegold" strokeWidth={1.5} />
            <span className="text-rosegold uppercase tracking-[0.25em] text-xs font-medium">
              Bespoke Artistry
            </span>
            <Star className="w-4 h-4 text-rosegold" strokeWidth={1.5} />
          </motion.div>
          <AnimatedText 
            text="The Repertoire." 
            className="text-5xl md:text-7xl lg:text-[7rem] font-serif mb-6 md:mb-8 font-light drop-shadow-2xl text-white tracking-tight"
          />
          <motion.p
            initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4, duration: 1 }}
            className="text-lg md:text-2xl font-light text-alabaster/80 max-w-2xl mx-auto leading-relaxed tracking-wide font-sans mt-6"
          >
            A curated suite of specialized aesthetic treatments, designed for longevity, confidence, and quiet impact.
          </motion.p>
        </div>
      </section>

      {/* Services Grid Section */}
      <section className="py-24 md:py-32 px-4 md:px-6 max-w-7xl mx-auto w-full relative z-30 bg-alabaster rounded-t-[3rem] md:rounded-t-[5rem] -mt-16 md:-mt-24 shadow-[0_-20px_50px_rgba(0,0,0,0.2)] blur-0">
        <div className="absolute top-0 right-0 w-96 h-96 bg-rosegold/5 rounded-bl-[100%] pointer-events-none"></div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-16 lg:gap-24 relative z-10 mt-10">
          {services.map((service, i) => (
            <motion.div
              key={service.slug}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ delay: (i % 2) * 0.2, duration: 0.8 }}
              className={`group flex flex-col ${i % 2 !== 0 ? 'md:mt-24' : ''}`}
            >
              <Link to={`/services/${service.slug}`} className="block h-full">
                <div className="relative aspect-[4/5] overflow-hidden mb-10 rounded-[2rem] md:rounded-[3rem] shadow-xl group-hover:shadow-2xl transition-all duration-700 bg-charcoal">
                  <img 
                    src={service.heroImage} 
                    alt={service.title} 
                    className="w-full h-full object-cover opacity-90 transition-transform duration-1000 group-hover:scale-105 group-hover:opacity-100 mix-blend-luminosity hover:mix-blend-normal hover:grayscale-0 grayscale transition-all"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-charcoal/80 via-transparent to-transparent opacity-60 group-hover:opacity-80 transition-opacity duration-700"></div>
                  
                  <div className="absolute bottom-8 left-8 right-8 flex justify-between items-end">
                    <span className="bg-white/10 backdrop-blur-md border border-white/20 text-white px-5 py-2 uppercase tracking-[0.2em] text-[10px] font-semibold rounded-full group-hover:bg-rosegold group-hover:border-rosegold group-hover:text-charcoal transition-all duration-500">
                      View Details
                    </span>
                    <div className="w-12 h-12 rounded-full border border-white/30 flex items-center justify-center backdrop-blur-sm group-hover:border-rosegold group-hover:bg-rosegold/10 transition-colors duration-500">
                      <ArrowRight className="w-5 h-5 text-white group-hover:text-rosegold transition-colors duration-500" />
                    </div>
                  </div>
                </div>
                
                <h2 className="text-4xl md:text-5xl font-serif mb-4 text-charcoal group-hover:text-rosegold transition-colors duration-500 font-light px-2 relative inline-block">
                  {service.title}
                  <span className="block h-[1px] w-0 bg-rosegold mt-2 group-hover:w-full transition-all duration-700 ease-in-out"></span>
                </h2>
                <p className="text-charcoal/60 font-light text-lg md:text-xl mb-6 font-sans leading-relaxed px-2 mt-4">
                  {service.shortDescription}
                </p>
              </Link>
            </motion.div>
          ))}
        </div>
      </section>
    </div>
  );
}

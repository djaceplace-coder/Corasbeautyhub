import { motion, useScroll, useTransform } from "motion/react";
import { useRef } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, Star, Sparkles } from "lucide-react";
import { services } from "../data/services";
import { AnimatedText } from "../components/ui/AnimatedText";
import { TiltImage } from "../components/ui/TiltImage";

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: "easeOut" } }
};

export function Home() {
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({ target: containerRef, offset: ["start start", "end start"] });
  const heroY = useTransform(scrollYProgress, [0, 1], ["0%", "50%"]);
  const heroScale = useTransform(scrollYProgress, [0, 1], [1, 1.2]);
  
  return (
    <div className="flex flex-col relative" ref={containerRef}>
      {/* Hero Section - Sleek Photorealistic */}
      <section className="relative h-screen min-h-[700px] w-full flex items-center justify-center overflow-hidden">
        <motion.div 
          style={{ y: heroY, scale: heroScale }} 
          className="absolute inset-0 z-0 bg-charcoal"
        >
          <img 
            src="https://images.unsplash.com/photo-1522337660859-02fbefca4702?auto=format&fit=crop&q=80&w=2500" 
            alt="Flawless editorial beauty studio" 
            className="w-full h-full object-cover object-center mix-blend-luminosity opacity-80"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-charcoal via-charcoal/40 to-transparent"></div>
          <div className="absolute inset-0 bg-rosegold/10 mix-blend-overlay"></div>
        </motion.div>
        
        <div className="relative z-10 text-center px-4 md:px-6 w-full max-w-5xl mx-auto flex flex-col items-center mt-12 md:mt-20">
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }} 
            animate={{ opacity: 1, scale: 1 }} 
            transition={{ delay: 0.6, duration: 1, ease: "easeOut" }}
            className="flex items-center gap-3 mb-8 bg-white/5 backdrop-blur-md px-6 py-2.5 rounded-full border border-white/20 shadow-[0_0_30px_rgba(255,255,255,0.05)]"
          >
            <Sparkles className="w-4 h-4 text-rosegold" strokeWidth={1.5} />
            <span className="text-alabaster uppercase tracking-[0.25em] text-[10px] md:text-xs font-medium">
              The Standard in Subtle Luxury
            </span>
          </motion.div>
          
          <div className="text-5xl md:text-7xl lg:text-[7.5rem] font-serif text-alabaster leading-[1.1] mb-8 drop-shadow-2xl">
            <AnimatedText text="Elevate Your" className="inline-block mr-4" />
            <br className="hidden md:block"/>
            <AnimatedText text="Everyday Aesthetics" className="italic font-light text-rosegold" />
          </div>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.4, duration: 1, ease: "easeOut" }}
            className="text-alabaster/80 text-lg md:text-2xl max-w-2xl font-light mb-12 tracking-wide font-sans"
          >
            Meticulously engineered permanent makeup, lashes, and aesthetics tailored to your unique bone structure.
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 20 }} 
            animate={{ opacity: 1, y: 0 }} 
            transition={{ delay: 1.6, duration: 0.8, ease: "easeOut" }}
          >
            <Link 
              to="/services" 
              className="inline-flex items-center gap-4 bg-white/10 backdrop-blur-sm border border-white/30 text-white px-10 py-5 uppercase tracking-[0.2em] text-xs md:text-sm font-semibold hover:bg-rosegold hover:border-rosegold transition-all duration-500 rounded-full hover:shadow-[0_0_40px_rgba(212,175,55,0.4)] group hover:-translate-y-1 overflow-hidden relative"
            >
              <span className="relative z-10 text-white">Book Your Experience</span>
              <ArrowRight className="w-5 h-5 text-white group-hover:translate-x-2 transition-transform duration-500 ease-out relative z-10" />
              <div className="absolute inset-0 bg-rosegold scale-x-0 group-hover:scale-x-100 origin-left transition-transform duration-500 ease-out z-0"></div>
            </Link>
          </motion.div>
        </div>

        {/* Ambient floating elements */}
        <motion.div 
          animate={{ y: [0, -20, 0], opacity: [0.3, 0.6, 0.3] }}
          transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
          className="absolute bottom-20 right-[15%] w-64 h-64 bg-rosegold/20 rounded-full blur-[100px] pointer-events-none"
        />
        <motion.div 
          animate={{ y: [0, 30, 0], opacity: [0.2, 0.5, 0.2] }}
          transition={{ duration: 7, repeat: Infinity, ease: "easeInOut", delay: 1 }}
          className="absolute top-40 left-[10%] w-96 h-96 bg-white/10 rounded-full blur-[120px] pointer-events-none"
        />
      </section>

      {/* Infinite Marquee */}
      <section className="py-6 md:py-8 bg-charcoal text-rosegold-light overflow-hidden border-b border-rosegold/10 shadow-inner relative z-20">
        <div className="flex whitespace-nowrap overflow-hidden items-center">
          <div className="flex items-center gap-12 animate-marquee shrink-0 px-6">
            <span className="text-xl md:text-2xl font-serif italic font-light">Flawless Arches</span> <Star className="w-3 h-3 text-rosegold shrink-0"/>
            <span className="text-sm md:text-sm font-sans uppercase tracking-[0.3em]">Bespoke Artistry</span> <Star className="w-3 h-3 text-rosegold shrink-0"/>
            <span className="text-xl md:text-2xl font-serif italic font-light">Lip Blush Perfection</span> <Star className="w-3 h-3 text-rosegold shrink-0"/>
            <span className="text-sm md:text-sm font-sans uppercase tracking-[0.3em]">Minimalist Luxury</span> <Star className="w-3 h-3 text-rosegold shrink-0"/>
            <span className="text-xl md:text-2xl font-serif italic font-light">Effortless Morning</span> <Star className="w-3 h-3 text-rosegold shrink-0"/>
            <span className="text-sm md:text-sm font-sans uppercase tracking-[0.3em]">Clinical Standards</span> <Star className="w-3 h-3 text-rosegold shrink-0"/>
          </div>
          <div className="flex items-center gap-12 animate-marquee shrink-0 px-6" aria-hidden="true">
            <span className="text-xl md:text-2xl font-serif italic font-light">Flawless Arches</span> <Star className="w-3 h-3 text-rosegold shrink-0"/>
            <span className="text-sm md:text-sm font-sans uppercase tracking-[0.3em]">Bespoke Artistry</span> <Star className="w-3 h-3 text-rosegold shrink-0"/>
            <span className="text-xl md:text-2xl font-serif italic font-light">Lip Blush Perfection</span> <Star className="w-3 h-3 text-rosegold shrink-0"/>
            <span className="text-sm md:text-sm font-sans uppercase tracking-[0.3em]">Minimalist Luxury</span> <Star className="w-3 h-3 text-rosegold shrink-0"/>
            <span className="text-xl md:text-2xl font-serif italic font-light">Effortless Morning</span> <Star className="w-3 h-3 text-rosegold shrink-0"/>
            <span className="text-sm md:text-sm font-sans uppercase tracking-[0.3em]">Clinical Standards</span> <Star className="w-3 h-3 text-rosegold shrink-0"/>
          </div>
        </div>
      </section>

      {/* Services Teaser */}
      <section className="py-24 md:py-32 px-4 md:px-6 max-w-7xl mx-auto w-full relative z-20 bg-alabaster">
        <div className="absolute top-0 right-0 w-96 h-96 bg-rosegold/5 rounded-bl-[100%] pointer-events-none"></div>

        <div className="flex flex-col lg:flex-row justify-between items-start lg:items-end mb-16 md:mb-24 gap-12 relative z-10">
          <div className="max-w-2xl">
            <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} className="flex items-center gap-4 mb-6">
               <span className="h-[2px] w-12 bg-rosegold block"></span>
               <span className="uppercase text-xs font-semibold tracking-[0.2em] text-charcoal/70">The Repertoire</span>
            </motion.div>
            <motion.h2 initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} className="text-5xl md:text-6xl lg:text-7xl font-serif mb-6 md:mb-8 font-light">Curated <span className="italic text-rosegold">Services</span></motion.h2>
            <motion.p initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} className="text-charcoal/70 font-light text-lg md:text-xl leading-relaxed font-sans mt-4">
              A meticulously designed suite of treatments merging advanced technical procedures with unparalleled luxury care. No shortcuts, just mastery.
            </motion.p>
          </div>
          <Link to="/services" className="shrink-0 flex items-center gap-3 px-8 py-4 rounded-full border border-charcoal/30 uppercase text-xs font-medium tracking-[0.2em] hover:bg-charcoal hover:text-white transition-all duration-500 overflow-hidden group">
            <span className="relative z-10">Explore All</span> 
            <ArrowRight className="w-4 h-4 group-hover:translate-x-2 transition-transform duration-500 ease-out relative z-10" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-12">
          {services.slice(0, 3).map((service, i) => (
            <motion.div 
              key={service.id}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-50px" }}
              variants={{
                hidden: { opacity: 0, y: 50 },
                visible: { opacity: 1, y: 0, transition: { duration: 1, delay: i * 0.2, ease: [0.16, 1, 0.3, 1] } }
              }}
              className="group cursor-pointer flex flex-col"
            >
              <Link to={`/services/${service.slug}`} className="block h-full">
                <div className="relative aspect-[3/4] overflow-hidden mb-8 rounded-full shadow-lg group-hover:shadow-2xl transition-all duration-700">
                  <img 
                    src={service.heroImage} 
                    alt={service.title}
                    className="w-full h-full object-cover transition-transform duration-[2s] group-hover:scale-110 ease-out"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-charcoal/60 via-transparent to-transparent opacity-80 group-hover:opacity-100 transition-opacity duration-700"></div>
                  
                  <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                    <div className="bg-white/95 backdrop-blur-md px-8 py-4 rounded-full shadow-2xl opacity-0 scale-90 group-hover:opacity-100 group-hover:scale-100 transition-all duration-500 ease-out">
                      <span className="text-charcoal uppercase tracking-[0.2em] text-xs font-semibold">
                        Discover & Book
                      </span>
                    </div>
                  </div>
                </div>
                <h3 className="font-serif text-3xl md:text-4xl mb-4 text-charcoal group-hover:text-rosegold transition-colors duration-500 text-center font-light">{service.title}</h3>
                <p className="text-charcoal/60 font-light text-base md:text-lg leading-relaxed text-center font-sans tracking-wide px-4">{service.shortDescription}</p>
              </Link>
            </motion.div>
          ))}
        </div>
      </section>

      {/* The Hub Difference - Parallax Floating Aesthetics */}
      <section className="relative py-24 md:py-40 overflow-hidden bg-charcoal text-alabaster shadow-2xl z-30 rounded-t-[3rem] md:rounded-t-[5rem] -mt-10">
        <div className="absolute inset-0 bg-rosegold/5 mix-blend-screen"></div>
        <div className="absolute top-1/2 left-0 -translate-y-1/2 w-[800px] h-[800px] rounded-full bg-gradient-to-br from-rosegold/20 to-transparent blur-[120px] opacity-40 pointer-events-none"></div>
        
        <div className="max-w-7xl mx-auto px-4 md:px-6 grid grid-cols-1 lg:grid-cols-12 gap-16 md:gap-24 items-center relative z-10">
          <motion.div 
            initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-100px" }} variants={fadeUp}
            className="lg:col-span-5 order-2 lg:order-1 relative"
          >
            <TiltImage 
              src="https://images.unsplash.com/photo-1616683693504-3ea7e9ad6fec?auto=format&fit=crop&q=80&w=1500" 
              alt="Studio interior" 
              className="aspect-[4/5] rounded-full md:rounded-[4rem] border border-rosegold/20"
            />
            
            <motion.div 
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.5, duration: 1 }}
              viewport={{ once: true }}
              className="absolute -bottom-8 -right-4 md:bottom-12 md:-right-16 bg-white/10 backdrop-blur-xl border border-white/20 p-8 md:p-10 max-w-[280px] md:max-w-[340px] rounded-full min-h-[280px] md:min-h-[340px] flex flex-col justify-center shadow-2xl z-20 text-center"
            >
              <Star className="w-8 h-8 md:w-10 md:h-10 text-rosegold mb-5 mx-auto" strokeWidth={1} />
              <p className="font-serif italic text-lg md:text-xl leading-relaxed text-alabaster drop-shadow-md px-2">
                "The absolute pinnacle of luxury. Cora's elevated my entire morning routine."
              </p>
              <div className="mt-6 flex flex-col gap-2 items-center">
                <span className="text-[10px] md:text-xs tracking-[0.2em] uppercase font-semibold text-rosegold-light">Vogue Editorial</span>
                <div className="flex gap-1 text-rosegold">
                   <Star className="w-3 h-3 fill-current" /><Star className="w-3 h-3 fill-current" /><Star className="w-3 h-3 fill-current" /><Star className="w-3 h-3 fill-current" /><Star className="w-3 h-3 fill-current" />
                </div>
              </div>
            </motion.div>
          </motion.div>
          
          <motion.div 
            initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-100px" }} variants={fadeUp}
            className="lg:col-span-7 order-1 lg:order-2 lg:pl-16 flex flex-col items-start lg:items-start text-center lg:text-left"
          >
            <AnimatedText text="The Hub Difference." className="text-5xl md:text-7xl lg:text-[5.5rem] font-serif mb-10 leading-[1.1] font-light" />
            <div className="space-y-8 text-alabaster/70 text-xl font-light leading-relaxed mb-12 font-sans tracking-wide">
              <p>
                In a world of fast-fashion beauty, we stand for <span className="text-rosegold-light italic font-serif text-2xl">enduring elegance</span>. Our artists are internationally trained minimalists who understand that true aesthetic enhancement shouldn't look 'done'—it should whisper perfection.
              </p>
              <p>
                From our strict clinical sterilization protocols to our bespoke pigment blending, every detail of your experience in The Hub is carefully orchestrated to cultivate effortless confidence.
              </p>
            </div>
            <Link to="/about" className="inline-flex items-center gap-4 uppercase font-medium tracking-[0.2em] text-sm text-white group overflow-hidden border border-white/20 rounded-full px-8 py-4 hover:border-rosegold hover:bg-rosegold/10 transition-colors duration-500">
              <span className="relative">Read Our Philosophy</span>
              <ArrowRight className="w-5 h-5 text-rosegold group-hover:translate-x-2 transition-transform duration-500 ease-out" />
            </Link>
          </motion.div>
        </div>
      </section>
    </div>
  );
}

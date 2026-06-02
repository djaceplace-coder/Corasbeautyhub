import { motion, useScroll, useTransform } from "motion/react";
import { useRef } from "react";
import { Link } from "react-router-dom";
import { AnimatedText } from "../components/ui/AnimatedText";

export function About() {
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({ target: containerRef, offset: ["start start", "end start"] });
  const heroY = useTransform(scrollYProgress, [0, 1], ["0%", "40%"]);

  const fadeUp = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: "easeOut" } }
  };

  return (
    <div className="flex flex-col relative" ref={containerRef}>
      {/* Hero */}
      <section className="bg-charcoal text-alabaster pt-32 pb-24 md:pt-48 md:pb-32 px-4 md:px-6 relative overflow-hidden h-[80vh] min-h-[600px] flex items-center">
        <motion.div 
          style={{ y: heroY }}
          className="absolute inset-0 opacity-20 bg-[url('https://images.unsplash.com/photo-1570174006382-148305ce4972?auto=format&fit=crop&q=80&w=2000')] bg-cover bg-center mix-blend-screen"
        ></motion.div>
        
        <div className="absolute inset-0 bg-gradient-to-b from-charcoal/80 via-transparent to-charcoal"></div>

        <div className="max-w-4xl mx-auto text-center relative z-10 w-full">
          <AnimatedText 
            text="The Art of Subtlety." 
            className="text-5xl md:text-7xl lg:text-[7rem] font-serif mb-6 md:mb-10 font-light drop-shadow-2xl tracking-tight text-white"
          />
          <motion.p 
            initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.6, duration: 1 }}
            className="text-lg md:text-xl lg:text-3xl font-light text-alabaster/80 max-w-3xl mx-auto leading-relaxed tracking-wide font-sans mt-8"
          >
            Founded on the principle that aesthetic enhancements should elevate your natural architecture, not mask it. 
          </motion.p>
        </div>
      </section>

      {/* Founder's Note */}
      <section className="py-24 md:py-40 px-4 md:px-6 max-w-7xl mx-auto relative z-20 bg-alabaster rounded-t-[3rem] md:rounded-t-[5rem] -mt-10 blur-0 shadow-2xl">
        {/* Decorative brush stroke */}
        <div className="absolute top-1/4 -left-32 w-96 h-96 bg-rosegold/10 blur-[120px] rounded-full pointer-events-none"></div>
        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-center">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-100px" }} variants={fadeUp}>
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-serif mb-10 font-light text-charcoal">A Note from the <span className="italic text-rosegold">Founder</span></h2>
            <div className="space-y-8 text-charcoal/80 text-lg md:text-xl font-light leading-relaxed font-sans">
              <p>
                "I built Cora's Beauty Hub because I saw a gap in the market for ambitious, modern women. We don't have hours to spend in front of a mirror, yet we demand to look polished and commanding in any professional setting."
              </p>
              <p>
                "Our studio is a sanctuary where clinical precision meets artistic luxury. Whether it is perfect brow symmetry, a subtle lip blush, or flawless fine-line art, my promise to you is absolute dedication to craft."
              </p>
              <img src="/logo.png" alt="Cora's Signature" className="h-16 md:h-20 lg:h-24 mt-16 object-contain drop-shadow-sm" onError={(e) => e.currentTarget.style.display = 'none'} />
            </div>
          </motion.div>
          
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, ease: "easeOut" }}
            viewport={{ once: true }}
            className="aspect-[3/4] relative rounded-full md:rounded-[4rem] overflow-hidden shadow-[0_20px_50px_rgba(212,175,55,0.15)] group"
          >
            <div className="absolute inset-0 bg-rosegold/10 mix-blend-overlay z-10 transition-opacity duration-700 group-hover:opacity-0"></div>
            <img src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=1500" alt="Founder portrait" className="w-full h-full object-cover transition-transform duration-[2s] group-hover:scale-105" />
          </motion.div>
        </div>
      </section>

      {/* The Space & Standards */}
      <section className="bg-charcoal text-alabaster py-32 md:py-48 px-4 md:px-6 relative overflow-hidden rounded-t-[3rem] md:rounded-t-[5rem] -mt-10 z-30">
        <div className="absolute top-0 right-0 w-[80%] h-full bg-rosegold/5 rounded-bl-[100%] transform origin-top-right pointer-events-none"></div>
        <div className="absolute bottom-[-200px] left-[-200px] w-96 h-96 bg-rosegold/20 blur-[150px] rounded-full pointer-events-none"></div>

        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-16 relative z-10">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} className="lg:col-span-4">
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-serif mb-6 leading-[1.2] font-light">Our Uncompromising <br/><span className="text-rosegold italic">Standards</span></h2>
            <div className="h-[2px] w-24 bg-rosegold mt-10"></div>
          </motion.div>
          
          <div className="lg:col-span-8 grid grid-cols-1 md:grid-cols-2 gap-12 lg:gap-16">
            <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={{ hidden: { opacity: 0, y: 30 }, visible: { opacity: 1, y: 0, transition: { delay: 0.1, duration: 0.8 } } }} className="space-y-4">
              <span className="text-rosegold font-serif italic text-3xl">01</span>
              <h3 className="text-lg md:text-xl font-medium tracking-[0.2em] uppercase text-alabaster">Clinical Serenity</h3>
              <p className="font-light text-alabaster/60 leading-relaxed font-sans text-base md:text-lg">
                We bridge the gap between a high-end spa and a sterile clinical environment. For invasive procedures like tattoos and microblading, we utilize hospital-grade sterilization protocols to guarantee safety.
              </p>
            </motion.div>
            <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={{ hidden: { opacity: 0, y: 30 }, visible: { opacity: 1, y: 0, transition: { delay: 0.2, duration: 0.8 } } }} className="space-y-4">
              <span className="text-rosegold font-serif italic text-3xl">02</span>
              <h3 className="text-lg md:text-xl font-medium tracking-[0.2em] uppercase text-alabaster">Premium Pigments</h3>
              <p className="font-light text-alabaster/60 leading-relaxed font-sans text-base md:text-lg">
                We only source vegan, cruelty-free, heavily vetted pigments that fade gracefully without migrating or turning ash-toned over time.
              </p>
            </motion.div>
            <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={{ hidden: { opacity: 0, y: 30 }, visible: { opacity: 1, y: 0, transition: { delay: 0.3, duration: 0.8 } } }} className="space-y-4 md:col-span-2 lg:w-3/4">
              <span className="text-rosegold font-serif italic text-3xl">03</span>
              <h3 className="text-lg md:text-xl font-medium tracking-[0.2em] uppercase text-alabaster">Bespoke Artistry</h3>
              <p className="font-light text-alabaster/60 leading-relaxed font-sans text-base md:text-lg">
                There are no stencils here. Every brow shape, lip contour, and fine-line tattoo is mapped specifically to your bone structure and personal aesthetic.
              </p>
            </motion.div>
          </div>
        </div>
      </section>
    </div>
  );
}

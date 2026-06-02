import { ArrowRight, MapPin, Phone, Mail, Clock } from "lucide-react";
import { motion, useScroll, useTransform } from "motion/react";
import { useRef } from "react";
import { AnimatedText } from "../components/ui/AnimatedText";

export function Contact() {
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({ target: containerRef, offset: ["start start", "end start"] });
  const heroY = useTransform(scrollYProgress, [0, 1], ["0%", "50%"]);

  return (
    <div className="flex flex-col relative" ref={containerRef}>
      {/* Hero Section */}
      <section className="bg-charcoal text-alabaster pt-40 pb-32 md:pt-48 md:pb-40 px-4 md:px-6 relative overflow-hidden h-[60vh] min-h-[450px] flex items-center justify-center">
        <motion.div 
          style={{ y: heroY }}
          className="absolute inset-0 opacity-40 bg-[url('https://images.unsplash.com/photo-1616683693504-3ea7e9ad6fec?auto=format&fit=crop&q=80&w=2000')] bg-cover bg-center mix-blend-luminosity"
        ></motion.div>
        
        <div className="absolute inset-0 bg-gradient-to-b from-charcoal/90 via-transparent to-charcoal"></div>
        <div className="absolute inset-x-0 bottom-0 top-1/2 bg-gradient-to-t from-charcoal to-transparent pointer-events-none z-10"></div>
        
        <div className="max-w-4xl mx-auto text-center relative z-20 w-full mt-10">
          <AnimatedText 
            text="Get In Touch." 
            className="text-5xl md:text-7xl lg:text-[7rem] font-serif mb-6 font-light drop-shadow-2xl text-white tracking-tight"
          />
          <motion.p
            initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4, duration: 1 }}
            className="text-lg md:text-xl font-light text-alabaster/70 max-w-2xl mx-auto leading-relaxed tracking-wide font-sans mt-4"
          >
            Looking to consult on a bespoke procedure or inquire about the Academy? Our concierge is ready to assist.
          </motion.p>
        </div>
      </section>

      {/* Main Content Section */}
      <section className="py-24 md:py-32 px-4 md:px-6 max-w-7xl mx-auto w-full relative z-30 bg-alabaster rounded-t-[3rem] md:rounded-t-[5rem] -mt-16 md:-mt-24 shadow-[0_-20px_50px_rgba(0,0,0,0.2)] blur-0">
        <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-rosegold/5 rounded-bl-[100%] pointer-events-none"></div>
        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 relative z-10 mt-10">
          
          <div className="space-y-16 lg:pt-10">
            <div className="space-y-12">
              <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="flex gap-6 items-start group">
                <div className="w-12 h-12 rounded-full border border-charcoal/10 flex items-center justify-center shrink-0 group-hover:bg-rosegold group-hover:border-rosegold transition-colors duration-500">
                  <MapPin className="w-5 h-5 text-charcoal/60 group-hover:text-white transition-colors duration-500" />
                </div>
                <div>
                  <h3 className="font-serif text-2xl mb-2 text-charcoal">The Studio</h3>
                  <p className="text-charcoal/60 font-light leading-relaxed font-sans text-lg">123 Luxury Avenue, Victoria Island<br/>Lagos, Nigeria</p>
                </div>
              </motion.div>
              
              <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.1 }} className="flex gap-6 items-start group">
                <div className="w-12 h-12 rounded-full border border-charcoal/10 flex items-center justify-center shrink-0 group-hover:bg-rosegold group-hover:border-rosegold transition-colors duration-500">
                  <Phone className="w-5 h-5 text-charcoal/60 group-hover:text-white transition-colors duration-500" />
                </div>
                <div>
                  <h3 className="font-serif text-2xl mb-2 text-charcoal">Direct Line</h3>
                  <p className="text-charcoal/60 font-light leading-relaxed font-sans text-lg">+234 816 912 7151</p>
                </div>
              </motion.div>
              
              <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.2 }} className="flex gap-6 items-start group">
                <div className="w-12 h-12 rounded-full border border-charcoal/10 flex items-center justify-center shrink-0 group-hover:bg-rosegold group-hover:border-rosegold transition-colors duration-500">
                  <Mail className="w-5 h-5 text-charcoal/60 group-hover:text-white transition-colors duration-500" />
                </div>
                <div>
                  <h3 className="font-serif text-2xl mb-2 text-charcoal">Email Inquiries</h3>
                  <p className="text-charcoal/60 font-light leading-relaxed font-sans text-lg">hello@corasbeautyhub.com.ng</p>
                </div>
              </motion.div>

              <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.3 }} className="flex gap-6 items-start group">
                <div className="w-12 h-12 rounded-full border border-charcoal/10 flex items-center justify-center shrink-0 group-hover:bg-rosegold group-hover:border-rosegold transition-colors duration-500">
                  <Clock className="w-5 h-5 text-charcoal/60 group-hover:text-white transition-colors duration-500" />
                </div>
                <div>
                  <h3 className="font-serif text-2xl mb-2 text-charcoal">Operating Hours</h3>
                  <p className="text-charcoal/60 font-light leading-relaxed font-sans text-lg">Tue - Sat: 10:00 AM – 6:00 PM<br/>Sun - Mon: Closed</p>
                </div>
              </motion.div>
            </div>
          </div>

          <motion.div 
             initial={{ opacity: 0, scale: 0.95 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }} transition={{ duration: 0.8 }}
             className="bg-charcoal text-alabaster p-10 md:p-14 lg:p-16 rounded-[2rem] md:rounded-[3rem] shadow-[0_20px_50px_rgba(0,0,0,0.15)] relative overflow-hidden flex flex-col justify-center h-full min-h-[500px]"
          >
            <div className="absolute inset-0 bg-rosegold/5 mix-blend-overlay"></div>
            <div className="absolute top-0 right-0 w-64 h-64 bg-rosegold/10 rounded-full blur-[80px] pointer-events-none"></div>
            
            <div className="relative z-10">
              <h3 className="font-serif text-4xl md:text-5xl mb-6 font-light drop-shadow-md">Connect Direct</h3>
              <p className="font-light text-alabaster/60 text-lg md:text-xl mb-12 font-sans leading-relaxed">
                For the fastest response, seamless appointment booking, and immediate consultation reach us directly on WhatsApp.
              </p>
              
              <a 
                href="https://wa.me/2348169127151" 
                target="_blank" 
                rel="noreferrer"
                className="group flex flex-col items-center justify-center p-8 bg-white/10 backdrop-blur-md border border-white/20 hover:bg-rosegold hover:border-rosegold transition-all duration-500 rounded-full hover:shadow-[0_0_40px_rgba(212,175,55,0.3)] w-full relative overflow-hidden"
              >
                <div className="absolute inset-0 bg-rosegold scale-x-0 group-hover:scale-x-100 origin-left transition-transform duration-500 ease-out"></div>
                <span className="uppercase tracking-[0.2em] text-[10px] md:text-xs mb-3 text-white/70 group-hover:text-charcoal/70 transition-colors relative z-10 hidden md:block">Concierge Service</span>
                <span className="font-serif text-2xl md:text-3xl text-white group-hover:text-charcoal transition-colors flex items-center gap-4 relative z-10 drop-shadow-md">
                   Message on WhatsApp <ArrowRight className="w-6 h-6 group-hover:translate-x-2 transition-transform" />
                </span>
              </a>
            </div>
          </motion.div>

        </div>
      </section>
    </div>
  );
}

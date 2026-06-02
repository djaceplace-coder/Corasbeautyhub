import { Link, useLocation } from "react-router-dom";
import { useState, useEffect } from "react";
import { Menu, X } from "lucide-react";
import { cn } from "../../lib/utils";
import { motion, AnimatePresence } from "motion/react";

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    setIsOpen(false);
  }, [location]);

  const navLinks = [
    { name: "Home", href: "/" },
    { name: "About", href: "/about" },
    { name: "Services", href: "/services" },
    { name: "Gallery", href: "/gallery" },
    { name: "Contact", href: "/contact" },
  ];

  return (
    <>
      <header className="fixed top-0 left-0 w-full z-50 pointer-events-none">
        <div className="absolute top-6 left-6 md:top-8 md:left-12 pointer-events-auto">
          <Link to="/" className="flex items-center group">
             <div className="h-14 md:h-20 w-auto relative flex items-center justify-start overflow-visible">
               <img 
                 src="/logo.png" 
                 alt="Cora's Beauty Hub Logo" 
                 className="h-full w-auto object-contain transition-transform duration-700 group-hover:scale-[1.03] origin-left drop-shadow-[0_4px_15px_rgba(0,0,0,0.1)]"
                 onError={(e) => {
                    e.currentTarget.style.display = 'none';
                    const fallback = document.getElementById('logo-fallback');
                    if(fallback) fallback.style.display = 'block';
                 }}
               />
               <span id="logo-fallback" className="hidden font-serif text-2xl md:text-3xl font-medium tracking-wide text-charcoal whitespace-nowrap bg-white/50 backdrop-blur-sm px-2 rounded-md">
                  Cora's <span className="text-rosegold italic">Beauty Hub</span>
               </span>
             </div>
          </Link>
        </div>

        <div className="absolute top-8 right-6 md:top-10 md:right-12 pointer-events-auto">
          <button
            className="group flex flex-col items-center justify-center w-14 h-14 bg-white/80 backdrop-blur-md rounded-full shadow-[0_0_20px_rgba(0,0,0,0.05)] border border-charcoal/5 hover:border-rosegold hover:bg-white transition-all duration-500 z-[60]"
            onClick={() => setIsOpen(true)}
            aria-label="Open menu"
          >
            <Menu className="w-6 h-6 text-charcoal group-hover:text-rosegold transition-colors duration-300" strokeWidth={1.5} />
          </button>
        </div>
      </header>

      {/* Fullscreen Menu Overlay */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5 }}
            className="fixed inset-0 z-[70] bg-charcoal text-alabaster flex flex-col items-center justify-center"
          >
            {/* Ambient Background Elements */}
            <div className="absolute top-0 right-0 w-1/2 h-full bg-rosegold/5 skew-x-[-20deg] transform origin-top-right pointer-events-none"></div>
            <div className="absolute bottom-20 left-10 w-96 h-96 bg-rosegold/10 rounded-full blur-[120px] pointer-events-none"></div>

            <button
              className="absolute top-8 right-6 md:top-10 md:right-12 p-4 text-alabaster group"
              onClick={() => setIsOpen(false)}
            >
              <X className="w-8 h-8 group-hover:rotate-90 transition-transform duration-500" strokeWidth={1} />
            </button>

            <nav className="flex flex-col items-center gap-6 md:gap-10 relative z-10">
              {navLinks.map((link, i) => (
                <motion.div
                  initial={{ opacity: 0, y: 40 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -40 }}
                  transition={{ delay: i * 0.1, duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                  key={link.name}
                  className="overflow-hidden"
                >
                  <Link
                    to={link.href}
                    className="text-5xl md:text-7xl font-serif text-alabaster hover:text-rosegold transition-colors duration-500 font-light flex items-center gap-4 group"
                  >
                    <span className="w-8 h-[2px] bg-rosegold scale-x-0 origin-left group-hover:scale-x-100 transition-transform duration-500 ease-out hidden md:block"></span>
                    {link.name}
                  </Link>
                </motion.div>
              ))}

              <motion.div
                 initial={{ opacity: 0, scale: 0.9 }}
                 animate={{ opacity: 1, scale: 1 }}
                 exit={{ opacity: 0, scale: 0.9 }}
                 transition={{ delay: navLinks.length * 0.1 + 0.2, duration: 0.8 }}
                 className="mt-12"
              >
                <Link
                  to="/services"
                  className="inline-block border border-rosegold/50 text-rosegold px-10 py-4 uppercase tracking-[0.2em] text-sm hover:bg-rosegold hover:text-charcoal transition-all duration-500 rounded-full"
                >
                  Book Appointment
                </Link>
              </motion.div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

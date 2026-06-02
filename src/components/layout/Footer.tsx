import { Link } from "react-router-dom";
import { Instagram, MapPin, Phone, Mail } from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-charcoal text-alabaster pt-20 pb-10">
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
        <div className="col-span-1 md:col-span-2">
          <h3 className="font-serif text-2xl mb-6 tracking-wide">Cora's <span className="text-rosegold italic">Beauty Hub</span></h3>
          <p className="text-alabaster/70 max-w-sm mb-8 font-light">
            Elevating your everyday aesthetics with meticulous precision, luxury comfort, and an unyielding commitment to art.
          </p>
          <div className="flex gap-4">
            <a href="https://instagram.com" target="_blank" rel="noreferrer" className="w-10 h-10 rounded-full border border-alabaster/20 flex items-center justify-center hover:border-rosegold hover:text-rosegold transition-colors">
              <Instagram className="w-4 h-4" />
            </a>
            <a href="https://wa.me/2348169127151" target="_blank" rel="noreferrer" className="w-10 h-10 rounded-full border border-alabaster/20 flex items-center justify-center hover:border-rosegold hover:text-rosegold transition-colors">
              <Phone className="w-4 h-4" />
            </a>
          </div>
        </div>

        <div>
          <h4 className="font-medium mb-6 uppercase tracking-wider text-sm opacity-50">Quick Links</h4>
          <ul className="space-y-4 font-light">
            <li><Link to="/about" className="hover:text-rosegold transition-colors block">Our Philosophy</Link></li>
            <li><Link to="/services" className="hover:text-rosegold transition-colors block">Services & Booking</Link></li>
            <li><Link to="/gallery" className="hover:text-rosegold transition-colors block">The Lookbook</Link></li>
            <li><Link to="/contact" className="hover:text-rosegold transition-colors block">Contact Us</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="font-medium mb-6 uppercase tracking-wider text-sm opacity-50">Visit Us</h4>
          <ul className="space-y-4 font-light text-alabaster/80">
            <li className="flex gap-3">
              <MapPin className="w-5 h-5 shrink-0 opacity-70" />
              <span>123 Luxury Avenue, Victoria Island, Lagos, Nigeria</span>
            </li>
            <li className="flex gap-3">
              <Phone className="w-5 h-5 shrink-0 opacity-70" />
              <span>+234 816 912 7151</span>
            </li>
            <li className="flex gap-3">
              <Mail className="w-5 h-5 shrink-0 opacity-70" />
              <span>hello@corasbeautyhub.com.ng</span>
            </li>
          </ul>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 border-t border-rosegold/10 pt-8 flex flex-col items-center md:items-start text-sm font-light text-alabaster/50">
        <div className="flex flex-col md:flex-row justify-between items-center w-full gap-4 text-center md:text-left">
          <p>&copy; {new Date().getFullYear()} Cora's Beauty Hub. All rights reserved.</p>
          <div className="flex gap-6 mt-2 md:mt-0">
            <Link to="#" className="hover:text-rosegold-light transition-colors">Privacy Policy</Link>
            <Link to="#" className="hover:text-rosegold-light transition-colors">Terms of Service</Link>
          </div>
        </div>
        <div className="mt-12 mb-4 w-full text-center group">
          <p className="text-[10px] md:text-xs tracking-[0.2em] uppercase opacity-40 group-hover:opacity-100 transition-opacity duration-300">
            Imagined by <a href="#" className="font-semibold text-rosegold hover:text-rosegold-light transition-colors relative after:content-[''] after:absolute after:-bottom-1 after:left-0 after:w-full after:h-px after:bg-rosegold-light after:opacity-0 group-hover:after:opacity-100 after:transition-opacity">Junestudio</a>
          </p>
        </div>
      </div>
    </footer>
  );
}

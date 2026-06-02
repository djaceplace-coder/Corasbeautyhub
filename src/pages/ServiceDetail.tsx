import { useParams, Link } from "react-router-dom";
import { getServiceBySlug } from "../data/services";
import { motion } from "motion/react";
import { useState } from "react";
import { DayPicker } from "react-day-picker";
import { format } from "date-fns";
import { ArrowLeft, CheckCircle2, ChevronDown, ChevronUp, Clock, CreditCard } from "lucide-react";

export function ServiceDetail() {
  const { slug } = useParams<{ slug: string }>();
  const service = getServiceBySlug(slug || "");

  const [selectedDate, setSelectedDate] = useState<Date>();
  const [selectedTime, setSelectedTime] = useState<string>("");
  const [activeFaq, setActiveFaq] = useState<number | null>(null);

  if (!service) {
    return <div className="py-32 text-center font-serif text-2xl">Service not found.</div>;
  }

  const timeSlots = ["10:00 AM", "11:30 AM", "01:00 PM", "03:00 PM", "05:00 PM"];

  const handleBooking = () => {
    if (!selectedDate || !selectedTime) return;
    const formattedDate = format(selectedDate, "EEEE, MMMM do, yyyy");
    
    // Custom messages
    let messagePrefix = `I am interested in booking an appointment for *${service.title}*.`;
    if (service.slug === 'training-academy') {
      messagePrefix = `I am ready to elevate my career and would like details on enrolling in the *${service.title}*.`;
    } else if (service.slug.includes('tattoo') || service.slug.includes('tattoos')) {
      messagePrefix = `I would like to book a consultation and session for *${service.title}* on ${formattedDate} at ${selectedTime}.`;
    }

    const phoneNumber = "2348169127151";
    const message = `Hello Cora's Beauty Hub! 🌟\n\n${messagePrefix}\n\n🗓️ Preferred Date: ${formattedDate}\n⏰ Preferred Time: ${selectedTime}\n\nPlease confirm availability and next steps.`;
    
    window.open(`https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`, "_blank");
  };

  return (
    <div className="flex flex-col">
      {/* Hero */}
      <section className="relative h-[65vh] min-h-[500px] w-full flex items-end overflow-hidden pb-16">
        <div className="absolute inset-0 z-0">
          <motion.img 
             initial={{ scale: 1.1 }}
             animate={{ scale: 1 }}
             transition={{ duration: 1.5, ease: "easeOut" }}
             src={service.heroImage} 
             alt={service.title} 
             className="w-full h-full object-cover mix-blend-luminosity opacity-80" 
          />
          <div className="absolute inset-0 bg-gradient-to-t from-charcoal via-charcoal/40 to-transparent"></div>
          <div className="absolute inset-0 bg-rosegold/10 mix-blend-overlay"></div>
        </div>
        <div className="relative z-10 p-4 pt-16 md:p-12 lg:p-16 max-w-7xl mx-auto w-full">
          <Link to="/services" className="inline-flex items-center gap-3 text-white/70 hover:text-rosegold uppercase tracking-[0.2em] text-[10px] md:text-xs mb-8 transition-colors group">
            <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" /> Back to The Repertoire
          </Link>
          <motion.h1 
            initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} 
            className="text-5xl md:text-6xl lg:text-[6rem] font-serif text-white mb-6 leading-[1.1] font-light tracking-tight drop-shadow-xl"
          >
            {service.title}
          </motion.h1>
          <motion.div 
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.3 }}
            className="flex flex-col sm:flex-row flex-wrap gap-4 sm:gap-8 text-white/60 font-sans tracking-wide text-sm md:text-base border-t border-white/10 pt-6"
          >
             {service.duration && (
               <div className="flex items-center gap-3"><Clock className="w-5 h-5 text-rosegold-light" strokeWidth={1.5} /> <span className="uppercase text-[11px] tracking-widest">{service.duration}</span></div>
             )}
             {service.priceRange && (
               <div className="flex items-center gap-3"><CreditCard className="w-5 h-5 text-rosegold-light" strokeWidth={1.5} /> <span className="uppercase text-[11px] tracking-widest">{service.priceRange}</span></div>
             )}
          </motion.div>
        </div>
      </section>

      <section className="bg-alabaster text-charcoal py-24 md:py-32 px-4 md:px-6 relative overflow-hidden rounded-t-[3rem] md:rounded-t-[5rem] -mt-16 z-20 shadow-[0_-20px_50px_rgba(0,0,0,0.2)]">
        <div className="absolute top-0 right-0 w-96 h-96 bg-rosegold/5 rounded-bl-[100%] pointer-events-none"></div>
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-16 lg:gap-24 relative z-10">
        
        {/* Left Column: Details */}
        <div className="lg:col-span-7 space-y-16 md:space-y-20">
          <div>
            <h2 className="font-serif text-3xl mb-6">The Essence</h2>
            <p className="text-lg font-light text-charcoal/80 leading-relaxed font-serif italic mb-6">
              "{service.shortDescription}"
            </p>
            <p className="font-light text-charcoal/70 leading-relaxed">
              {service.fullDescription}
            </p>
          </div>

          <div>
            <h2 className="font-serif text-3xl mb-8">The Process</h2>
            <div className="space-y-8 relative before:absolute before:inset-0 before:ml-[11px] md:before:ml-[15px] before:-translate-x-px md:before:mx-auto md:before:translate-x-0 before:h-full before:w-0.5 before:bg-rosegold-light/30">
              {service.process.map((step, idx) => (
                <div key={idx} className="relative flex items-start justify-between md:justify-normal md:odd:flex-row-reverse group is-active">
                  {/* Icon */}
                  <div className="flex items-center justify-center w-6 h-6 rounded-full border-2 border-rosegold bg-alabaster text-rosegold shadow shrink-0 md:order-1 md:group-odd:-translate-x-1/2 md:group-even:translate-x-1/2 ml-0 translate-x-0 !ml-[-3px] rtl:md:group-odd:translate-x-1/2 rtl:md:group-even:-translate-x-1/2 md:mx-auto md:!ml-0 z-10">
                     <span className="text-[10px] font-bold">{idx + 1}</span>
                  </div>
                  {/* Content */}
                  <div className="w-[calc(100%-2rem)] md:w-[calc(50%-2.5rem)] pb-4 ml-4 md:ml-0">
                    <h3 className="font-medium text-lg mb-2">{step.title}</h3>
                    <p className="text-charcoal/60 font-light text-sm">{step.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div>
            <h2 className="font-serif text-3xl mb-8">Frequently Asked</h2>
            <div className="divide-y divide-charcoal/10 border-t border-b border-charcoal/10">
              {service.faqs.map((faq, idx) => (
                <div key={idx} className="py-5">
                  <button 
                    onClick={() => setActiveFaq(activeFaq === idx ? null : idx)}
                    className="flex justify-between items-center w-full text-left font-medium text-charcoal hover:text-rosegold transition-colors"
                  >
                    <span>{faq.question}</span>
                    {activeFaq === idx ? <ChevronUp className="w-5 h-5 shrink-0" /> : <ChevronDown className="w-5 h-5 shrink-0" />}
                  </button>
                  <motion.div 
                    initial={false}
                    animate={{ height: activeFaq === idx ? "auto" : 0, opacity: activeFaq === idx ? 1 : 0 }}
                    className="overflow-hidden"
                  >
                    <p className="pt-4 text-charcoal/60 font-light leading-relaxed">{faq.answer}</p>
                  </motion.div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Right Column: Progressive Booking Module */}
        <div className="lg:col-span-5 relative">
          <div className="sticky top-24 md:top-32 bg-white border border-charcoal/5 p-6 md:p-8 shadow-2xl mb-12">
            <h3 className="font-serif text-2xl mb-2">Reserve Your Time</h3>
            <p className="text-sm text-charcoal/50 font-light mb-8">Select a preferred schedule. We will confirm via WhatsApp immediately.</p>
            
            <div className="mb-6 border-b border-charcoal/10 pb-6 flex justify-center">
              <DayPicker 
                mode="single"
                selected={selectedDate}
                onSelect={setSelectedDate}
                disabled={[{ before: new Date() }]}
                className="font-sans"
              />
            </div>

            <motion.div 
              initial={{ height: 0, opacity: 0 }}
              animate={selectedDate ? { height: "auto", opacity: 1 } : { height: 0, opacity: 0 }}
              className="overflow-hidden"
            >
              <h4 className="text-sm uppercase tracking-wider mb-4 font-medium">Select Time</h4>
              <div className="grid grid-cols-2 gap-3 mb-8">
                {timeSlots.map((time) => (
                  <button
                    key={time}
                    onClick={() => setSelectedTime(time)}
                    className={`py-2 text-sm border font-medium transition-all ${selectedTime === time ? 'border-rosegold bg-rosegold text-white' : 'border-charcoal/20 hover:border-rosegold/50 text-charcoal'}`}
                  >
                    {time}
                  </button>
                ))}
              </div>
            </motion.div>

            <button
              disabled={!selectedDate || !selectedTime}
              onClick={handleBooking}
              className={`w-full py-4 uppercase tracking-wider text-sm font-semibold transition-all duration-300 ${(!selectedDate || !selectedTime) ? 'bg-charcoal/10 text-charcoal/30 cursor-not-allowed' : 'bg-charcoal text-alabaster hover:bg-rosegold shadow-lg hover:shadow-xl'}`}
            >
              Confirm via WhatsApp
            </button>
          </div>
        </div>
        </div>
      </section>
    </div>
  );
}

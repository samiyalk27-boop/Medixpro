import { motion } from 'motion/react';
import { MapPin, Phone, Mail, Clock, Send, AlertCircle, ShieldCheck, Zap, HeartHandshake } from 'lucide-react';

export default function Contact() {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="bg-bg-dark min-h-screen"
    >
      <div className="max-w-7xl mx-auto px-8 py-24">
        {/* Hero Section */}
        <section className="mb-24">
          <div className="flex items-center gap-3 mb-8">
            <div className="h-[1px] w-8 bg-accent-gold"></div>
            <span className="text-[10px] font-bold uppercase tracking-[4px] text-accent-gold">CONTACT</span>
          </div>
          <h1 className="text-5xl md:text-7xl font-display font-medium text-white mb-8">Establish a Secure Connection.</h1>
          <p className="text-xl text-text-secondary max-w-2xl leading-relaxed font-light italic">
            Our concierges are available to facilitate your medical requirements with the highest level of discretion.
          </p>
        </section>

        {/* Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-stretch">
          {/* Contact Info */}
          <div className="lg:col-span-5 flex flex-col gap-12">
            <div className="bg-sidebar-dark border border-border-subtle p-12 rounded-[2px] flex-grow hover:border-accent-gold transition-colors duration-500">
              <h2 className="text-[11px] font-bold text-accent-gold uppercase tracking-[4px] mb-12">THE HUB</h2>
              <div className="space-y-12">
                <div className="flex items-start gap-6">
                  <MapPin size={20} className="text-accent-gold shrink-0 mt-1" />
                  <div>
                    <h3 className="text-[10px] font-bold text-white uppercase tracking-[3px] mb-2">Global Residency</h3>
                    <p className="text-text-secondary text-[11px] uppercase tracking-[2px] leading-loose">725 Fifth Avenue, Suite 300<br />New York City, NY 10022</p>
                  </div>
                </div>
                <div className="flex items-start gap-6">
                  <Phone size={20} className="text-accent-gold shrink-0 mt-1" />
                  <div>
                    <h3 className="text-[10px] font-bold text-white uppercase tracking-[3px] mb-2">Direct Terminal</h3>
                    <p className="text-text-secondary text-[11px] uppercase tracking-[2px] leading-loose">+1 212 555 0198 (Priority)<br />+1 212 555 0199 (Administrative)</p>
                  </div>
                </div>
                <div className="flex items-start gap-6">
                  <Mail size={20} className="text-accent-gold shrink-0 mt-1" />
                  <div>
                    <h3 className="text-[10px] font-bold text-white uppercase tracking-[3px] mb-2">Secure Link</h3>
                    <p className="text-text-secondary text-[11px] uppercase tracking-[2px] leading-loose">privilege@medixpro.com<br />concierge@medixpro.com</p>
                  </div>
                </div>
                <div className="flex items-start gap-6">
                  <Clock size={20} className="text-accent-gold shrink-0 mt-1" />
                  <div>
                    <h3 className="text-[10px] font-bold text-white uppercase tracking-[3px] mb-2">Operational Epoch</h3>
                    <p className="text-text-secondary text-[11px] uppercase tracking-[2px] leading-loose">Continuous Concierge Access<br />Master Faculty: 08:00 – 20:00 EST</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-accent-gold/10 p-8 border border-accent-gold/20 flex items-center gap-6">
              <AlertCircle size={24} className="text-accent-gold shrink-0" />
              <div>
                <h4 className="text-[10px] font-bold text-accent-gold uppercase tracking-[3px] mb-1">CRITICAL INCIDENT?</h4>
                <p className="text-accent-gold/70 text-[9px] uppercase tracking-[2px]">Initialize local emergency protocols immediately.</p>
              </div>
            </div>
          </div>

          {/* Form */}
          <div className="lg:col-span-7 bg-sidebar-dark border border-border-subtle p-12 md:p-16 rounded-[2px] hover:border-accent-gold transition-colors duration-500">
            <h2 className="text-[11px] font-bold text-accent-gold uppercase tracking-[4px] mb-12">DISPATCH MESSAGE</h2>
            <form className="grid grid-cols-1 md:grid-cols-2 gap-12">
              <div className="space-y-4">
                <label className="text-[10px] font-bold text-white uppercase tracking-[3px]">GIVEN NAME</label>
                <input 
                  type="text" 
                  placeholder="ANONYMOUS" 
                  className="w-full bg-transparent border-b border-border-subtle p-4 placeholder:text-text-secondary/20 text-[11px] uppercase tracking-[2px] text-white focus:border-accent-gold outline-none transition-all"
                />
              </div>
              <div className="space-y-4">
                <label className="text-[10px] font-bold text-white uppercase tracking-[3px]">FAMILY NAME</label>
                <input 
                  type="text" 
                  placeholder="SURNAME" 
                  className="w-full bg-transparent border-b border-border-subtle p-4 placeholder:text-text-secondary/20 text-[11px] uppercase tracking-[2px] text-white focus:border-accent-gold outline-none transition-all"
                />
              </div>
              <div className="md:col-span-2 space-y-4">
                <label className="text-[10px] font-bold text-white uppercase tracking-[3px]">SECURE EMAIL ADDRESS</label>
                <input 
                  type="email" 
                  placeholder="USER@LINK.COM" 
                  className="w-full bg-transparent border-b border-border-subtle p-4 placeholder:text-text-secondary/20 text-[11px] uppercase tracking-[2px] text-white focus:border-accent-gold outline-none transition-all"
                />
              </div>
              <div className="md:col-span-2 space-y-4">
                <label className="text-[10px] font-bold text-white uppercase tracking-[3px]">NATURE OF INQUIRY</label>
                <select className="w-full bg-transparent border-b border-border-subtle p-4 text-[11px] uppercase tracking-[2px] text-white focus:border-accent-gold outline-none transition-all appearance-none cursor-pointer">
                  <option className="bg-bg-dark">Faculty Access</option>
                  <option className="bg-bg-dark">Record Synthesis</option>
                  <option className="bg-bg-dark">Fiscal Consultation</option>
                  <option className="bg-bg-dark">Strategic Feedback</option>
                </select>
              </div>
              <div className="md:col-span-2 space-y-4">
                <label className="text-[10px] font-bold text-white uppercase tracking-[3px]">COMMUNICATION</label>
                <textarea 
                  placeholder="HOW MAY WE FACILITATE YOUR JOURNEY?" 
                  rows={4}
                  className="w-full bg-transparent border-b border-border-subtle p-4 placeholder:text-text-secondary/20 text-[11px] uppercase tracking-[2px] text-white focus:border-accent-gold outline-none transition-all resize-none"
                ></textarea>
              </div>
              <div className="md:col-span-2 pt-8">
                <button 
                  type="submit"
                  className="w-full md:w-auto bg-accent-gold text-bg-dark px-16 py-5 rounded-[2px] font-bold text-[11px] uppercase tracking-[3px] hover:opacity-90 transition-all active:scale-95 flex items-center justify-center gap-4 group"
                >
                  TRANSMIT
                  <Send size={16} className="transition-transform group-hover:translate-x-2" />
                </button>
              </div>
            </form>
          </div>
        </div>

        {/* Map Section */}
        <section className="mt-32">
          <div className="rounded-[2px] overflow-hidden border border-border-subtle h-[600px] relative">
            <img 
              src="https://images.unsplash.com/photo-1524661135-423995f22d0b?auto=format&fit=crop&q=80&w=1200" 
              className="w-full h-full object-cover grayscale opacity-40" 
              alt="Map location" 
            />
            <div className="absolute inset-0 bg-bg-dark/20 backdrop-blur-[1px]"></div>
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-bg-dark/90 backdrop-blur-xl p-12 rounded-[2px] border border-border-subtle max-w-lg text-center">
              <div className="flex flex-col items-center gap-6">
                <div className="bg-accent-gold/10 p-4 border border-accent-gold/20 rounded-full">
                  <MapPin size={32} className="text-accent-gold stroke-[1.5px]" />
                </div>
                <h4 className="text-2xl font-display font-medium text-white tracking-widest uppercase">The Privilege Clinical Center</h4>
                <p className="text-text-secondary text-[10px] uppercase tracking-[3px] leading-relaxed">Located within the Fifth Avenue clinical enclave. Valet facilitation required.</p>
                <div className="h-[1px] w-20 bg-accent-gold mt-4"></div>
                <a href="#" className="text-accent-gold text-[10px] font-bold uppercase tracking-[4px] py-4">
                  REQUISITION DIRECTIONS
                </a>
              </div>
            </div>
          </div>
        </section>
      </div>
    </motion.div>
  );
}

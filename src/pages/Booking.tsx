import { motion } from 'motion/react';
import { User, Phone, Calendar, Stethoscope, Info, ArrowRight, ShieldCheck } from 'lucide-react';

export default function Booking() {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="bg-bg-dark min-h-screen"
    >
      <div className="max-w-7xl mx-auto px-8 py-24 flex flex-col lg:flex-row items-center gap-24 min-h-[800px]">
        <div className="lg:w-5/12 space-y-12">
          <div className="flex items-center gap-3">
            <div className="h-[1px] w-8 bg-accent-gold"></div>
            <span className="text-[10px] font-bold uppercase tracking-[4px] text-accent-gold">CONSULTATION</span>
          </div>
          <h1 className="text-6xl md:text-8xl font-display font-medium text-white leading-[1.1] tracking-tight">
            Seamlessly<br /> <span className="text-accent-gold">Bespoke.</span>
          </h1>
          <p className="text-xl text-text-secondary leading-relaxed font-light italic">
            Secure your presence within our medical ecosystem. Our curators will facilitate your journey with the utmost discretion and precision.
          </p>
          <div className="flex items-center gap-8 pt-8 border-t border-border-subtle">
            <div className="flex -space-x-4">
              {[1, 2, 3].map(i => (
                <img key={i} className="w-12 h-12 rounded-full border border-bg-dark object-cover grayscale" src={`https://i.pravatar.cc/150?img=${i + 22}`} alt="doctor" />
              ))}
            </div>
            <div>
              <div className="text-white font-bold text-sm tracking-widest uppercase">Elite Faculty</div>
              <div className="text-text-secondary text-[10px] font-bold uppercase tracking-[3px] mt-1">Direct Access</div>
            </div>
          </div>
        </div>

        <div className="lg:w-7/12 w-full">
          <div className="bg-sidebar-dark rounded-[2px] p-12 md:p-20 border border-border-subtle relative overflow-hidden group hover:border-accent-gold transition-colors duration-700">
            <div className="absolute top-0 right-0 p-12 opacity-[0.02] pointer-events-none transition-transform duration-1000 group-hover:scale-110">
              <Stethoscope size={300} className="text-accent-gold" />
            </div>
            
            <div className="relative z-10">
              <div className="mb-16">
                <h2 className="text-3xl font-display font-medium text-white mb-4">Request Access</h2>
                <p className="text-[10px] uppercase tracking-[3px] text-text-secondary">Please provide your credentials below.</p>
              </div>

              <form className="space-y-12">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
                  <div className="space-y-4">
                    <label className="text-[10px] font-bold text-accent-gold uppercase tracking-[3px]">Full Identity</label>
                    <div className="relative">
                      <User className="absolute left-0 top-1/2 -translate-y-1/2 text-text-secondary" size={16} />
                      <input 
                        type="text" 
                        placeholder="NAME SURNAME" 
                        className="w-full pl-8 py-3 bg-transparent border-b border-border-subtle uppercase tracking-[2px] text-[10px] text-white focus:border-accent-gold outline-none transition-all placeholder:text-text-secondary/30"
                      />
                    </div>
                  </div>
                  <div className="space-y-4">
                    <label className="text-[10px] font-bold text-accent-gold uppercase tracking-[3px]">Secure Line</label>
                    <div className="relative">
                      <Phone className="absolute left-0 top-1/2 -translate-y-1/2 text-text-secondary" size={16} />
                      <input 
                        type="tel" 
                        placeholder="+1 000 000 0000" 
                        className="w-full pl-8 py-3 bg-transparent border-b border-border-subtle uppercase tracking-[2px] text-[10px] text-white focus:border-accent-gold outline-none transition-all placeholder:text-text-secondary/30"
                      />
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
                  <div className="space-y-4">
                    <label className="text-[10px] font-bold text-accent-gold uppercase tracking-[3px]">Preferred Epoch</label>
                    <div className="relative">
                      <Calendar className="absolute left-0 top-1/2 -translate-y-1/2 text-text-secondary" size={16} />
                      <input 
                        type="date" 
                        className="w-full pl-8 py-3 bg-transparent border-b border-border-subtle uppercase tracking-[2px] text-[10px] text-white focus:border-accent-gold outline-none transition-all invert brightness-200"
                      />
                    </div>
                  </div>
                  <div className="space-y-4">
                    <label className="text-[10px] font-bold text-accent-gold uppercase tracking-[3px]">Discipline</label>
                    <div className="relative">
                      <Stethoscope className="absolute left-0 top-1/2 -translate-y-1/2 text-text-secondary" size={16} />
                      <select className="w-full pl-8 py-3 bg-transparent border-b border-border-subtle uppercase tracking-[2px] text-[10px] text-white focus:border-accent-gold outline-none transition-all appearance-none cursor-pointer">
                        <option value="" className="bg-bg-dark">Select Discipline</option>
                        <option value="general" className="bg-bg-dark">Concierge Medicine</option>
                        <option value="cardiology" className="bg-bg-dark">Cardiology Faculty</option>
                        <option value="pediatrics" className="bg-bg-dark">Master Pediatrics</option>
                        <option value="neurology" className="bg-bg-dark">Neurological Science</option>
                        <option value="checkup" className="bg-bg-dark">Longevity Screening</option>
                      </select>
                    </div>
                  </div>
                </div>

                <div className="flex items-start gap-4 p-6 border border-border-subtle bg-bg-dark/20 text-center">
                  <Info className="text-accent-gold shrink-0 mt-0.5" size={16} />
                  <p className="text-[9px] text-text-secondary uppercase tracking-[2px] leading-relaxed">
                    Your request is managed under global privacy protocols. Confirmation will be delivered via secure transmission.
                  </p>
                </div>

                <button 
                  type="submit"
                  className="w-full bg-accent-gold py-5 rounded-[2px] text-bg-dark font-bold text-[11px] uppercase tracking-[4px] hover:opacity-90 active:scale-[0.98] transition-all flex items-center justify-center gap-4 group"
                >
                  Confirm Request
                  <ArrowRight size={18} className="transition-transform group-hover:translate-x-2" />
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
}

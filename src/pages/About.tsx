import { motion } from 'motion/react';
import * as Icons from 'lucide-react';

export default function About() {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="bg-bg-dark min-h-screen"
    >
      <div className="max-w-7xl mx-auto px-8 py-24">
        {/* Story Section */}
        <section className="mb-32 grid lg:grid-cols-2 gap-20 items-center">
          <motion.div
            initial={{ x: -20, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ duration: 0.8 }}
          >
            <div className="flex items-center gap-3 mb-8">
              <div className="h-[1px] w-8 bg-accent-gold"></div>
              <span className="text-[10px] font-bold uppercase tracking-[4px] text-accent-gold">THE LEGACY</span>
            </div>
            <h1 className="text-5xl md:text-7xl font-display font-medium text-white mb-10 leading-tight">
              A Heritage of Clinical Mastery.
            </h1>
            <p className="text-xl text-text-secondary max-w-xl leading-relaxed font-light italic mb-8">
              Founded on the principles of discretion, precision, and architectural elegance, MedixPro has redefined the trajectory of private healthcare for over a decade.
            </p>
            <p className="text-text-secondary font-light leading-relaxed mb-10">
              Our journey began with a singular vision: to create a medical sanctuary where the most advanced clinical protocols coexist with world-class hospitality. Today, we stand as the global benchmark for bespoke healthcare.
            </p>
          </motion.div>
          <div className="relative aspect-[4/5] rounded-[2px] overflow-hidden border border-border-subtle grayscale">
            <img 
              src="https://images.unsplash.com/photo-1576091160550-217359f42f8c?auto=format&fit=crop&q=80&w=1200" 
              alt="Clinical heritage"
              className="w-full h-full object-cover"
            />
          </div>
        </section>

        {/* Pillars Section */}
        <section className="py-32 border-y border-border-subtle mb-32">
          <div className="grid md:grid-cols-3 gap-16">
            {[
              { icon: Icons.Award, title: "Clinical Superiority", desc: "Our faculty is comprised of specialists at the zenith of their respective disciplines." },
              { icon: Icons.ShieldCheck, title: "Absolute Discretion", desc: "Global standards of privacy and secure data management govern every interaction." },
              { icon: Icons.Compass, title: "Bespoke Guidance", desc: "Every patient journey is meticulously curated by a dedicated medical concierge." }
            ].map((pillar, i) => (
              <div key={i} className="flex flex-col items-center text-center gap-8">
                <div className="w-16 h-16 bg-accent-gold/5 flex items-center justify-center border border-accent-gold/20 rounded-full">
                  <pillar.icon size={28} className="text-accent-gold stroke-[1px]" />
                </div>
                <h3 className="text-2xl font-display font-medium text-white uppercase tracking-widest">{pillar.title}</h3>
                <p className="text-text-secondary text-[11px] uppercase tracking-[3px] leading-relaxed font-light">{pillar.desc}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Vision Section */}
        <section className="grid lg:grid-cols-2 gap-20 items-center">
          <div className="order-2 lg:order-1 relative aspect-video rounded-[2px] overflow-hidden border border-border-subtle grayscale">
            <img 
              src="https://images.unsplash.com/photo-1551076805-e1869033e561?auto=format&fit=crop&q=80&w=1200" 
              alt="Medical Innovation"
              className="w-full h-full object-cover"
            />
          </div>
          <div className="order-1 lg:order-2">
            <h2 className="text-4xl md:text-5xl font-display font-medium text-white mb-8">Architecting the Future of Longevity.</h2>
            <p className="text-lg text-text-secondary font-light leading-relaxed italic mb-8">
              "Our mission transcends the treatment of illness; we specify the optimal performance of the human biological system."
            </p>
            <div className="flex items-center gap-4">
              <div className="h-[1px] w-12 bg-white/20"></div>
              <span className="text-[10px] font-bold uppercase tracking-[4px] text-white">THE DIRECTORS</span>
            </div>
          </div>
        </section>
      </div>
    </motion.div>
  );
}

import { motion } from 'motion/react';
import { Star, ChevronRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { TESTIMONIALS, FAQS } from '../constants';
import * as Icons from 'lucide-react';

export default function Home() {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="flex flex-col bg-bg-dark"
    >
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center overflow-hidden border-b border-border-subtle">
        <div className="max-w-7xl mx-auto px-8 grid lg:grid-cols-2 gap-16 items-center relative z-10 w-full pt-20">
          <motion.div 
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="flex flex-col gap-10"
          >
            <div className="flex flex-col gap-4">
              <div className="flex items-center gap-3">
                <div className="h-[1px] w-12 bg-accent-gold"></div>
                <span className="text-[10px] font-bold uppercase tracking-[4px] text-accent-gold">ESTABLISHED MMXXIV</span>
              </div>
              <h1 className="text-6xl md:text-8xl font-display font-medium text-white leading-[1.1] tracking-tight">
                Refining the art of wellness.
              </h1>
            </div>
            
            <p className="text-xl text-text-secondary max-w-lg leading-relaxed font-light">
              Experience a new echelon of healthcare. Where world-class medical expertise meets bespoke concierge service in a setting of unparalleled refinement.
            </p>

            <div className="flex flex-wrap gap-8 items-center pt-4">
              <Link
                to="/booking"
                className="bg-accent-gold text-bg-dark px-10 py-4 font-bold text-[11px] uppercase tracking-[2px] transition-all hover:opacity-90 active:scale-95 shadow-2xl"
              >
                Request Consultation
              </Link>
              <Link
                to="/services"
                className="text-white font-medium text-[11px] uppercase tracking-[2px] border-b border-white/20 pb-1 hover:border-accent-gold hover:text-accent-gold transition-all"
              >
                Explore Services
              </Link>
            </div>

            <div className="flex items-center gap-6 pt-8 border-t border-border-subtle">
              <div className="flex -space-x-3">
                {[1, 2, 3].map((i) => (
                  <img
                    key={i}
                    className="w-10 h-10 rounded-full border border-bg-dark object-cover grayscale"
                    src={`https://i.pravatar.cc/150?img=${i + 14}`}
                    alt="doctor avatar"
                  />
                ))}
              </div>
              <p className="text-[10px] uppercase tracking-[2px] text-text-secondary">
                <span className="text-white font-bold">LIV SPECIALISTS</span> CURATING YOUR CARE
              </p>
            </div>
          </motion.div>

          {/* Hero Image - Portfolio Style */}
          <motion.div 
            initial={{ scale: 1.1, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 1.2, ease: "easeOut" }}
            className="relative hidden lg:block h-[700px]"
          >
            <div className="absolute inset-0 bg-accent-gold/5 rounded-[4px] transform translate-x-6 translate-y-6"></div>
            <div className="relative h-full w-full rounded-[2px] overflow-hidden shadow-2xl border border-border-subtle group">
              <img 
                className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105" 
                src="https://images.unsplash.com/photo-1629909613654-28a3a7c4a45e?auto=format&fit=crop&q=80&w=1200" 
                alt="Luxury clinic interior" 
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-bg-dark/80 via-transparent to-transparent"></div>
              <div className="absolute bottom-10 left-10 flex flex-col gap-2">
                <div className="bg-accent-gold px-3 py-1 text-[9px] uppercase font-bold tracking-widest text-bg-dark w-fit">
                  NEW SUITE
                </div>
                <h3 className="text-white font-display text-2xl">The Platinum Pavilion</h3>
                <p className="text-text-secondary text-xs uppercase tracking-widest">Opulence redefined</p>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Stats Section - Architectural Minimal */}
      <section className="py-32 border-b border-border-subtle">
        <div className="max-w-7xl mx-auto px-8">
          <div className="grid md:grid-cols-4 gap-12">
            {[
              { label: "Global Reach", value: "24", suffix: "Cities" },
              { label: "Expert Faculty", value: "85", suffix: "Specialists" },
              { label: "Client Equity", value: "99", suffix: "% Satisfaction" },
              { label: "Years Established", value: "15", suffix: "Decades" }
            ].map((stat, idx) => (
              <div key={idx} className="border-b border-border-subtle pb-8 group hover:border-accent-gold transition-colors duration-500">
                <p className="text-[10px] font-bold text-text-secondary uppercase tracking-[3px] mb-4 group-hover:text-accent-gold transition-colors">{stat.label}</p>
                <div className="flex items-baseline gap-2">
                  <span className="text-4xl font-display text-white">{stat.value}</span>
                  <span className="text-text-secondary text-xs font-light">{stat.suffix}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Services - Grid Layout */}
      <section className="py-32 bg-sidebar-dark">
        <div className="max-w-7xl mx-auto px-8">
          <div className="flex flex-col md:flex-row justify-between items-baseline mb-20 gap-8">
            <div className="max-w-xl">
              <h2 className="text-4xl md:text-5xl font-display text-white mb-6">Distinguished Services</h2>
              <p className="text-text-secondary font-light">Meticulously curated healthcare solutions designed for the discerning individual.</p>
            </div>
            <Link to="/services" className="text-accent-gold text-[10px] font-bold uppercase tracking-[3px] flex items-center gap-4 group">
              VIEW INDEX <div className="h-[1px] w-8 bg-accent-gold transition-all group-hover:w-16"></div>
            </Link>
          </div>

          <div className="grid lg:grid-cols-3 gap-8">
            {[
              { title: "Concierge Medicine", desc: "Private access to 24/7 personalized care.", img: "https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?auto=format&fit=crop&q=80&w=800" },
              { title: "Surgical Excellence", desc: "Advanced procedures by master surgeons.", img: "https://images.unsplash.com/photo-1551076805-e1869033e561?auto=format&fit=crop&q=80&w=800" },
              { title: "Performance Wellness", desc: "Optimize your longevity and vitality.", img: "https://images.unsplash.com/photo-1576091160550-217359f42f8c?auto=format&fit=crop&q=80&w=800" }
            ].map((s, i) => (
              <div key={i} className="relative group cursor-pointer overflow-hidden rounded-[2px] aspect-[10/12] border border-border-subtle">
                <img src={s.img} className="absolute inset-0 w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110 grayscale group-hover:grayscale-0 opacity-50 group-hover:opacity-80" />
                <div className="absolute inset-0 bg-gradient-to-t from-bg-dark via-bg-dark/40 to-transparent"></div>
                <div className="absolute bottom-8 left-8 right-8 flex flex-col gap-3">
                  <h3 className="text-white font-display text-2xl group-hover:text-accent-gold transition-colors">{s.title}</h3>
                  <p className="text-text-secondary text-sm font-light h-0 opacity-0 group-hover:h-auto group-hover:opacity-100 transition-all duration-500">{s.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials - Editorial Style */}
      <section className="py-32 border-b border-border-subtle">
        <div className="max-w-7xl mx-auto px-8">
          <div className="text-center mb-24">
            <p className="text-accent-gold text-[10px] font-bold uppercase tracking-[4px] mb-4">TESTIMONIALS</p>
            <h2 className="text-4xl md:text-5xl font-display text-white">Client Perspectives</h2>
          </div>
          <div className="grid md:grid-cols-2 gap-16">
            {TESTIMONIALS.slice(0, 2).map((t) => (
              <div key={t.id} className="flex flex-col gap-8 items-center text-center">
                <div className="text-3xl font-display text-text-secondary italic leading-relaxed">
                  "{t.text}"
                </div>
                <div className="flex flex-col items-center gap-4">
                  <img src={t.imageUrl} className="w-16 h-16 rounded-full border border-accent-gold grayscale" />
                  <div>
                    <p className="text-[11px] font-bold text-white uppercase tracking-[2px]">{t.author}</p>
                    <p className="text-[9px] text-accent-gold uppercase tracking-[3px] mt-1">{t.role}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA - Sophisticated Banner */}
      <section className="px-8 py-32">
        <div className="max-w-7xl mx-auto bg-sidebar-dark border border-border-subtle rounded-[2px] p-20 text-center relative overflow-hidden">
          <div className="absolute top-0 right-0 w-full h-full bg-[radial-gradient(circle_at_top_right,rgba(197,160,89,0.1),transparent)]"></div>
          <div className="relative z-10 max-w-3xl mx-auto flex flex-col items-center">
            <Icons.Stethoscope className="text-accent-gold mb-10 w-12 h-12 stroke-[1px]" />
            <h2 className="text-5xl md:text-7xl font-display text-white mb-10 leading-tight">Begin your journey to<br/> optimal health.</h2>
            <p className="text-xl text-text-secondary mb-12 font-light italic">Concierge support is available for your immediate requirements.</p>
            <Link 
              to="/booking"
              className="bg-accent-gold text-bg-dark px-16 py-5 font-bold text-[12px] uppercase tracking-[3px] hover:opacity-90 transform transition-all active:scale-95 shadow-2xl"
            >
              Inquire Now
            </Link>
          </div>
        </div>
      </section>
    </motion.div>
  );
}

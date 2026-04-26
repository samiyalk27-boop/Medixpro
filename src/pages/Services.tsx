import { motion } from 'motion/react';
import { ArrowRight, CheckCircle2 } from 'lucide-react';
import { SERVICES } from '../constants';
import * as Icons from 'lucide-react';

export default function Services() {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="bg-bg-dark min-h-screen"
    >
      <div className="max-w-7xl mx-auto px-8 py-24">
        {/* Hero */}
        <section className="mb-32 grid lg:grid-cols-2 gap-20 items-center">
          <motion.div
            initial={{ x: -20, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ duration: 0.8 }}
          >
            <div className="flex items-center gap-3 mb-8">
              <div className="h-[1px] w-8 bg-accent-gold"></div>
              <span className="text-[10px] font-bold uppercase tracking-[4px] text-accent-gold">OUR DISCIPLINE</span>
            </div>
            <h1 className="text-5xl md:text-7xl font-display font-medium text-white mb-10 leading-tight">
              A Masterclass in Medical Care.
            </h1>
            <p className="text-xl text-text-secondary max-w-xl leading-relaxed font-light">
              From sophisticated preventative diagnostics to the most intricate surgical procedures, our services are delivered with the precision of science and the grace of hospitality.
            </p>
          </motion.div>
          <motion.div 
            initial={{ scale: 1.05, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 1 }}
            className="relative h-[500px] rounded-[2px] overflow-hidden border border-border-subtle group"
          >
            <img 
              className="w-full h-full object-cover grayscale transition-transform duration-1000 group-hover:scale-105" 
              src="https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?auto=format&fit=crop&q=80&w=1200" 
              alt="Medical environment" 
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-bg-dark via-transparent to-transparent opacity-60"></div>
          </motion.div>
        </section>

        {/* Services Grid - Portfolio Arrangement */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          {/* Main Service - Bespoke Consultation */}
          <div className="lg:col-span-8 bg-sidebar-dark p-16 rounded-[2px] border border-border-subtle flex flex-col md:flex-row gap-12 group hover:border-accent-gold transition-colors duration-500">
            <div className="flex-1">
              <p className="text-[9px] font-bold text-accent-gold uppercase tracking-[3px] mb-8">PRIMARY DISCIPLINE</p>
              <h3 className="text-3xl font-display text-white mb-6">Bespoke Primary Care</h3>
              <p className="text-text-secondary mb-10 leading-relaxed font-light italic">
                A dedicated faculty focused on the synthesis of legacy medicine and modern clinical innovation.
              </p>
              <ul className="space-y-4">
                {['Longevity Wellness Exams', 'Elite Chronic Management', 'Preventative Diagnostics'].map((f) => (
                  <li key={f} className="flex items-center gap-4 text-[10px] uppercase tracking-[2px] text-text-secondary group-hover:text-white transition-colors">
                    <div className="h-[4px] w-[4px] rounded-full bg-accent-gold" />
                    {f}
                  </li>
                ))}
              </ul>
            </div>
            <div className="w-full md:w-1/2 h-80 rounded-[2px] overflow-hidden border border-border-subtle grayscale group-hover:grayscale-0 transition-all duration-700">
              <img 
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" 
                src="https://images.unsplash.com/photo-1505751172107-573225a92702?auto=format&fit=crop&q=80&w=600" 
                alt="Consultation" 
              />
            </div>
          </div>

          {/* Pharmacy Card */}
          <div className="lg:col-span-4 bg-sidebar-dark p-12 rounded-[2px] border border-border-subtle flex flex-col justify-between hover:border-accent-gold transition-colors duration-500">
            <div>
              <div className="w-12 h-12 bg-accent-gold/10 flex items-center justify-center mb-8 border border-accent-gold/20">
                <Icons.Pill className="text-accent-gold w-6 h-6 stroke-[1.5px]" />
              </div>
              <h3 className="text-2xl font-display text-white mb-4">Apothecary & Vitality</h3>
              <p className="text-text-secondary text-sm leading-relaxed font-light">
                An exclusive collection of pharmaceutical-grade supplements and essential medications.
              </p>
            </div>
            <div className="mt-8 pt-8 border-t border-border-subtle">
              <span className="text-[9px] font-bold text-accent-gold uppercase tracking-[3px]">OPEN CONTINUOUSLY</span>
            </div>
          </div>

          {/* Surgical Group */}
          <div className="lg:col-span-4 bg-sidebar-dark p-12 rounded-[2px] border border-border-subtle hover:border-accent-gold transition-colors duration-500">
            <div className="w-12 h-12 bg-accent-gold/10 flex items-center justify-center mb-8 border border-accent-gold/20">
              <Icons.ShieldCheck className="text-accent-gold w-6 h-6 stroke-[1.5px]" />
            </div>
            <h3 className="text-2xl font-display text-white mb-4">Surgical Mastery</h3>
            <p className="text-text-secondary text-sm leading-relaxed font-light">
              High-precision procedures performed in our state-of-the-art sterile suites.
            </p>
          </div>

          {/* Diagnostics Group */}
          <div className="lg:col-span-4 bg-sidebar-dark p-12 rounded-[2px] border border-border-subtle hover:border-accent-gold transition-colors duration-500 group">
            <div className="w-12 h-12 bg-accent-gold/10 flex items-center justify-center mb-8 border border-accent-gold/20">
              <Icons.FlaskConical className="text-accent-gold w-6 h-6 stroke-[1.5px]" />
            </div>
            <h3 className="text-2xl font-display text-white mb-4">Laboratory Science</h3>
            <p className="text-text-secondary text-sm leading-relaxed font-light">
              AI-enhanced imaging and rapid molecular testing for ultimate diagnostic certainty.
            </p>
          </div>

          {/* Critical Care */}
          <div className="lg:col-span-4 bg-accent-gold p-12 rounded-[2px] shadow-2xl flex flex-col justify-between group hover:brightness-110 transition-all duration-500">
            <div>
              <div className="w-12 h-12 bg-bg-dark/10 flex items-center justify-center mb-8 border border-bg-dark/20">
                <Icons.Flame className="text-bg-dark w-6 h-6 stroke-[1.5px]" />
              </div>
              <h3 className="text-2xl font-display text-bg-dark mb-4">Urgent Response</h3>
              <p className="text-bg-dark/80 text-sm leading-relaxed font-medium">
                Immediate intervention protocols for critical care requirements, available at all times.
              </p>
            </div>
            <button className="mt-8 flex items-center gap-3 text-bg-dark text-[10px] font-bold uppercase tracking-[3px] group/btn">
              SECURE LINE <ArrowRight className="w-4 h-4 transition-transform group-hover/btn:translate-x-2" />
            </button>
          </div>
        </div>
      </div>
    </motion.div>
  );
}

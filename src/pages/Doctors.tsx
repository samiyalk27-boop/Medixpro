import React from 'react';
import { motion } from 'motion/react';
import { Search, Star, MapPin, Clock, ArrowRight } from 'lucide-react';
import { DOCTORS } from '../constants';

export default function Doctors() {
  const [filter, setFilter] = React.useState('All Specialists');
  const [search, setSearch] = React.useState('');

  const specialties = ['All Specialists', 'Cardiology', 'Pediatrics', 'Neurology', 'Dermatology'];

  const filteredDoctors = DOCTORS.filter(doc => {
    const matchesFilter = filter === 'All Specialists' || doc.specialtyShort === filter;
    const matchesSearch = doc.name.toLowerCase().includes(search.toLowerCase()) || 
                         doc.specialty.toLowerCase().includes(search.toLowerCase());
    return matchesFilter && matchesSearch;
  });

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="bg-bg-dark min-h-screen"
    >
      <div className="max-w-7xl mx-auto px-8 py-24">
        <div className="mb-20">
          <div className="flex items-center gap-3 mb-8">
            <div className="h-[1px] w-8 bg-accent-gold"></div>
            <span className="text-[10px] font-bold uppercase tracking-[4px] text-accent-gold">THE FACULTY</span>
          </div>
          <h1 className="text-5xl md:text-7xl font-display font-medium text-white mb-6">Expert Medical Faculty</h1>
          <p className="text-xl text-text-secondary max-w-2xl leading-relaxed font-light italic">
            Curating a team of globally recognized specialists, dedicated to the mastery of clinical discovery and patient restoration.
          </p>
        </div>

        <div className="flex flex-col md:flex-row md:items-center justify-between gap-10 mb-20 border-b border-border-subtle pb-10">
          <div className="flex flex-wrap gap-10">
            {specialties.map(s => (
              <button
                key={s}
                onClick={() => setFilter(s)}
                className={`text-[10px] uppercase tracking-[3px] font-bold transition-all duration-300 relative ${
                  filter === s 
                    ? 'text-accent-gold after:content-[""] after:absolute after:-bottom-[41px] after:left-0 after:right-0 after:h-[2px] after:bg-accent-gold' 
                    : 'text-text-secondary hover:text-white'
                }`}
              >
                {s}
              </button>
            ))}
          </div>
          <div className="relative w-full md:w-80">
            <Search className="absolute left-0 top-1/2 -translate-y-1/2 text-text-secondary" size={16} />
            <input
              type="text"
              placeholder="SEARCH FACULTY..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full pl-8 py-2 bg-transparent text-[10px] uppercase tracking-[2px] text-white border-b border-border-subtle focus:border-accent-gold outline-none transition-all"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-12">
          {filteredDoctors.map((doc, idx) => (
            <motion.div
              key={doc.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.05 }}
              className="group flex flex-col gap-6"
            >
              <div className="relative aspect-[3/4] rounded-[2px] overflow-hidden border border-border-subtle grayscale hover:grayscale-0 transition-all duration-700 cursor-pointer">
                <img 
                  src={doc.imageUrl} 
                  alt={doc.name} 
                  className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-x-0 bottom-0 py-1 bg-accent-gold text-bg-dark text-center opacity-0 group-hover:opacity-100 transition-opacity">
                  <span className="text-[10px] font-bold uppercase tracking-[2px]">View Portfolio</span>
                </div>
              </div>
              
              <div className="flex flex-col gap-2">
                <div className="flex justify-between items-baseline">
                  <h3 className="text-xl font-display font-medium text-white">{doc.name}</h3>
                  <div className="flex items-center gap-1 text-accent-gold">
                    <Star size={12} fill="currentColor" />
                    <span className="text-[10px] font-bold">{doc.rating}</span>
                  </div>
                </div>
                <p className="text-[9px] font-bold text-accent-gold uppercase tracking-[3px]">{doc.specialty}</p>
                
                <div className="flex items-center gap-4 text-text-secondary text-[9px] uppercase tracking-[2px] mt-4 pt-4 border-t border-border-subtle">
                  <span>{doc.experience} YEARS</span>
                  <div className="h-1 w-1 rounded-full bg-border-subtle" />
                  <span>{doc.location}</span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
        
        <div className="flex justify-center mt-32">
          <button className="text-accent-gold text-[10px] font-bold uppercase tracking-[4px] border border-accent-gold px-12 py-4 hover:bg-accent-gold hover:text-bg-dark transition-all duration-300">
            LOAD FULL INDEX
          </button>
        </div>
      </div>
    </motion.div>
  );
}

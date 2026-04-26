import React from 'react';
import { NavLink, Link } from 'react-router-dom';
import { User, Menu, X } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export default function Navbar() {
  const [isOpen, setIsOpen] = React.useState(false);

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'About Us', path: '/about' },
    { name: 'Services', path: '/services' },
    { name: 'Doctors', path: '/doctors' },
    { name: 'Contact', path: '/contact' },
  ];

  return (
    <header className="sticky top-0 w-full z-50 border-b bg-bg-dark/90 backdrop-blur-md border-border-subtle shadow-lg">
      <div className="flex justify-between items-center h-20 px-8 max-w-7xl mx-auto">
        <Link to="/" className="text-2xl font-display font-semibold text-accent-gold tracking-widest hover:opacity-80 transition-opacity uppercase">
          MedixPro
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <NavLink
              key={link.name}
              to={link.path}
              className={({ isActive }) =>
                `text-[11px] uppercase tracking-[2px] font-medium transition-all duration-300 ${
                  isActive
                    ? 'text-accent-gold border-b border-accent-gold pb-1'
                    : 'text-text-secondary hover:text-white'
                }`
              }
            >
              {link.name}
            </NavLink>
          ))}
        </nav>

        <div className="flex items-center gap-6">
          <button className="text-text-secondary hover:text-accent-gold transition-colors p-1">
            <User size={20} />
          </button>
          <Link
            to="/booking"
            className="hidden md:block bg-accent-gold text-bg-dark px-6 py-2.5 rounded-[4px] font-bold text-[10px] uppercase tracking-wider hover:opacity-90 transition-all active:scale-95 shadow-lg"
          >
            Book Appointment
          </Link>
          
          {/* Mobile menu button */}
          <button 
            className="md:hidden text-text-secondary"
            onClick={() => setIsOpen(!isOpen)}
          >
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Nav */}
      <AnimatePresence>
        {isOpen && (
          <motion.nav
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="md:hidden bg-sidebar-dark border-b border-border-subtle px-8 py-6 flex flex-col gap-6"
          >
            {navLinks.map((link) => (
              <NavLink
                key={link.name}
                to={link.path}
                onClick={() => setIsOpen(false)}
                className={({ isActive }) =>
                  `text-[11px] uppercase tracking-[2px] font-medium transition-all duration-300 ${
                    isActive ? 'text-accent-gold' : 'text-text-secondary'
                  }`
                }
              >
                {link.name}
              </NavLink>
            ))}
            <Link
              to="/booking"
              onClick={() => setIsOpen(false)}
              className="bg-accent-gold text-bg-dark px-6 py-3 rounded-[4px] font-bold text-[10px] uppercase tracking-wider text-center shadow-lg"
            >
              Book Appointment
            </Link>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}

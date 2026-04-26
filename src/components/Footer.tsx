import { Link } from 'react-router-dom';
import { Mail, Phone, MapPin, Globe, Share2 } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="w-full border-t border-border-subtle bg-sidebar-dark mt-auto">
      <div className="max-w-7xl mx-auto px-8 py-20">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-16 mb-20">
          {/* Brand */}
          <div className="md:col-span-1">
            <div className="text-2xl font-display font-semibold text-accent-gold mb-6 tracking-widest uppercase">MedixPro</div>
            <p className="text-text-secondary text-xs uppercase tracking-[2px] leading-loose mb-8">
              Redefining the standards of private healthcare through clinical mastery and bespoke service.
            </p>
            <div className="flex gap-4">
              {[Globe, Mail, Share2].map((Icon, idx) => (
                <a key={idx} href="#" className="w-10 h-10 rounded-full bg-bg-dark flex items-center justify-center border border-border-subtle text-text-secondary hover:text-accent-gold hover:border-accent-gold transition-all duration-300">
                  <Icon size={16} />
                </a>
              ))}
            </div>
          </div>

          {/* Links */}
          <div>
            <h4 className="text-[10px] font-bold text-white uppercase tracking-[4px] mb-8">Navigation</h4>
            <ul className="space-y-4">
              {['About Us', 'Our Specialists', 'Services', 'Consultation'].map((item) => (
                <li key={item}>
                  <Link to={`/${item.toLowerCase().replace(/ /g, '-')}`} className="text-text-secondary hover:text-accent-gold text-[10px] font-medium uppercase tracking-[2px] transition-colors">
                    {item}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-[10px] font-bold text-white uppercase tracking-[4px] mb-8">Global Concierge</h4>
            <ul className="space-y-6">
              <li className="flex items-start gap-4 text-[10px] text-text-secondary uppercase tracking-[2px]">
                <MapPin size={16} className="text-accent-gold shrink-0 mt-0.5" />
                <span>725 Fifth Avenue,<br />New York City, NY 10022</span>
              </li>
              <li className="flex items-center gap-4 text-[10px] text-text-secondary uppercase tracking-[2px]">
                <Phone size={16} className="text-accent-gold shrink-0" />
                <span>+1 212 555 0198</span>
              </li>
              <li className="flex items-center gap-4 text-[10px] text-text-secondary uppercase tracking-[2px]">
                <Mail size={16} className="text-accent-gold shrink-0" />
                <span>privilege@medixpro.com</span>
              </li>
            </ul>
          </div>

          {/* Luxury Newsletter */}
          <div>
            <h4 className="text-[10px] font-bold text-white uppercase tracking-[4px] mb-8">The Journal</h4>
            <p className="text-[10px] text-text-secondary uppercase tracking-[2px] mb-6">Receive curated wellness insights quarterly.</p>
            <div className="flex flex-col gap-3">
              <input
                type="email"
                placeholder="EMAIL ADDRESS"
                className="w-full bg-bg-dark border border-border-subtle rounded-[2px] px-4 py-3 text-[10px] uppercase tracking-[2px] text-white focus:border-accent-gold outline-none transition-colors"
              />
              <button className="bg-accent-gold text-bg-dark py-3 rounded-[2px] text-[10px] font-bold uppercase tracking-[3px] hover:opacity-90 transition-opacity">
                Subscribe
              </button>
            </div>
          </div>
        </div>

        <div className="flex flex-col md:flex-row justify-between items-center gap-8 pt-10 border-t border-border-subtle">
          <p className="text-text-secondary text-[9px] uppercase tracking-[3px] text-center md:text-left font-light">
            © 2024 MEDIXPRO PRIVILEGE. ALL RIGHTS RESERVED.
          </p>
          <div className="flex gap-8">
            {['Privacy', 'Legal', 'Governance'].map((item) => (
              <a key={item} href="#" className="text-text-secondary hover:text-accent-gold text-[9px] uppercase tracking-[3px] transition-colors">
                {item}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}

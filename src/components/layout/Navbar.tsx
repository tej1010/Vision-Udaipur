import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Menu, X, Phone, GraduationCap } from 'lucide-react';
import { NAVBAR_LINKS, CONTACT_INFO } from '../../data/siteData';
import { Button } from '../ui/Button';

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav 
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 border-b border-gray-200/50 ${
        scrolled ? 'glass py-3 shadow-sm' : 'bg-transparent py-5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
        {/* Logo */}
        <a href="#home" className="flex items-center gap-2 group">
          <div className="w-10 h-10 bg-red-600 rounded-lg flex items-center justify-center text-white font-bold text-xl shadow-lg group-hover:rotate-6 transition-transform">
            V
          </div>
          <div className="flex flex-col">
            <span className="font-bold text-blue-950 leading-none text-lg uppercase tracking-tighter">
              THE VISION
            </span>
            <span className="text-[10px] font-bold text-red-600 tracking-widest uppercase">
              Coaching Centre
            </span>
          </div>
        </a>

        {/* Desktop Links */}
        <div className="hidden lg:flex items-center gap-6">
          {NAVBAR_LINKS.map((link) => (
            <a 
              key={link.name} 
              href={link.href}
              className="text-xs font-bold text-gray-600 hover:text-blue-900 transition-colors uppercase tracking-widest"
            >
              {link.name}
            </a>
          ))}
          <div className="flex items-center gap-3">
            <Button 
              variant="secondary" 
              size="sm" 
              href="https://thevision.examwale.co.in/"
              className="shadow-sm border-blue-900/10"
            >
              Online Test
            </Button>
            <Button variant="primary" size="sm" href={`tel:${CONTACT_INFO.phone}`} className="shadow-md">
              Enroll Now
            </Button>
          </div>
        </div>

        {/* Mobile Toggle */}
        <button 
          className="lg:hidden p-2 text-slate-900 focus:outline-none"
          onClick={() => setIsOpen(!isOpen)}
        >
          {isOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="lg:hidden bg-white border-t border-slate-100 overflow-hidden shadow-xl"
          >
            <div className="flex flex-col p-6 gap-4">
              {NAVBAR_LINKS.map((link) => (
                <a 
                  key={link.name} 
                  href={link.href}
                  className="text-lg font-bold text-slate-800 hover:text-red-600 py-2 border-b border-slate-50"
                  onClick={() => setIsOpen(false)}
                >
                  {link.name}
                </a>
              ))}
              <Button 
                variant="secondary" 
                size="lg" 
                className="w-full mt-4" 
                href="https://thevision.examwale.co.in/"
              >
                Online Test Dashboard
              </Button>
              <Button variant="primary" size="lg" className="w-full" href={`tel:${CONTACT_INFO.phone}`}>
                Call Now: {CONTACT_INFO.phone}
              </Button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}

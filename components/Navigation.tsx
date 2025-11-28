
import React, { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

interface NavigationProps {
  scrolled: boolean;
}

const Navigation: React.FC<NavigationProps> = ({ scrolled }) => {
  const [isOpen, setIsOpen] = useState(false);

  const links = [
    { name: 'Home', href: '#hero' },
    { name: 'Senses', href: '#about' },
    { name: 'Clubs', href: '#facilities' },
    { name: 'Equipment', href: '#equipment' },
    { name: 'Shop', href: '#shop' },
    { name: 'Video', href: '#video' },
    { name: 'Gallery', href: '#gallery' },
    { name: 'Classes', href: '#classes' },
    { name: 'Reviews', href: '#reviews' },
    { name: 'Price', href: '#membership' },
    { name: 'Contact', href: '#contact' },
  ];

  return (
    <nav
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${
        scrolled ? 'bg-zinc-950/90 backdrop-blur-md py-4' : 'bg-transparent py-6'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
        <a href="#" className="flex items-center gap-2 group z-50">
          <span className="text-2xl font-bold uppercase tracking-tighter italic text-white">
            Iron<span className="text-[color:var(--accent)]">&</span>Volt
          </span>
        </a>

        {/* Desktop Menu */}
        <div className="hidden lg:flex gap-6 items-center">
          {links.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className="uppercase tracking-widest text-[10px] font-bold hover:text-[color:var(--accent)] transition-colors"
            >
              {link.name}
            </a>
          ))}
          <a
            href="#membership"
            className="px-6 py-2 bg-white text-black font-bold uppercase tracking-wider text-xs hover:bg-[color:var(--accent)] transition-colors rounded-full"
          >
            Start Now
          </a>
        </div>

        {/* Mobile Toggle */}
        <button
          className="lg:hidden text-white hover:text-[color:var(--accent)] z-50"
          onClick={() => setIsOpen(!isOpen)}
        >
          {isOpen ? <X size={32} /> : <Menu size={32} />}
        </button>
      </div>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, clipPath: 'circle(0% at 100% 0)' }}
            animate={{ opacity: 1, clipPath: 'circle(150% at 100% 0)' }}
            exit={{ opacity: 0, clipPath: 'circle(0% at 100% 0)' }}
            transition={{ duration: 0.5 }}
            className="fixed inset-0 bg-[color:var(--accent)] z-40 flex flex-col items-center justify-center lg:hidden"
          >
            <div className="flex flex-col gap-6 text-center max-h-screen overflow-y-auto py-10">
              {links.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  className="text-2xl uppercase font-bold text-black hover:text-white transition-colors italic"
                  onClick={() => setIsOpen(false)}
                >
                  {link.name}
                </a>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

export default Navigation;

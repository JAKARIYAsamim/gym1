
import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { db } from '../lib/db';
import { Reveal } from './Reveal';

const facilities = [
  { id: 1, name: "The Arena", desc: "Main floor equipped for high-performance strength training.", img: "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?q=80&w=800&auto=format&fit=crop" },
  { id: 2, name: "Iron Zone", desc: "Heavy lifting zone with specialized olympic equipment.", img: "https://images.unsplash.com/photo-1593079831268-3381b0db4a77?q=80&w=800&auto=format&fit=crop" },
  { id: 3, name: "Zen Studio", desc: "A quiet space for yoga, mobility, and mindfulness.", img: "https://images.unsplash.com/photo-1518611012118-696072aa579a?q=80&w=800&auto=format&fit=crop" },
  { id: 4, name: "Aquatics", desc: "Olympic sized lanes and recovery pools.", img: "https://images.unsplash.com/photo-1530549387789-4c101cf11307?q=80&w=800&auto=format&fit=crop" },
  { id: 5, name: "Recovery", desc: "Sauna, steam, and cryotherapy chambers.", img: "https://images.unsplash.com/photo-1600618528240-fb9fc964b853?q=80&w=800&auto=format&fit=crop" },
];

const Facilities: React.FC = () => {
  const [content, setContent] = useState(db.config.get().content.facilities);
  const [activeId, setActiveId] = useState<number | null>(1);

  useEffect(() => {
    const handleUpdate = () => setContent(db.config.get().content.facilities);
    window.addEventListener('db-update', handleUpdate);
    return () => window.removeEventListener('db-update', handleUpdate);
  }, []);

  return (
    <section id="facilities" className="py-24 bg-[var(--bg-primary)] relative overflow-hidden min-h-screen flex flex-col justify-center">
        
        <div className="container mx-auto px-6 mb-12">
            <Reveal>
                <h2 className="text-[color:var(--accent)] font-bold uppercase tracking-widest mb-2">{content?.subtitle || "CHOOSE"}</h2>
                <h3 className="text-5xl md:text-7xl font-bold uppercase text-white">{content?.title || "YOUR CLUB"}</h3>
            </Reveal>
        </div>

      <div className="w-full px-4 md:px-12 h-[600px] flex flex-col md:flex-row gap-2 md:gap-4">
        {facilities.map((item) => (
            <motion.div
                key={item.id}
                onMouseEnter={() => setActiveId(item.id)}
                className={`relative overflow-hidden rounded-2xl cursor-pointer transition-all duration-700 ease-[cubic-bezier(0.25,1,0.5,1)] ${
                    activeId === item.id ? 'flex-[3]' : 'flex-[0.5] md:flex-[1]'
                }`}
            >
                {/* Background Image */}
                <img 
                    src={item.img} 
                    alt={item.name} 
                    className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 hover:scale-105"
                />
                
                {/* Gradient Overlay */}
                <div className={`absolute inset-0 bg-gradient-to-t from-black via-black/50 to-transparent transition-opacity duration-500 ${activeId === item.id ? 'opacity-80' : 'opacity-40'}`}></div>

                {/* Content */}
                <div className="absolute inset-0 p-8 flex flex-col justify-end">
                    <div className={`${activeId === item.id ? 'opacity-100' : 'opacity-70 md:-rotate-90 md:origin-bottom-left md:translate-x-8 md:mb-12'} transition-all duration-500`}>
                         {/* Number */}
                         <span className="text-4xl font-bold italic text-white/20 mb-4 block">0{item.id}</span>
                         
                         {/* Title */}
                         <h3 className={`text-3xl md:text-5xl font-bold uppercase italic text-white whitespace-nowrap mb-4 ${activeId !== item.id && 'hidden md:block'}`}>
                            {item.name}
                         </h3>

                         {/* Details (Only visible when active) */}
                         <AnimatePresence>
                             {activeId === item.id && (
                                 <motion.div
                                    initial={{ opacity: 0, height: 0 }}
                                    animate={{ opacity: 1, height: 'auto' }}
                                    exit={{ opacity: 0, height: 0 }}
                                 >
                                     <p className="text-zinc-300 text-lg mb-6 max-w-md hidden md:block">
                                         {item.desc}
                                     </p>
                                     <div className="w-12 h-12 rounded-full border border-[color:var(--accent)] flex items-center justify-center text-[color:var(--accent)] hover:bg-[color:var(--accent)] hover:text-black transition-colors">
                                         <ArrowRight />
                                     </div>
                                 </motion.div>
                             )}
                         </AnimatePresence>
                    </div>
                </div>
            </motion.div>
        ))}
      </div>
    </section>
  );
};

export default Facilities;

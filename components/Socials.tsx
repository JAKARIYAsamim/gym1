
import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { db } from '../lib/db';

const Socials: React.FC = () => {
  const [socials, setSocials] = useState(db.config.get().socials);

  useEffect(() => {
    const handleUpdate = () => setSocials(db.config.get().socials);
    window.addEventListener('db-update', handleUpdate);
    return () => window.removeEventListener('db-update', handleUpdate);
  }, []);

  const socialLinks = [
    { name: 'IG', url: socials.instagram, img: 'https://images.unsplash.com/photo-1611162617474-5b21e879e113?q=80&w=800' },
    { name: 'FB', url: socials.facebook, img: 'https://images.unsplash.com/photo-1611162616305-c69b3fa7fbe0?q=80&w=800' },
    { name: 'YT', url: socials.youtube, img: 'https://images.unsplash.com/photo-1611162618071-b39a2ec055fb?q=80&w=800' },
    { name: 'TK', url: socials.tiktok, img: 'https://images.unsplash.com/photo-1611605698383-ee9895293857?q=80&w=800' }
  ];

  return (
    <section className="py-24 bg-[var(--accent)]">
      <div className="container mx-auto px-6">
        <h2 className="text-center font-bold uppercase tracking-widest mb-12 text-black">Keep up with all the latest on our socials!</h2>
        
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-8">
            {socialLinks.map((social, index) => (
                <motion.a 
                    key={social.name} 
                    href={social.url || '#'}
                    target="_blank"
                    initial={{ opacity: 0, scale: 0.8 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.1 }}
                    className="aspect-square rounded-full overflow-hidden relative group border-4 border-black cursor-pointer"
                >
                    <img 
                        src={social.img}
                        alt={social.name}
                        className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-500 group-hover:scale-110" 
                    />
                    <div className="absolute inset-0 flex items-center justify-center bg-black/30 group-hover:bg-transparent transition-colors">
                        <span className="text-4xl md:text-6xl font-bold text-white uppercase italic drop-shadow-lg">{social.name}</span>
                    </div>
                </motion.a>
            ))}
        </div>
      </div>
    </section>
  );
};

export default Socials;

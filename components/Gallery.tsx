
import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Instagram, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { db, GalleryItem } from '../lib/db';
import { Reveal } from './Reveal';

const Gallery: React.FC = () => {
  const [content, setContent] = useState(db.config.get().content.gallery);
  const [images, setImages] = useState<GalleryItem[]>([]);
  
  useEffect(() => {
    setImages(db.gallery.getAll());
    const handleUpdate = () => {
        setContent(db.config.get().content.gallery);
        setImages(db.gallery.getAll());
    };
    window.addEventListener('db-update', handleUpdate);
    return () => window.removeEventListener('db-update', handleUpdate);
  }, []);

  return (
    <section id="gallery" className="py-24 bg-[var(--bg-primary)] relative">
      <div className="container mx-auto px-4">
        <div className="flex flex-col md:flex-row items-end justify-between mb-16 px-2">
            <div>
                 <Reveal>
                 <h2 className="text-[var(--accent)] font-bold uppercase tracking-widest mb-2">{content?.subtitle || "Inside the Club"}</h2>
                 <h3 className="text-5xl md:text-7xl font-bold uppercase text-white">{content?.title || "The Vibe"}</h3>
                 </Reveal>
            </div>
            <div className="hidden md:block pb-2">
                <Reveal>
                <p className="text-zinc-400 max-w-sm text-right">
                    {content?.description || "Where raw industrial design meets state-of-the-art performance."}
                </p>
                </Reveal>
            </div>
        </div>

        {images.length === 0 ? (
            <p className="text-center text-zinc-500 uppercase tracking-widest py-12">Gallery Updating...</p>
        ) : (
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4 auto-rows-[300px] mb-12">
                {images.map((img, index) => (
                    <motion.div
                        key={img.id}
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: index * 0.1 }}
                        className={`relative group overflow-hidden rounded-xl ${img.span}`}
                    >
                        <img 
                            src={img.url} 
                            alt="Gallery" 
                            className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700 transform group-hover:scale-110" 
                        />
                        <div className="absolute inset-0 bg-black/20 group-hover:bg-transparent transition-colors duration-300"></div>
                        
                        {/* Hover Overlay */}
                        <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                            <div className="bg-[var(--accent)] p-4 rounded-full">
                                <Instagram className="text-black w-6 h-6" />
                            </div>
                        </div>
                    </motion.div>
                ))}
            </div>
        )}

        <div className="flex justify-center">
             <Link 
                to="/gallery"
                target="_blank"
                className="px-10 py-4 border border-zinc-700 rounded-full text-white font-bold uppercase tracking-widest hover:bg-white hover:text-black transition-all duration-300 flex items-center gap-2 group"
             >
                 View Full Gallery
                 <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
             </Link>
        </div>
      </div>
    </section>
  );
};

export default Gallery;

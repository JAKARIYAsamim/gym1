
import React, { useRef, useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { ArrowLeft } from 'lucide-react';
import { db, GalleryItem } from '../lib/db';

const FullGallery: React.FC = () => {
  const [rotation, setRotation] = useState(0);
  const [images, setImages] = useState<GalleryItem[]>([]);

  useEffect(() => {
    setImages(db.gallery.getAll());
    const interval = setInterval(() => {
        setRotation(prev => prev + 0.2);
    }, 16);
    return () => clearInterval(interval);
  }, []);

  const radius = 400; // Distance from center
  const angleStep = images.length > 0 ? 360 / images.length : 0;

  return (
    <div className="min-h-screen bg-black overflow-hidden relative flex flex-col items-center justify-center text-white perspective-[1000px]">
        
        {/* Navigation */}
        <div className="absolute top-8 left-8 z-50">
            <a href="/" className="flex items-center gap-2 text-white hover:text-[var(--accent)] transition-colors uppercase font-bold tracking-widest text-sm bg-black/50 px-4 py-2 rounded-full border border-white/10 backdrop-blur">
                <ArrowLeft size={16} /> Back to Home
            </a>
        </div>

        <div className="relative z-10 text-center mb-24 pointer-events-none">
            <h1 className="text-4xl md:text-6xl font-bold uppercase italic tracking-tighter">Full <span className="text-[var(--accent)]">Immersion</span></h1>
            <p className="text-zinc-500 uppercase tracking-widest mt-2 text-xs">360° Visual Experience</p>
        </div>

        {/* 3D Scene */}
        {images.length > 0 && (
            <div 
                className="relative w-full h-[400px] flex items-center justify-center"
                style={{ 
                    transformStyle: "preserve-3d",
                    transform: `rotateY(${-rotation}deg)` 
                }}
            >
                {images.map((img, i) => {
                    const angle = i * angleStep;
                    
                    return (
                        <motion.div 
                            key={img.id}
                            className="absolute w-[200px] md:w-[280px] aspect-[2/3] rounded-xl overflow-hidden border border-zinc-700 bg-zinc-900 shadow-[0_0_30px_rgba(0,0,0,0.5)]"
                            style={{
                                transform: `rotateY(${angle}deg) translateZ(${radius}px)`,
                                backfaceVisibility: "hidden" // Only visible from front
                            }}
                        >
                            <img src={img.url} alt={`Gallery ${i}`} className="w-full h-full object-cover" />
                            <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent"></div>
                            <div className="absolute bottom-4 left-4">
                                <span className="text-2xl font-bold italic text-white/50">0{i+1}</span>
                            </div>
                        </motion.div>
                    );
                })}
            </div>
        )}

        {/* Interactive hint */}
        <div className="absolute bottom-10 flex gap-4">
             <button onClick={() => setRotation(r => r + 45)} className="p-4 rounded-full border border-zinc-800 hover:bg-[var(--accent)] hover:text-black transition-colors">
                 Rotate Left
             </button>
             <button onClick={() => setRotation(r => r - 45)} className="p-4 rounded-full border border-zinc-800 hover:bg-[var(--accent)] hover:text-black transition-colors">
                 Rotate Right
             </button>
        </div>

    </div>
  );
};

export default FullGallery;

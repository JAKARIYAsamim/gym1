
import React, { useRef, useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Play } from 'lucide-react';
import { db } from '../lib/db';
import { Reveal } from './Reveal';

const VideoShowcase: React.FC = () => {
    const [isPlaying, setIsPlaying] = useState(false);
    const [content, setContent] = useState(db.config.get().content.video);
    const videoRef = useRef<HTMLVideoElement>(null);

    useEffect(() => {
        const handleUpdate = () => setContent(db.config.get().content.video);
        window.addEventListener('db-update', handleUpdate);
        return () => window.removeEventListener('db-update', handleUpdate);
    }, []);

    const togglePlay = () => {
        if (videoRef.current) {
            if (isPlaying) {
                videoRef.current.pause();
            } else {
                videoRef.current.play();
            }
            setIsPlaying(!isPlaying);
        }
    };

    return (
        <section id="video" className="relative w-full h-[60vh] md:h-[80vh] bg-black overflow-hidden group">
            <video 
                ref={videoRef}
                className="absolute inset-0 w-full h-full object-cover opacity-60 group-hover:opacity-80 transition-opacity duration-700"
                poster={content?.posterUrl || "https://res.cloudinary.com/dyalnmjj5/video/upload/v123456/gym_czzumv.mp4"}
                loop
                playsInline
                muted={false}
                preload="auto"
            >
                <source src={content?.videoUrl || "https://res.cloudinary.com/dyalnmjj5/video/upload/v123456/gym_czzumv.mp4"} type="video/mp4" />
                Your browser does not support the video tag.
            </video>
            
            <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent"></div>

            <div className="absolute inset-0 flex flex-col items-center justify-center z-20">
                 <motion.button 
                    onClick={togglePlay}
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.9 }}
                    className="w-20 h-20 md:w-24 md:h-24 bg-white/10 backdrop-blur-md border border-white/20 rounded-full flex items-center justify-center text-white hover:bg-[color:var(--accent)] hover:text-black transition-all duration-300"
                 >
                     {isPlaying ? (
                        <div className="w-6 h-6 bg-current rounded-sm"></div>
                     ) : (
                        <Play className="w-8 h-8 md:w-10 md:h-10 ml-1 fill-current" />
                     )}
                 </motion.button>
                 
                 <div className="mt-8 text-center pointer-events-none">
                     <Reveal>
                        <span className="block text-[color:var(--accent)] font-bold uppercase tracking-[0.3em] text-sm mb-2">{content?.subtitle || "Experience The Energy"}</span>
                        <h2 className="text-5xl md:text-7xl font-bold uppercase text-white italic tracking-tighter">
                            {content?.title || "Watch The Hype"}
                        </h2>
                     </Reveal>
                 </div>
            </div>
        </section>
    );
};

export default VideoShowcase;

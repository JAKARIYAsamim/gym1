
import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowDown, Zap } from 'lucide-react';
import { db } from '../lib/db';
import { Reveal } from './Reveal';

const About: React.FC = () => {
  const [content, setContent] = useState(db.config.get().content.about);

  useEffect(() => {
    const handleUpdate = () => setContent(db.config.get().content.about);
    window.addEventListener('db-update', handleUpdate);
    return () => window.removeEventListener('db-update', handleUpdate);
  }, []);

  return (
    <section id="about" className="relative py-32 bg-[var(--bg-primary)] overflow-hidden flex justify-center items-center">
      
      {/* Background Pulse Effect */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-[color:var(--accent)]/5 rounded-full blur-[100px] animate-pulse"></div>

      <div className="container mx-auto px-4 relative z-10 flex justify-center">
        <Reveal width="100%">
            <div 
                className="relative bg-[color:var(--accent)] text-black rounded-[3rem] w-full max-w-5xl mx-auto shadow-[0_0_80px_rgba(250,204,21,0.2)] overflow-hidden flex flex-col md:flex-row"
            >
                {/* Left Side: Content */}
                <div className="p-12 md:p-16 flex-1 flex flex-col justify-center relative z-20">
                    <div className="flex items-center gap-2 mb-6 opacity-80">
                         <Zap size={20} className="fill-black" />
                         <span className="font-bold uppercase tracking-widest text-xs">{content?.subtitle || "ACTIVATE"}</span>
                    </div>

                    <h2 className="text-6xl md:text-8xl font-bold uppercase leading-[0.85] tracking-tighter mb-8 text-black">
                        {content?.title || "YOUR SENSES"}
                    </h2>
                    
                    <p className="text-lg md:text-xl font-medium leading-relaxed opacity-90 max-w-md border-l-2 border-black/20 pl-6">
                        {content?.description || "Experience fitness redefined. State of the art equipment, immersive classes, and a community that pushes you further."}
                    </p>
                </div>

                {/* Right Side: Image/Visual */}
                <div className="relative md:w-2/5 min-h-[300px] md:min-h-full overflow-hidden">
                     {/* Dynamic Image from DB or default */}
                     <div 
                        className="absolute inset-0 bg-cover bg-center mix-blend-multiply opacity-50 grayscale transition-all duration-700 hover:grayscale-0"
                        style={{ backgroundImage: `url(${content?.cardImage || 'https://images.unsplash.com/photo-1574680096145-d05b474e2155?q=80&w=800'})` }}
                     ></div>
                     
                     <div className="absolute inset-0 bg-gradient-to-r from-[color:var(--accent)] via-transparent to-transparent"></div>
                     
                     {/* Decorative Rotating Text */}
                     <div className="absolute bottom-[-50px] right-[-50px] animate-[spin_10s_linear_infinite]">
                        <svg viewBox="0 0 100 100" width="200" height="200">
                          <defs>
                            <path id="circle" d="M 50, 50 m -37, 0 a 37,37 0 1,1 74,0 a 37,37 0 1,1 -74,0" />
                          </defs>
                          <text fontSize="12" fontWeight="bold" letterSpacing="2">
                            <textPath xlinkHref="#circle">
                              PUSH YOUR LIMITS • PUSH YOUR LIMITS •
                            </textPath>
                          </text>
                        </svg>
                     </div>
                </div>

                {/* Top Notch */}
                <div className="absolute -top-1 left-1/2 -translate-x-1/2 bg-black text-[color:var(--accent)] px-8 py-3 rounded-b-xl border-b-4 border-l-4 border-r-4 border-white/10 shadow-lg z-30">
                    <ArrowDown size={24} className="animate-bounce" />
                </div>
            </div>
        </Reveal>
      </div>
    </section>
  );
};

export default About;

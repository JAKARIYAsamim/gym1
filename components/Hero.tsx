
import React, { useEffect, useState, useRef } from 'react';
import { motion, useScroll, useTransform, Variants, useMotionValue, useSpring } from 'framer-motion';
import { ArrowDown } from 'lucide-react';
import { db } from '../lib/db';

const Hero: React.FC = () => {
  const [content, setContent] = useState(db.config.get().content.hero);
  const { scrollY } = useScroll();
  const y1 = useTransform(scrollY, [0, 500], [0, 200]);
  const y2 = useTransform(scrollY, [0, 500], [0, -50]);

  // Mouse Interaction State
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const springX = useSpring(mouseX, { stiffness: 100, damping: 30 });
  const springY = useSpring(mouseY, { stiffness: 100, damping: 30 });

  const titleRotateX = useTransform(springY, [-0.5, 0.5], ["20deg", "-20deg"]);
  const titleRotateY = useTransform(springX, [-0.5, 0.5], ["-20deg", "20deg"]);

  useEffect(() => {
      const handleUpdate = () => setContent(db.config.get().content.hero);
      window.addEventListener('db-update', handleUpdate);
      return () => window.removeEventListener('db-update', handleUpdate);
  }, []);

  const handleMouseMove = (e: React.MouseEvent) => {
      const { clientX, clientY } = e;
      const { innerWidth, innerHeight } = window;
      const xPct = clientX / innerWidth - 0.5;
      const yPct = clientY / innerHeight - 0.5;
      mouseX.set(xPct);
      mouseY.set(yPct);
  };

  const container: Variants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.3
      }
    }
  };

  const item: Variants = {
    hidden: { y: 100, opacity: 0 },
    show: { y: 0, opacity: 1, transition: { type: "spring", stiffness: 100 } }
  };

  return (
    <section 
        id="hero" 
        className="relative h-screen w-full overflow-hidden bg-zinc-900 perspective-[1000px]"
        onMouseMove={handleMouseMove}
    >
      {/* Background Image Parallax with Dynamic URL */}
      <motion.div 
        style={{ y: y1 }}
        className="absolute inset-0 z-0"
      >
        <div 
            className="w-full h-[120%] bg-cover bg-center opacity-60 transition-all duration-1000"
            style={{ backgroundImage: `url(${content?.bgImage || 'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?q=80&w=2070'})` }}
        ></div>
        {/* Dynamic Spotlight Effect */}
        <motion.div 
            className="absolute inset-0 bg-[radial-gradient(circle_at_var(--x)_var(--y),_rgba(250,204,21,0.15),_rgba(0,0,0,0.8)_60%)] z-10 pointer-events-none"
            style={{ 
                //@ts-ignore
                "--x": useTransform(springX, [-0.5, 0.5], ["0%", "100%"]),
                "--y": useTransform(springY, [-0.5, 0.5], ["0%", "100%"])
            }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-[var(--bg-primary)]/20 to-[var(--bg-primary)]"></div>
      </motion.div>

      {/* Main Content */}
      <div className="relative z-20 h-full flex flex-col items-center justify-center px-4">
        
        {/* Floating Top Label */}
        <motion.div
           initial={{ opacity: 0, y: -20 }}
           animate={{ opacity: 1, y: 0 }}
           transition={{ delay: 0.5 }}
           className="absolute top-32 md:top-24 text-center"
        >
            <span className="text-[color:var(--accent)] font-bold tracking-[0.5em] text-xs uppercase bg-black/50 backdrop-blur-sm px-4 py-2 rounded-full border border-white/10">
                Premium Fitness Club
            </span>
        </motion.div>

        {/* Massive Typography - Interactive Tilt */}
        <motion.div 
            className="w-full max-w-[90vw] relative text-center leading-none"
            style={{ rotateX: titleRotateX, rotateY: titleRotateY, transformStyle: "preserve-3d" }}
        >
             {/* Filled Text */}
             <motion.h1 
                variants={container}
                initial="hidden"
                animate="show"
                className="text-[18vw] md:text-[14vw] font-bold uppercase text-white mix-blend-overlay tracking-tighter flex justify-center"
                style={{ transform: "translateZ(50px)" }}
             >
                {Array.from(content?.title1 || "IRON").map((letter, i) => (
                    <motion.span key={i} variants={item}>{letter}</motion.span>
                ))}
             </motion.h1>
             
             {/* Outlined Text */}
             <motion.h1 
                variants={container}
                initial="hidden"
                animate="show"
                className="text-[18vw] md:text-[14vw] font-bold uppercase absolute top-[45%] left-0 right-0 z-20 pointer-events-none flex justify-center"
                style={{ 
                    WebkitTextStroke: '1px var(--accent)',
                    color: 'transparent',
                    transform: "translateZ(80px)"
                }}
             >
                 {Array.from(content?.title2 || "&VOLT").map((letter, i) => (
                    <motion.span key={i} variants={item}>{letter}</motion.span>
                ))}
             </motion.h1>
        </motion.div>

        {/* CTA Button */}
        <motion.div
            style={{ y: y2 }}
            className="absolute z-30 left-1/2 -translate-x-1/2 bottom-20"
        >
             <a href="#about" className="group relative flex items-center justify-center w-20 h-20 md:w-24 md:h-24 rounded-full border border-white/30 bg-white/5 backdrop-blur-md hover:scale-110 hover:bg-[color:var(--accent)] hover:border-[color:var(--accent)] transition-all duration-500 cursor-pointer overflow-hidden shadow-[0_0_30px_rgba(255,255,255,0.1)]">
                <div className="absolute inset-0 bg-[color:var(--accent)] translate-y-full group-hover:translate-y-0 transition-transform duration-500 ease-out"></div>
                <div className="relative z-10 flex flex-col items-center gap-1 group-hover:text-black text-white transition-colors duration-300">
                    <span className="text-[6px] uppercase tracking-widest font-bold">Find Out</span>
                    <ArrowDown className="w-3 h-3 animate-bounce mt-1" />
                </div>
             </a>
        </motion.div>

        {/* Bottom Left Info */}
        <div className="absolute bottom-10 left-10 hidden md:block">
            <p className="text-xs text-zinc-400 uppercase tracking-widest max-w-[150px] leading-relaxed">
                {content?.subtitle}
            </p>
        </div>
        
         {/* Bottom Right Socials */}
        <div className="absolute bottom-10 right-10 hidden md:flex gap-6">
            {['IG', 'FB', 'YT'].map((social) => (
                <a key={social} href="#" className="text-sm font-bold text-white hover:text-[color:var(--accent)] transition-colors">{social}</a>
            ))}
        </div>

      </div>
    </section>
  );
};

export default Hero;

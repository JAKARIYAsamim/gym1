import React from 'react';
import { motion } from 'framer-motion';

const AnimatedBackground: React.FC = () => {
  return (
    <div className="fixed inset-0 z-0 pointer-events-none overflow-hidden">
      {/* Moving Grid Pattern */}
      <motion.div 
        className="absolute inset-0 opacity-[0.03]"
        style={{
             backgroundImage: 'linear-gradient(#ffffff 1px, transparent 1px), linear-gradient(90deg, #ffffff 1px, transparent 1px)',
             backgroundSize: '60px 60px'
        }}
        animate={{
            backgroundPosition: ['0px 0px', '60px 60px']
        }}
        transition={{
            duration: 20,
            repeat: Infinity,
            ease: "linear"
        }}
      />

      {/* Floating Energy Blob 1 */}
      <motion.div
        animate={{
          x: [0, 100, 0],
          y: [0, -100, 0],
          scale: [1, 1.2, 1],
        }}
        transition={{
          duration: 20,
          repeat: Infinity,
          ease: "easeInOut"
        }}
        className="absolute top-[-10%] left-[-10%] w-[40vw] h-[40vw] bg-[color:var(--accent)]/5 rounded-full blur-[120px]"
      />

       {/* Floating Energy Blob 2 */}
       <motion.div
        animate={{
          x: [0, -150, 0],
          y: [0, 100, 0],
          scale: [1, 1.5, 1],
        }}
        transition={{
          duration: 25,
          repeat: Infinity,
          ease: "easeInOut",
          delay: 2
        }}
        className="absolute bottom-[10%] right-[-5%] w-[30vw] h-[30vw] bg-zinc-700/20 rounded-full blur-[100px]"
      />

      {/* Animated Lines - NEW */}
      {[...Array(5)].map((_, i) => (
          <motion.div 
            key={i}
            className="absolute bg-[color:var(--accent)] h-[1px] opacity-20 shadow-[0_0_10px_var(--accent)]"
            style={{
                top: `${Math.random() * 100}%`,
                left: -100,
                width: 100
            }}
            animate={{
                x: ['0vw', '120vw'],
                opacity: [0, 1, 0]
            }}
            transition={{
                duration: Math.random() * 5 + 3,
                repeat: Infinity,
                delay: Math.random() * 5,
                ease: "linear"
            }}
          />
      ))}
      {[...Array(5)].map((_, i) => (
          <motion.div 
            key={`v-${i}`}
            className="absolute bg-[color:var(--accent)] w-[1px] opacity-20 shadow-[0_0_10px_var(--accent)]"
            style={{
                left: `${Math.random() * 100}%`,
                top: -100,
                height: 100
            }}
            animate={{
                y: ['0vh', '120vh'],
                opacity: [0, 1, 0]
            }}
            transition={{
                duration: Math.random() * 5 + 3,
                repeat: Infinity,
                delay: Math.random() * 5,
                ease: "linear"
            }}
          />
      ))}

    </div>
  );
};

export default AnimatedBackground;
import React from 'react';
import { motion } from 'framer-motion';

interface MarqueeProps {
  text: string;
  direction?: 'left' | 'right';
  filled?: boolean;
}

const Marquee: React.FC<MarqueeProps> = ({ text, direction = 'left', filled = false }) => {
  return (
    <div className={`py-6 overflow-hidden flex relative z-30 ${filled ? 'bg-yellow-400 text-black' : 'bg-black text-white border-y border-zinc-800'}`}>
      <motion.div
        className="flex whitespace-nowrap"
        animate={{ x: direction === 'left' ? "-50%" : "0%" }}
        initial={{ x: direction === 'left' ? "0%" : "-50%" }}
        transition={{ repeat: Infinity, ease: "linear", duration: 20 }}
      >
        {[...Array(10)].map((_, i) => (
          <span
            key={i}
            className={`text-6xl md:text-8xl font-bold uppercase italic tracking-tighter px-8 ${!filled && i % 2 === 0 ? 'stroke-text' : ''}`}
          >
            {text}
          </span>
        ))}
      </motion.div>
    </div>
  );
};

export default Marquee;
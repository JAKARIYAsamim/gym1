import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Instagram, Twitter } from 'lucide-react';
import { db, TrainerItem } from '../lib/db';
import { Reveal } from './Reveal';

const Trainers: React.FC = () => {
  const [trainers, setTrainers] = useState<TrainerItem[]>([]);
  const [content, setContent] = useState(db.config.get().content.trainers);

  useEffect(() => {
    setTrainers(db.trainers.getAll());
    const handleUpdate = () => {
        setTrainers(db.trainers.getAll());
        setContent(db.config.get().content.trainers);
    };
    window.addEventListener('db-update', handleUpdate);
    return () => window.removeEventListener('db-update', handleUpdate);
  }, []);

  return (
    <section id="trainers" className="py-24 relative">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
            <h2 className="text-6xl md:text-8xl font-bold uppercase italic opacity-10 absolute left-1/2 -translate-x-1/2 -top-10 w-full pointer-events-none">
                Coaches
            </h2>
            <Reveal width="100%">
            <div className="flex flex-col items-center">
                <h3 className="text-[color:var(--accent)] font-bold uppercase tracking-widest mb-2 relative z-10">{content?.subtitle || "Our Team"}</h3>
                <h2 className="text-4xl md:text-5xl font-bold uppercase relative z-10">{content?.description || "Built by"} <span className="text-[color:var(--accent)]">{content?.title || "Experts"}</span></h2>
            </div>
            </Reveal>
        </div>

        {trainers.length === 0 ? (
           <p className="text-zinc-500 text-center text-xl uppercase tracking-widest">Team updating...</p>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {trainers.map((trainer, index) => (
              <motion.div
                key={trainer.id}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="group relative overflow-hidden"
              >
                <div className="aspect-[3/4] overflow-hidden bg-zinc-800">
                  <img
                      src={trainer.img}
                      alt={trainer.name}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105 grayscale group-hover:grayscale-0"
                  />
                </div>
                
                <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-center items-center gap-4">
                   <div className="flex gap-4">
                      <div className="p-3 bg-[color:var(--accent)] rounded-full text-black hover:bg-white transition-colors cursor-pointer">
                          <Instagram size={20} />
                      </div>
                      <div className="p-3 bg-[color:var(--accent)] rounded-full text-black hover:bg-white transition-colors cursor-pointer">
                          <Twitter size={20} />
                      </div>
                   </div>
                </div>

                <div className="mt-4 text-center">
                  <h3 className="text-xl font-bold uppercase italic text-white group-hover:text-[color:var(--accent)] transition-colors">{trainer.name}</h3>
                  <p className="text-zinc-500 text-sm uppercase tracking-wider">{trainer.role}</p>
                </div>
              </motion.div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
};

export default Trainers;
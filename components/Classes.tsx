import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { db, ClassItem } from '../lib/db';
import { Reveal } from './Reveal';

const Classes: React.FC = () => {
  const [classes, setClasses] = useState<ClassItem[]>([]);
  const [content, setContent] = useState(db.config.get().content.classes);

  useEffect(() => {
    setClasses(db.classes.getAll());
    const handleUpdate = () => {
        setClasses(db.classes.getAll());
        setContent(db.config.get().content.classes);
    };
    window.addEventListener('db-update', handleUpdate);
    return () => window.removeEventListener('db-update', handleUpdate);
  }, []);

  return (
    <section id="classes" className="py-24 bg-black">
      <div className="container mx-auto px-6">
        <Reveal>
        <h2 className="text-[12vw] leading-[0.8] font-bold uppercase text-[color:var(--accent)] text-center mb-16">
          {content?.title || "CLASSES"}
        </h2>
        </Reveal>

        {classes.length === 0 ? (
          <p className="text-zinc-500 text-center text-xl uppercase tracking-widest">No classes scheduled.</p>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {classes.map((cls, index) => (
              <motion.div
                key={cls.id}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.2 }}
                className="group relative h-[500px] overflow-hidden rounded-2xl cursor-pointer"
              >
                <img
                  src={cls.img}
                  alt={cls.name}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent"></div>
                
                <div className="absolute bottom-8 left-8 flex items-end justify-between w-[calc(100%-4rem)]">
                  <h3 className="text-3xl font-bold uppercase italic text-white flex flex-col">
                    <span className="text-xs font-normal not-italic tracking-widest text-[color:var(--accent)] mb-2">{cls.type}</span>
                    {cls.name}
                  </h3>
                  <div className="bg-[color:var(--accent)] rounded-full p-2 text-black opacity-0 group-hover:opacity-100 transition-opacity transform translate-y-4 group-hover:translate-y-0">
                      <ArrowUpRight size={24} />
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
};

export default Classes;
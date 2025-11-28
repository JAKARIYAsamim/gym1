
import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Settings, Zap, Database } from 'lucide-react';
import { db, EquipmentItem } from '../lib/db';
import { Reveal } from './Reveal';

const Equipment: React.FC = () => {
  const [content, setContent] = useState(db.config.get().content.equipment);
  const [equipmentList, setEquipmentList] = useState<EquipmentItem[]>([]);

  useEffect(() => {
      setEquipmentList(db.equipment.getAll());
      const handleUpdate = () => {
          setContent(db.config.get().content.equipment);
          setEquipmentList(db.equipment.getAll());
      };
      window.addEventListener('db-update', handleUpdate);
      return () => window.removeEventListener('db-update', handleUpdate);
  }, []);

  return (
    <section id="equipment" className="py-24 bg-zinc-950 relative overflow-hidden">
      {/* Background Decor */}
      <div className="absolute right-0 top-0 w-1/3 h-full bg-gradient-to-l from-zinc-900 to-transparent pointer-events-none"></div>
      
      <div className="container mx-auto px-6 relative z-10">
        
        <div className="flex flex-col md:flex-row items-end justify-between mb-16">
            <div className="max-w-2xl">
                <Reveal>
                <div className="flex items-center gap-2 text-[color:var(--accent)] mb-2">
                    <Database size={16} />
                    <span className="font-bold uppercase tracking-widest text-xs">{content?.subtitle || "Inventory"}</span>
                </div>
                <h2 className="text-5xl md:text-8xl font-bold uppercase italic text-white leading-none">
                    {content?.title || "The Arsenal"}
                </h2>
                <p className="mt-6 text-zinc-400 text-lg border-l-2 border-[color:var(--accent)] pl-4">
                    {content?.description || "We don't compromise on quality."}
                </p>
                </Reveal>
            </div>
            
            <div className="hidden md:flex gap-4 mt-8 md:mt-0">
                <div className="px-6 py-3 border border-zinc-800 rounded bg-black flex items-center gap-3">
                    <Settings className="text-[color:var(--accent)]" size={20} />
                    <div className="flex flex-col">
                        <span className="text-xs text-zinc-500 uppercase font-bold">Maintenance</span>
                        <span className="text-white font-bold text-sm">Daily Checks</span>
                    </div>
                </div>
                <div className="px-6 py-3 border border-zinc-800 rounded bg-black flex items-center gap-3">
                    <Zap className="text-[color:var(--accent)]" size={20} />
                    <div className="flex flex-col">
                        <span className="text-xs text-zinc-500 uppercase font-bold">Powered By</span>
                        <span className="text-white font-bold text-sm">Technogym</span>
                    </div>
                </div>
            </div>
        </div>

        {equipmentList.length === 0 ? (
            <p className="text-zinc-500 text-center uppercase tracking-widest">Updating Inventory...</p>
        ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-1">
                {equipmentList.map((item, index) => (
                    <motion.div 
                        key={item.id}
                        initial={{ opacity: 0, scale: 0.95 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true }}
                        transition={{ delay: index * 0.05 }}
                        className="group relative h-80 bg-zinc-900 border border-zinc-900 overflow-hidden cursor-crosshair hover:z-10 hover:border-[color:var(--accent)]/50 transition-all duration-300"
                    >
                        {/* Scanner Effect */}
                        <motion.div 
                            className="absolute left-0 right-0 h-[2px] bg-[color:var(--accent)] z-30 shadow-[0_0_15px_var(--accent)] opacity-0 group-hover:opacity-100"
                            transition={{ duration: 1.5, repeat: Infinity, ease: "linear" }}
                            initial={{ top: "0%" }}
                            whileHover={{ top: ["0%", "100%"] }}
                        />
                        
                        {/* Image Background */}
                        <img 
                            src={item.img} 
                            alt={item.name} 
                            className="w-full h-full object-cover opacity-50 group-hover:opacity-30 group-hover:scale-105 transition-all duration-700 grayscale group-hover:grayscale-0"
                        />
                        
                        {/* Content Overlay */}
                        <div className="absolute inset-0 p-6 flex flex-col justify-between z-20">
                            <div className="flex justify-between items-start">
                                <span className="text-xs font-bold uppercase tracking-widest text-black bg-[color:var(--accent)] px-2 py-1 rounded">
                                    {item.category}
                                </span>
                                <span className="text-[10px] font-mono text-zinc-500 opacity-0 group-hover:opacity-100 transition-opacity">
                                    0{index + 1}
                                </span>
                            </div>

                            <div className="transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
                                <h3 className="text-xl font-bold uppercase italic text-white mb-2 leading-none">
                                    {item.name}
                                </h3>
                                <p className="text-sm text-zinc-400 line-clamp-2 opacity-0 group-hover:opacity-100 transition-opacity duration-500 delay-100">
                                    {item.description}
                                </p>
                            </div>
                        </div>

                        {/* Technical Corners */}
                        <div className="absolute top-0 left-0 w-2 h-2 border-l border-t border-zinc-700 group-hover:border-[color:var(--accent)] transition-colors z-20"></div>
                        <div className="absolute bottom-0 right-0 w-2 h-2 border-r border-b border-zinc-700 group-hover:border-[color:var(--accent)] transition-colors z-20"></div>
                        
                        {/* Scanline Grid Overlay */}
                        <div className="absolute inset-0 bg-[linear-gradient(transparent_2px,_#000_2px)] bg-[length:100%_4px] opacity-0 group-hover:opacity-20 transition-opacity pointer-events-none z-10"></div>
                    </motion.div>
                ))}
            </div>
        )}
        
        {/* Bottom Banner */}
        <div className="mt-16 border-t border-zinc-800 pt-8 flex justify-between items-center text-xs font-mono text-zinc-500 uppercase tracking-widest">
             <span>Model: 2024 Series</span>
             <span className="hidden md:inline">Full Calibration Verified</span>
             <span>Iron & Volt Standard</span>
        </div>

      </div>
    </section>
  );
};

export default Equipment;

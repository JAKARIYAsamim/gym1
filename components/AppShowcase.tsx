import React from 'react';
import { motion } from 'framer-motion';

const AppShowcase: React.FC = () => {
  return (
    <section className="py-32 bg-zinc-950 relative overflow-hidden">
      
      {/* Background Glow */}
      <div className="absolute top-1/2 right-0 w-[500px] h-[500px] bg-yellow-400/10 rounded-full blur-[100px]"></div>

      <div className="container mx-auto px-6 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
            
            <div className="order-2 md:order-1">
                <h3 className="text-yellow-400 font-bold uppercase tracking-widest mb-4">Go Digital</h3>
                <h2 className="text-5xl md:text-8xl font-bold uppercase italic leading-[0.9] mb-8">
                    IRON <br/> APP
                </h2>
                <p className="text-zinc-400 text-lg mb-8 max-w-md leading-relaxed">
                    Schedule classes, track your progress, and manage your membership all from the palm of your hand.
                </p>
                <div className="flex flex-wrap gap-4">
                    <button className="px-6 py-3 bg-white text-black rounded-lg font-bold flex items-center gap-2 hover:bg-yellow-400 transition-colors">
                        <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24"><path d="M17.5,12.8c-0.1,0.5-0.3,1-0.6,1.4c-1.1,1.6-2.3,3.2-2.7,3.5c-0.5,0.4-0.9,0.8-1.5,0.8c-0.6,0-1.1-0.4-1.6-0.6c-0.6-0.2-1.3-0.2-2,0c-0.6,0.2-1,0.6-1.6,0.6c-0.6,0-1-0.4-1.5-0.8c-0.4-0.3-1.6-1.9-2.7-3.5c-2.3-3.3-2.3-7.7,1.8-10.4c1-0.7,2.1-1.1,3.2-1.1c0.6,0,1.1,0.2,1.6,0.4c0.5,0.2,0.9,0.2,1.4,0c0.5-0.2,1.1-0.4,1.7-0.4c1.1,0,2.1,0.4,3.1,1c0.5,0.3,1,0.7,1.3,1.2C15,5.6,13.6,7.4,13.6,9.8c0,2.6,1.6,4.6,3.9,5.2C17.6,15.7,17.6,16,17.5,12.8z M13.8,3.2c-0.5-0.6-1.1-1-1.7-1.1c-0.1,0.6,0.1,1.2,0.4,1.7c0.4,0.6,1,1,1.7,1.1C14.3,4.4,14.2,3.7,13.8,3.2z"/></svg>
                        App Store
                    </button>
                    <button className="px-6 py-3 bg-zinc-800 text-white border border-zinc-700 rounded-lg font-bold flex items-center gap-2 hover:bg-zinc-700 transition-colors">
                        <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24"><path d="M3,12c0-3.3,1.3-6.3,3.5-8.5C8.7,1.3,11.7,0,15,0c1.7,0,3.3,0.3,4.8,1l-2,3.5c-0.9-0.4-1.8-0.6-2.8-0.6c-4.4,0-8,3.6-8,8s3.6,8,8,8c1,0,1.9-0.2,2.8-0.6l2,3.5c-1.5,0.7-3.1,1-4.8,1C11.7,24,8.7,22.7,6.5,20.5C4.3,18.3,3,15.3,3,12z M20.5,14l-2.6-4.5l2.6-4.5h5.2l-2.6,4.5l2.6,4.5H20.5z"/></svg>
                        Google Play
                    </button>
                </div>
            </div>

            <div className="order-1 md:order-2 flex justify-center">
                <motion.div 
                    initial={{ y: 50, opacity: 0 }}
                    whileInView={{ y: 0, opacity: 1 }}
                    transition={{ duration: 1 }}
                    className="relative w-64 md:w-80 h-[500px] md:h-[600px] bg-black border-8 border-zinc-800 rounded-[3rem] shadow-2xl overflow-hidden"
                >
                    {/* Fake App UI */}
                    <div className="w-full h-full bg-zinc-900 relative">
                        <div className="absolute top-0 left-0 w-full h-8 bg-black z-20 rounded-b-xl"></div>
                        <img src="https://images.unsplash.com/photo-1571902943202-507ec2618e8f?q=80&w=600&auto=format&fit=crop" className="w-full h-1/2 object-cover opacity-80" alt="App Header"/>
                        <div className="p-6">
                            <div className="h-4 w-1/3 bg-yellow-400 rounded mb-4"></div>
                            <div className="h-8 w-3/4 bg-zinc-800 rounded mb-2"></div>
                            <div className="h-8 w-1/2 bg-zinc-800 rounded mb-6"></div>
                            
                            <div className="grid grid-cols-2 gap-4">
                                <div className="h-24 bg-zinc-800 rounded-xl"></div>
                                <div className="h-24 bg-zinc-800 rounded-xl"></div>
                            </div>
                        </div>
                        {/* Floating Navigation */}
                        <div className="absolute bottom-4 left-1/2 -translate-x-1/2 w-[90%] h-16 bg-zinc-800/90 backdrop-blur rounded-full flex justify-around items-center px-4">
                             <div className="w-8 h-8 bg-yellow-400 rounded-full"></div>
                             <div className="w-8 h-8 bg-white/20 rounded-full"></div>
                             <div className="w-8 h-8 bg-white/20 rounded-full"></div>
                        </div>
                    </div>
                </motion.div>
            </div>

        </div>
      </div>
    </section>
  );
};

export default AppShowcase;
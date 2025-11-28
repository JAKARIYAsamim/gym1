
import React, { useState, useEffect } from 'react';
import { Dumbbell, Instagram, Facebook, Twitter, Youtube, Send } from 'lucide-react';
import { db } from '../lib/db';

const Footer: React.FC = () => {
  const [socials, setSocials] = useState(db.config.get().socials);

  useEffect(() => {
    const handleUpdate = () => setSocials(db.config.get().socials);
    window.addEventListener('db-update', handleUpdate);
    return () => window.removeEventListener('db-update', handleUpdate);
  }, []);

  return (
    <footer className="bg-zinc-950 border-t border-zinc-900 pt-24 pb-12 overflow-hidden relative">
      {/* Giant Watermark */}
      <div className="absolute -bottom-20 left-0 w-full text-center pointer-events-none opacity-[0.03]">
        <h1 className="text-[25vw] font-bold uppercase leading-none">IRON</h1>
      </div>

      <div className="container mx-auto px-6 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 mb-20">
            
            {/* Brand Column */}
            <div className="md:col-span-5">
                <div className="flex items-center gap-2 mb-6">
                    <span className="text-4xl font-bold uppercase italic tracking-tighter text-white">
                        Iron<span className="text-[color:var(--accent)]">&</span>Volt
                    </span>
                </div>
                <p className="text-zinc-400 max-w-sm text-lg leading-relaxed mb-8">
                    More than a gym. We are a collective of individuals committed to pushing past mediocrity. Join the movement.
                </p>
                <div className="flex gap-4">
                    {socials.instagram && (
                        <a href={socials.instagram} target="_blank" className="w-12 h-12 rounded-full border border-zinc-800 flex items-center justify-center text-white hover:bg-[color:var(--accent)] hover:text-black hover:border-[color:var(--accent)] transition-all">
                            <Instagram size={20} />
                        </a>
                    )}
                    {socials.facebook && (
                        <a href={socials.facebook} target="_blank" className="w-12 h-12 rounded-full border border-zinc-800 flex items-center justify-center text-white hover:bg-[color:var(--accent)] hover:text-black hover:border-[color:var(--accent)] transition-all">
                            <Facebook size={20} />
                        </a>
                    )}
                    {socials.youtube && (
                        <a href={socials.youtube} target="_blank" className="w-12 h-12 rounded-full border border-zinc-800 flex items-center justify-center text-white hover:bg-[color:var(--accent)] hover:text-black hover:border-[color:var(--accent)] transition-all">
                            <Youtube size={20} />
                        </a>
                    )}
                </div>
            </div>

            {/* Links Column */}
            <div className="md:col-span-3">
                <h3 className="text-white font-bold uppercase tracking-widest mb-8">Explore</h3>
                <ul className="space-y-4 text-zinc-500 font-medium">
                    <li><a href="#about" className="hover:text-[color:var(--accent)] transition-colors">The Experience</a></li>
                    <li><a href="#facilities" className="hover:text-[color:var(--accent)] transition-colors">Our Clubs</a></li>
                    <li><a href="#classes" className="hover:text-[color:var(--accent)] transition-colors">Class Schedule</a></li>
                    <li><a href="#trainers" className="hover:text-[color:var(--accent)] transition-colors">Coaches</a></li>
                    <li><a href="#membership" className="hover:text-[color:var(--accent)] transition-colors">Membership</a></li>
                </ul>
            </div>

            {/* Newsletter Column */}
            <div className="md:col-span-4">
                <h3 className="text-white font-bold uppercase tracking-widest mb-8">Stay Updated</h3>
                <p className="text-zinc-500 mb-6">Subscribe for training tips, exclusive offers, and event announcements.</p>
                <form className="relative">
                    <input 
                        type="email" 
                        placeholder="ENTER YOUR EMAIL" 
                        className="w-full bg-zinc-900 border border-zinc-800 rounded-lg py-4 px-6 text-white text-sm font-bold uppercase focus:outline-none focus:border-[color:var(--accent)] transition-colors placeholder:text-zinc-700"
                    />
                    <button type="button" className="absolute right-2 top-2 bottom-2 bg-[color:var(--accent)] text-black px-4 rounded font-bold hover:bg-white transition-colors">
                        <Send size={18} />
                    </button>
                </form>
            </div>
        </div>

        <div className="border-t border-zinc-900 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
             <div className="text-zinc-600 text-xs uppercase tracking-wider font-bold">
                © {new Date().getFullYear()} Iron & Volt Gym. All Rights Reserved.
            </div>
            <div className="flex gap-6 text-xs uppercase font-bold text-zinc-600">
                <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
                <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
                <a href="/login" className="hover:text-[color:var(--accent)] transition-colors">Admin Login</a>
            </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;

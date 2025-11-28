import React, { useState, useEffect } from 'react';
import { MapPin, Phone, Mail, Clock, CheckCircle } from 'lucide-react';
import { db } from '../lib/db';
import { Reveal } from './Reveal';

const Contact: React.FC = () => {
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    message: ''
  });
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success'>('idle');
  const [content, setContent] = useState(db.config.get().content.contact);

  useEffect(() => {
    const handleUpdate = () => setContent(db.config.get().content.contact);
    window.addEventListener('db-update', handleUpdate);
    return () => window.removeEventListener('db-update', handleUpdate);
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setStatus('submitting');
    
    // Simulate API delay
    setTimeout(() => {
        db.messages.add(formData);
        setStatus('success');
        setFormData({ firstName: '', lastName: '', email: '', message: '' });
        
        // Reset status after 3 seconds
        setTimeout(() => setStatus('idle'), 3000);
    }, 1000);
  };

  return (
    <section id="contact" className="py-24 bg-black text-white">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          <div>
            <Reveal>
            <h2 className="text-5xl md:text-6xl font-bold uppercase italic mb-8">Get In <span className="text-[color:var(--accent)]">{content.title}</span></h2>
            <p className="text-zinc-400 mb-12">
                {content.description}
            </p>
            </Reveal>

            <div className="space-y-8">
                <Reveal>
                <div className="flex items-start gap-4">
                    <MapPin className="text-[color:var(--accent)] shrink-0 mt-1" />
                    <div>
                        <h4 className="font-bold uppercase tracking-wider mb-1">Location</h4>
                        <p className="text-zinc-400">{content.address}</p>
                    </div>
                </div>
                </Reveal>
                <Reveal>
                <div className="flex items-start gap-4">
                    <Clock className="text-[color:var(--accent)] shrink-0 mt-1" />
                    <div>
                        <h4 className="font-bold uppercase tracking-wider mb-1">Hours</h4>
                        <p className="text-zinc-400">Mon - Fri: 5:00 AM - 11:00 PM</p>
                        <p className="text-zinc-400">Sat - Sun: 7:00 AM - 9:00 PM</p>
                    </div>
                </div>
                </Reveal>
                <Reveal>
                <div className="flex items-start gap-4">
                    <Phone className="text-[color:var(--accent)] shrink-0 mt-1" />
                    <div>
                        <h4 className="font-bold uppercase tracking-wider mb-1">Call Us</h4>
                        <p className="text-zinc-400">{content.phone}</p>
                    </div>
                </div>
                </Reveal>
            </div>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6 pt-4 relative">
            {status === 'success' && (
                <div className="absolute inset-0 bg-black/90 backdrop-blur-sm flex flex-col items-center justify-center z-20 rounded-lg border border-[color:var(--accent)]/30">
                    <CheckCircle className="text-[color:var(--accent)] w-16 h-16 mb-4" />
                    <h3 className="text-2xl font-bold uppercase italic text-white">Message Sent</h3>
                    <p className="text-zinc-400">We will get back to you shortly.</p>
                </div>
            )}

            <div className="grid grid-cols-2 gap-6">
                <div className="space-y-2">
                    <label className="text-xs font-bold uppercase tracking-widest text-zinc-500">First Name</label>
                    <input 
                        required
                        type="text" 
                        value={formData.firstName}
                        onChange={(e) => setFormData({...formData, firstName: e.target.value})}
                        className="w-full bg-transparent border-b border-zinc-700 py-3 text-white focus:outline-none focus:border-[color:var(--accent)] transition-colors" 
                    />
                </div>
                <div className="space-y-2">
                    <label className="text-xs font-bold uppercase tracking-widest text-zinc-500">Last Name</label>
                    <input 
                        required
                        type="text" 
                        value={formData.lastName}
                        onChange={(e) => setFormData({...formData, lastName: e.target.value})}
                        className="w-full bg-transparent border-b border-zinc-700 py-3 text-white focus:outline-none focus:border-[color:var(--accent)] transition-colors" 
                    />
                </div>
            </div>
            <div className="space-y-2">
                <label className="text-xs font-bold uppercase tracking-widest text-zinc-500">Email</label>
                <input 
                    required
                    type="email" 
                    value={formData.email}
                    onChange={(e) => setFormData({...formData, email: e.target.value})}
                    className="w-full bg-transparent border-b border-zinc-700 py-3 text-white focus:outline-none focus:border-[color:var(--accent)] transition-colors" 
                />
            </div>
            <div className="space-y-2">
                <label className="text-xs font-bold uppercase tracking-widest text-zinc-500">Message</label>
                <textarea 
                    required
                    rows={4} 
                    value={formData.message}
                    onChange={(e) => setFormData({...formData, message: e.target.value})}
                    className="w-full bg-transparent border-b border-zinc-700 py-3 text-white focus:outline-none focus:border-[color:var(--accent)] transition-colors resize-none"
                ></textarea>
            </div>
            <button 
                type="submit" 
                disabled={status === 'submitting'}
                className="px-10 py-4 bg-white text-black font-bold uppercase tracking-widest hover:bg-[color:var(--accent)] transition-colors w-full md:w-auto disabled:opacity-50"
            >
                {status === 'submitting' ? 'Sending...' : 'Send Message'}
            </button>
          </form>
        </div>
      </div>
    </section>
  );
};

export default Contact;
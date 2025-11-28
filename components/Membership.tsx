import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Check, Star, X } from 'lucide-react';
import { db, PlanItem } from '../lib/db';

const Membership: React.FC = () => {
  const [plans, setPlans] = useState<PlanItem[]>([]);
  const [selectedPlan, setSelectedPlan] = useState<PlanItem | null>(null);
  const [formData, setFormData] = useState({ name: '', phone: '', gender: 'male', address: '' });
  const [status, setStatus] = useState('idle');

  useEffect(() => {
    setPlans(db.plans.getAll());
    const handleUpdate = () => setPlans(db.plans.getAll());
    window.addEventListener('db-update', handleUpdate);
    return () => window.removeEventListener('db-update', handleUpdate);
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if(selectedPlan) {
        db.membershipRequests.add({
            planName: selectedPlan.name,
            ...formData
        });
        setStatus('success');
        setTimeout(() => {
            setStatus('idle');
            setSelectedPlan(null);
            setFormData({ name: '', phone: '', gender: 'male', address: '' });
        }, 2000);
    }
  };

  return (
    <section id="membership" className="py-24 bg-[var(--bg-primary)] text-white overflow-hidden relative perspective-1000">
      
      {/* Background Typography Art */}
      <div className="absolute top-0 left-0 w-full overflow-hidden pointer-events-none opacity-5">
        <span className="text-[20vw] font-bold uppercase leading-none whitespace-nowrap">JOIN THE CULT</span>
      </div>

      <div className="container mx-auto px-6 relative z-10">
        
        {/* Header Art */}
        <div className="flex flex-col md:flex-row justify-center items-center gap-4 mb-20 text-center md:text-left">
            <h2 className="text-[12vw] md:text-[8vw] leading-[0.8] font-bold uppercase tracking-tighter text-[var(--accent)]">
                FITNESS
            </h2>
            <div className="flex flex-col items-center md:items-start z-10">
                 <span className="script-font text-white text-4xl md:text-6xl -rotate-6 mb-2">Go</span>
                 <h2 className="text-[12vw] md:text-[8vw] leading-[0.8] font-bold uppercase tracking-tighter stroke-text">
                    STRONG
                 </h2>
            </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
           {plans.map((plan, index) => (
               <motion.div
                key={index}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                whileHover={{ y: -15, scale: 1.02 }}
                viewport={{ once: true }}
                transition={{ duration: 0.3, delay: index * 0.1 }}
                className={`relative p-8 md:p-10 flex flex-col h-full border ${plan.highlight ? 'bg-zinc-900 border-[var(--accent)]' : 'bg-black border-zinc-800'} rounded-2xl hover:border-[var(--accent)] transition-colors duration-300 group shadow-xl`}
               >
                   {plan.highlight && (
                       <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-[var(--accent)] text-black px-4 py-1 text-xs font-bold uppercase tracking-widest rounded-full flex items-center gap-1 shadow-lg shadow-yellow-400/20 z-20">
                           <Star size={12} fill="black" /> Best Value
                       </div>
                   )}

                   <div className="mb-8">
                       <h3 className={`text-lg font-bold uppercase tracking-widest mb-4 ${plan.highlight ? 'text-[var(--accent)]' : 'text-zinc-400 group-hover:text-white'}`}>{plan.name}</h3>
                       <div className="flex items-baseline gap-1">
                           <span className="text-2xl font-serif text-zinc-500">$</span>
                           <span className="text-6xl md:text-7xl font-bold italic tracking-tighter">{plan.price}</span>
                       </div>
                       <p className="text-zinc-500 text-sm mt-4 font-medium">{plan.description}</p>
                   </div>

                   <ul className="space-y-4 mb-10 flex-grow">
                       {plan.features.map((feature, i) => (
                           <li key={i} className="flex items-center gap-3 text-sm font-medium text-zinc-300">
                               <div className={`p-1 rounded-full ${plan.highlight ? 'bg-[var(--accent)] text-black' : 'bg-zinc-800 text-zinc-400'}`}>
                                    <Check size={10} strokeWidth={4} />
                               </div>
                               {feature}
                           </li>
                       ))}
                   </ul>

                   <button 
                    onClick={() => setSelectedPlan(plan)}
                    className={`w-full py-4 font-bold uppercase tracking-widest text-sm transition-all duration-300 ${
                        plan.highlight 
                        ? 'bg-[var(--accent)] text-black hover:bg-white' 
                        : 'border border-zinc-700 text-white hover:bg-white hover:text-black hover:border-white'
                    }`}
                   >
                       Choose Plan
                   </button>
               </motion.div>
           ))}
        </div>
      </div>

      {/* Membership Form Modal */}
      <AnimatePresence>
        {selectedPlan && (
            <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
                 <motion.div 
                    initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
                    className="absolute inset-0 bg-black/90 backdrop-blur-sm"
                    onClick={() => setSelectedPlan(null)}
                />
                <motion.div 
                    initial={{ scale: 0.9, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} exit={{ scale: 0.9, opacity: 0 }}
                    className="relative bg-zinc-900 border border-zinc-800 p-8 rounded-2xl w-full max-w-lg z-10 shadow-2xl"
                >
                     {status === 'success' ? (
                        <div className="flex flex-col items-center justify-center py-8 text-center">
                            <Check className="text-[var(--accent)] w-16 h-16 mb-4" />
                            <h3 className="text-2xl font-bold uppercase italic text-white">Welcome Aboard!</h3>
                            <p className="text-zinc-400 mt-2">Our team will contact you to finalize your {selectedPlan.name} membership.</p>
                        </div>
                    ) : (
                        <>
                            <div className="flex justify-between items-center mb-6">
                                <h3 className="text-2xl font-bold uppercase italic text-white">Join - {selectedPlan.name}</h3>
                                <button onClick={() => setSelectedPlan(null)} className="text-zinc-500 hover:text-white"><X /></button>
                            </div>
                            <form onSubmit={handleSubmit} className="space-y-4">
                                <div>
                                    <label className="text-xs font-bold uppercase text-zinc-500">Full Name</label>
                                    <input 
                                        required 
                                        value={formData.name}
                                        onChange={e => setFormData({...formData, name: e.target.value})}
                                        className="w-full bg-black border border-zinc-700 p-3 rounded text-white focus:border-[var(--accent)] outline-none" 
                                    />
                                </div>
                                <div>
                                    <label className="text-xs font-bold uppercase text-zinc-500">Phone Number</label>
                                    <input 
                                        required 
                                        type="tel"
                                        value={formData.phone}
                                        onChange={e => setFormData({...formData, phone: e.target.value})}
                                        className="w-full bg-black border border-zinc-700 p-3 rounded text-white focus:border-[var(--accent)] outline-none" 
                                    />
                                </div>
                                <div>
                                    <label className="text-xs font-bold uppercase text-zinc-500">Gender</label>
                                    <select 
                                        value={formData.gender}
                                        onChange={e => setFormData({...formData, gender: e.target.value})}
                                        className="w-full bg-black border border-zinc-700 p-3 rounded text-white focus:border-[var(--accent)] outline-none"
                                    >
                                        <option value="male">Male</option>
                                        <option value="female">Female</option>
                                        <option value="other">Other</option>
                                    </select>
                                </div>
                                <div>
                                    <label className="text-xs font-bold uppercase text-zinc-500">Address</label>
                                    <textarea 
                                        required 
                                        value={formData.address}
                                        onChange={e => setFormData({...formData, address: e.target.value})}
                                        className="w-full bg-black border border-zinc-700 p-3 rounded text-white focus:border-[var(--accent)] outline-none"
                                        rows={2}
                                    />
                                </div>
                                <button type="submit" className="w-full bg-[var(--accent)] text-black font-bold uppercase py-4 rounded hover:bg-white transition-colors">
                                    Submit Application
                                </button>
                            </form>
                        </>
                    )}
                </motion.div>
            </div>
        )}
      </AnimatePresence>
    </section>
  );
};

export default Membership;
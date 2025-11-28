import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ShoppingBag, X, Check } from 'lucide-react';
import { db, ShopItem } from '../lib/db';
import { Reveal } from './Reveal';

const Shop: React.FC = () => {
  const [items, setItems] = useState<ShopItem[]>([]);
  const [selectedItem, setSelectedItem] = useState<ShopItem | null>(null);
  const [orderForm, setOrderForm] = useState({ name: '', address: '', phone: '', quantity: 1 });
  const [orderStatus, setOrderStatus] = useState<'idle' | 'success'>('idle');
  const [content, setContent] = useState(db.config.get().content.shop);

  useEffect(() => {
    setItems(db.shop.getAll());
    const handleUpdate = () => {
        setItems(db.shop.getAll());
        setContent(db.config.get().content.shop);
    };
    window.addEventListener('db-update', handleUpdate);
    return () => window.removeEventListener('db-update', handleUpdate);
  }, []);

  const handleBuy = (e: React.FormEvent) => {
    e.preventDefault();
    if (selectedItem) {
        db.orders.add({
            itemName: selectedItem.name,
            customerName: orderForm.name,
            address: orderForm.address,
            phone: orderForm.phone,
            quantity: orderForm.quantity
        });
        setOrderStatus('success');
        setTimeout(() => {
            setOrderStatus('idle');
            setSelectedItem(null);
            setOrderForm({ name: '', address: '', phone: '', quantity: 1 });
        }, 2000);
    }
  };

  return (
    <section id="shop" className="py-24 bg-zinc-950 relative">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
            <Reveal width="100%">
            <div className="flex flex-col items-center">
                <h2 className="text-[color:var(--accent)] font-bold uppercase tracking-widest mb-2">{content.subtitle}</h2>
                <h3 className="text-5xl font-bold uppercase text-white italic">{content.title}</h3>
            </div>
            </Reveal>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {items.map((item, index) => (
                <Reveal key={item.id} width="100%">
                <div
                    className="group bg-black border border-zinc-800 rounded-xl overflow-hidden flex flex-col hover:border-[color:var(--accent)] transition-colors h-full"
                >
                    <div className="h-64 overflow-hidden relative">
                        <img src={item.img} alt={item.name} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
                        <div className="absolute top-2 right-2 bg-black/80 px-3 py-1 text-xs font-bold uppercase rounded text-white">{item.category}</div>
                    </div>
                    <div className="p-6 flex flex-col flex-grow">
                        <h4 className="text-xl font-bold uppercase italic text-white mb-2">{item.name}</h4>
                        <div className="mt-auto flex items-center justify-between">
                            <span className="text-2xl font-bold text-[color:var(--accent)]">${item.price}</span>
                            <button 
                                onClick={() => setSelectedItem(item)}
                                className="p-3 bg-white text-black rounded-full hover:bg-[color:var(--accent)] transition-colors"
                            >
                                <ShoppingBag size={20} />
                            </button>
                        </div>
                    </div>
                </div>
                </Reveal>
            ))}
        </div>
      </div>

      {/* Quick Order Modal */}
      <AnimatePresence>
        {selectedItem && (
            <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
                <motion.div 
                    initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
                    className="absolute inset-0 bg-black/90 backdrop-blur-sm"
                    onClick={() => setSelectedItem(null)}
                />
                <motion.div 
                    initial={{ scale: 0.9, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} exit={{ scale: 0.9, opacity: 0 }}
                    className="relative bg-zinc-900 border border-zinc-800 p-8 rounded-2xl w-full max-w-md z-10 shadow-2xl"
                >
                    {orderStatus === 'success' ? (
                        <div className="flex flex-col items-center justify-center py-8 text-center">
                            <Check className="text-[color:var(--accent)] w-16 h-16 mb-4" />
                            <h3 className="text-2xl font-bold uppercase italic text-white">Order Placed!</h3>
                            <p className="text-zinc-400 mt-2">We will ship your gear shortly.</p>
                        </div>
                    ) : (
                        <>
                            <div className="flex justify-between items-start mb-6">
                                <div>
                                    <h3 className="text-2xl font-bold uppercase italic text-white">Quick Buy</h3>
                                    <p className="text-[color:var(--accent)] font-bold">{selectedItem.name} - ${selectedItem.price}</p>
                                </div>
                                <button onClick={() => setSelectedItem(null)} className="text-zinc-500 hover:text-white"><X /></button>
                            </div>
                            <form onSubmit={handleBuy} className="space-y-4">
                                <div>
                                    <label className="text-xs font-bold uppercase text-zinc-500">Full Name</label>
                                    <input 
                                        required 
                                        value={orderForm.name} 
                                        onChange={e => setOrderForm({...orderForm, name: e.target.value})}
                                        className="w-full bg-black border border-zinc-700 p-3 rounded text-white focus:border-[color:var(--accent)] outline-none" 
                                    />
                                </div>
                                <div>
                                    <label className="text-xs font-bold uppercase text-zinc-500">Phone Number</label>
                                    <input 
                                        required 
                                        type="tel"
                                        value={orderForm.phone} 
                                        onChange={e => setOrderForm({...orderForm, phone: e.target.value})}
                                        className="w-full bg-black border border-zinc-700 p-3 rounded text-white focus:border-[color:var(--accent)] outline-none" 
                                    />
                                </div>
                                <div>
                                    <label className="text-xs font-bold uppercase text-zinc-500">Quantity</label>
                                    <input 
                                        required 
                                        type="number"
                                        min="1"
                                        value={orderForm.quantity} 
                                        onChange={e => setOrderForm({...orderForm, quantity: parseInt(e.target.value)})}
                                        className="w-full bg-black border border-zinc-700 p-3 rounded text-white focus:border-[color:var(--accent)] outline-none" 
                                    />
                                </div>
                                <div>
                                    <label className="text-xs font-bold uppercase text-zinc-500">Shipping Address</label>
                                    <textarea 
                                        required 
                                        value={orderForm.address} 
                                        onChange={e => setOrderForm({...orderForm, address: e.target.value})}
                                        className="w-full bg-black border border-zinc-700 p-3 rounded text-white focus:border-[color:var(--accent)] outline-none" 
                                        rows={3}
                                    />
                                </div>
                                <button type="submit" className="w-full bg-[color:var(--accent)] text-black font-bold uppercase py-4 rounded hover:bg-white transition-colors">
                                    Confirm Purchase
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

export default Shop;
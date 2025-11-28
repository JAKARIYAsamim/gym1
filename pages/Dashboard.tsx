
import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { 
    LayoutDashboard, Users, Calendar, Mail, Palette, Layers, ShoppingBag, 
    LogOut, Star, DollarSign, Save, Trash2, Edit3, ClipboardList, Plus, ChevronDown, ChevronRight, Image as ImageIcon,
    Dumbbell, Share2, Camera
} from 'lucide-react';
import { db, ClassItem, TrainerItem, MessageItem, ShopItem, OrderItem, MembershipRequest, SiteConfig, PlanItem, ReviewItem, GalleryItem, EquipmentItem } from '../lib/db';


  const Dashboard: React.FC = () => {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('overview');
  const [config, setConfig] = useState<SiteConfig>(db.config.get());
  //membership copy
  // Dashboard.tsx — add near other handlers
const handleApproveMembership = (id: string) => {
  db.membershipRequests.approve(id);
  refreshData();
};

const handleDeleteMembership = (id: string) => {
  if (confirm('Are you sure you want to delete this request?')) {
    db.membershipRequests.delete(id);
    refreshData();
  }
};
///

  // Data State
  const [orders, setOrders] = useState<OrderItem[]>([]);
  const [memberships, setMemberships] = useState<MembershipRequest[]>([]);
  const [shopItems, setShopItems] = useState<ShopItem[]>([]);
  const [messages, setMessages] = useState<MessageItem[]>([]);
  const [reviews, setReviews] = useState<ReviewItem[]>([]);
  const [plans, setPlans] = useState<PlanItem[]>([]);
  const [gallery, setGallery] = useState<GalleryItem[]>([]);
  const [equipment, setEquipment] = useState<EquipmentItem[]>([]);
  
  // Content Editor State
  const [expandedSection, setExpandedSection] = useState<string | null>('hero');

  // Forms
  const [newShopItem, setNewShopItem] = useState({ name: '', price: '', category: '', img: '' });
  const [newReview, setNewReview] = useState({ name: '', role: '', comment: '', rating: 5, img: '' });
  const [newPlan, setNewPlan] = useState({ name: '', price: '', description: '', features: '', highlight: false });
  const [newGalleryItem, setNewGalleryItem] = useState({ url: '', span: 'md:col-span-1 md:row-span-1' });
  const [newEquipment, setNewEquipment] = useState({ name: '', category: '', description: '', img: '' });

  // Initial Load and Event Listener
  useEffect(() => {
    refreshData();
    const handleDbUpdate = () => refreshData();
    window.addEventListener('db-update', handleDbUpdate);
    return () => window.removeEventListener('db-update', handleDbUpdate);
  }, []);

  const refreshData = () => {
    try {
        setOrders(db.orders.getAll() || []);
        setMemberships(db.membershipRequests.getAll() || []);
        setShopItems(db.shop.getAll() || []);
        setMessages(db.messages.getAll() || []);
        setReviews(db.reviews.getAll() || []);
        setPlans(db.plans.getAll() || []);
        setGallery(db.gallery.getAll() || []);
        setEquipment(db.equipment.getAll() || []);
        setConfig(db.config.get());
    } catch (e) {
        console.error("Dashboard data load error", e);
    }
  };

  const handleLogout = () => navigate('/login');

  const handleConfigChange = (section: string, key: string, value: any) => {
    const newConfig = { ...config };
    if (section === 'colors') newConfig.colors[key as keyof SiteConfig['colors']] = value;
    if (section === 'sections') newConfig.sections[key] = value;
    if (section === 'socials') newConfig.socials[key as keyof SiteConfig['socials']] = value;
    if (section === 'content') {
        const [area, field] = key.split('.');
        if ((newConfig.content as any)[area]) {
            (newConfig.content as any)[area][field] = value;
        }
    }
    setConfig(newConfig);
  };

  const saveConfig = () => {
    db.config.update(config);
    refreshData();
    alert('Settings Saved!');
  };
// msg copy

//end
  // --- Handlers for Adding/Deleting Items ---

  const handleAddReview = (e: React.FormEvent) => {
      e.preventDefault();
      db.reviews.add(newReview);
      setNewReview({ name: '', role: '', comment: '', rating: 5, img: '' });
  };
  const handleDeleteReview = (id: string) => { if(confirm('Delete review?')) db.reviews.delete(id); };

  const handleAddShopItem = (e: React.FormEvent) => {
    e.preventDefault();
    db.shop.add({ ...newShopItem, img: newShopItem.img || "https://placehold.co/600x400" });
    setNewShopItem({ name: '', price: '', category: '', img: '' });
  };
  const handleDeleteShopItem = (id: string) => { if(confirm('Delete product?')) db.shop.delete(id); };

  const handleAddPlan = (e: React.FormEvent) => {
      e.preventDefault();
      db.plans.add({
          ...newPlan,
          features: newPlan.features.split(',').map(f => f.trim()).filter(f => f !== '')
      });
      setNewPlan({ name: '', price: '', description: '', features: '', highlight: false });
  };
  const handleDeletePlan = (id: string) => { if(confirm('Delete plan?')) db.plans.delete(id); };

  const handleAddGallery = (e: React.FormEvent) => {
      e.preventDefault();
      db.gallery.add(newGalleryItem);
      setNewGalleryItem({ url: '', span: 'md:col-span-1 md:row-span-1' });
  };
  const handleDeleteGallery = (id: string) => { if(confirm('Delete image?')) db.gallery.delete(id); };

  const handleAddEquipment = (e: React.FormEvent) => {
      e.preventDefault();
      db.equipment.add(newEquipment);
      setNewEquipment({ name: '', category: '', description: '', img: '' });
  };
  const handleDeleteEquipment = (id: string) => { if(confirm('Delete equipment?')) db.equipment.delete(id); };

  const SidebarItem = ({ id, icon: Icon, label }: { id: string, icon: any, label: string }) => (
    <button 
        onClick={() => setActiveTab(id)}
        className={`w-full flex items-center gap-3 px-6 py-4 transition-all duration-300 border-l-4 ${
            activeTab === id 
            ? 'bg-zinc-900 border-[color:var(--accent)] text-white' 
            : 'border-transparent text-zinc-500 hover:text-white hover:bg-zinc-900/50'
        }`}
    >
        <Icon size={20} />
        <span className="font-bold uppercase tracking-wider text-sm">{label}</span>
    </button>
  );

  return (
    <div className="flex min-h-screen bg-black text-white font-sans selection:bg-[color:var(--accent)] selection:text-black">
        <style>{`:root { --accent: ${config.colors.accent}; }`}</style>
        {/* SIDEBAR */}
        <div className="w-64 bg-zinc-950 border-r border-zinc-900 hidden md:flex flex-col fixed inset-y-0 z-20 overflow-y-auto no-scrollbar">
            <div className="p-8 border-b border-zinc-900">
                 <span className="text-2xl font-bold uppercase tracking-tighter italic text-white">
                    Iron<span className="text-[color:var(--accent)]">&</span>Volt
                 </span>
                 <span className="block text-[10px] text-zinc-500 uppercase tracking-widest mt-1">Admin Dashboard</span>
            </div>

            <nav className="flex-1 py-4 space-y-1">
                <SidebarItem id="overview" icon={LayoutDashboard} label="Overview" />
                <div className="px-6 py-2 text-xs font-bold uppercase text-zinc-600 tracking-widest mt-4">Management</div>
                <SidebarItem id="plans" icon={DollarSign} label="Membership Plans" />
                <SidebarItem id="equipment" icon={Dumbbell} label="Equipment" />
                <SidebarItem id="gallery" icon={Camera} label="Gallery" />
                <SidebarItem id="shop" icon={ShoppingBag} label="Shop & Orders" />
                <SidebarItem id="reviews" icon={Star} label="Reviews" />
                <SidebarItem id="messages" icon={Mail} label="Messages" />
                <SidebarItem id="memberships" icon={Users} label="Membership Requests" />
                 
                <div className="px-6 py-2 text-xs font-bold uppercase text-zinc-600 tracking-widest mt-4">Site Control</div>
                <SidebarItem id="content" icon={Edit3} label="Content" />
                <SidebarItem id="sections" icon={Layers} label="Section Visibility" />

                <SidebarItem id="socials" icon={Share2} label="Social Links" />
                <SidebarItem id="appearance" icon={Palette} label="Appearance" />
            </nav>

            <div className="p-4 border-t border-zinc-900">
                <button 
                    onClick={handleLogout}
                    className="flex items-center gap-3 px-6 py-3 text-red-500 hover:bg-red-500/10 w-full rounded-lg transition-colors"
                >
                    <LogOut size={18} />
                    <span className="font-bold uppercase text-xs tracking-widest">Logout</span>
                </button>
            </div>
        </div>

        {/* MAIN CONTENT */}
        <div className="flex-1 md:ml-64 bg-black min-h-screen">
            <header className="h-20 bg-zinc-950/80 backdrop-blur border-b border-zinc-900 flex items-center justify-between px-8 sticky top-0 z-10">
                <h2 className="text-xl font-bold uppercase italic text-white">{activeTab}</h2>
                <div className="flex items-center gap-4">
                     <button onClick={saveConfig} className="bg-[color:var(--accent)] text-black px-4 py-2 rounded font-bold uppercase text-xs flex items-center gap-2 hover:bg-white transition-colors">
                        <Save size={16} /> Save Changes
                     </button>
                </div>
            </header>

            <div className="p-8 pb-24 animate-in fade-in">
                
                {/* --- OVERVIEW --- */}
                {activeTab === 'overview' && (
                    <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                        <div className="bg-zinc-900 p-6 rounded-xl border border-zinc-800">
                            <h3 className="text-zinc-500 text-xs font-bold uppercase">Total Orders</h3>
                            <p className="text-3xl font-bold text-white italic">{orders.length}</p>
                        </div>
                        <div className="bg-zinc-900 p-6 rounded-xl border border-zinc-800">
                            <h3 className="text-zinc-500 text-xs font-bold uppercase">Pending Members</h3>
                            <p className="text-3xl font-bold text-[color:var(--accent)] italic">{memberships.filter(m => m.status === 'pending').length}</p>
                        </div>
                        <div className="bg-zinc-900 p-6 rounded-xl border border-zinc-800">
                            <h3 className="text-zinc-500 text-xs font-bold uppercase">Reviews</h3>
                            <p className="text-3xl font-bold text-white italic">{reviews.length}</p>
                        </div>
                        <div className="bg-zinc-900 p-6 rounded-xl border border-zinc-800">
                            <h3 className="text-zinc-500 text-xs font-bold uppercase">Messages</h3>
                            <p className="text-3xl font-bold text-white italic">{messages.length}</p>
                        </div>
                    </div>
                )}

                {/* --- MEMBERSHIP PLANS --- */}
                {activeTab === 'plans' && (
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                        <div className="bg-zinc-900 p-6 rounded-xl border border-zinc-800">
                            <h3 className="text-lg font-bold uppercase italic mb-4">Add Plan</h3>
                            <form onSubmit={handleAddPlan} className="space-y-4">
                                <div className="grid grid-cols-2 gap-4">
                                    <input placeholder="Plan Name" required className="bg-black border border-zinc-800 p-3 rounded text-white" value={newPlan.name} onChange={e => setNewPlan({...newPlan, name: e.target.value})} />
                                    <input placeholder="Price" required className="bg-black border border-zinc-800 p-3 rounded text-white" value={newPlan.price} onChange={e => setNewPlan({...newPlan, price: e.target.value})} />
                                </div>
                                <textarea placeholder="Description" required className="w-full bg-black border border-zinc-800 p-3 rounded text-white" value={newPlan.description} onChange={e => setNewPlan({...newPlan, description: e.target.value})} />
                                <textarea placeholder="Features (comma separated)" required className="w-full bg-black border border-zinc-800 p-3 rounded text-white" value={newPlan.features} onChange={e => setNewPlan({...newPlan, features: e.target.value})} />
                                <label className="flex items-center gap-2 cursor-pointer">
                                    <input type="checkbox" checked={newPlan.highlight} onChange={e => setNewPlan({...newPlan, highlight: e.target.checked})} className="w-5 h-5 accent-[color:var(--accent)]" />
                                    <span className="text-sm font-bold uppercase text-zinc-400">Highlight as Best Value</span>
                                </label>
                                <button className="w-full bg-[color:var(--accent)] text-black font-bold uppercase py-3 rounded">Create Plan</button>
                            </form>
                        </div>
                        <div className="space-y-4">
                            {plans.map(plan => (
                                <div key={plan.id} className="bg-zinc-900 p-4 rounded-xl border border-zinc-800 flex justify-between items-start">
                                    <div>
                                        <h4 className="font-bold text-white uppercase">{plan.name} <span className="text-[color:var(--accent)] ml-2">${plan.price}</span></h4>
                                        <p className="text-xs text-zinc-500 mt-1">{plan.description}</p>
                                        <div className="flex flex-wrap gap-2 mt-2">
                                            {plan.features.map((f, i) => <span key={i} className="text-[10px] bg-black px-2 py-1 rounded text-zinc-400">{f}</span>)}
                                        </div>
                                    </div>
                                    <button onClick={() => handleDeletePlan(plan.id)} className="text-zinc-600 hover:text-red-500"><Trash2 size={16} /></button>
                                </div>
                            ))}
                        </div>
                    </div>
                )}

                {/* --- GALLERY MANAGEMENT --- */}
                {activeTab === 'gallery' && (
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                        <div className="bg-zinc-900 p-6 rounded-xl border border-zinc-800 h-fit">
                            <h3 className="text-lg font-bold uppercase italic mb-4">Add Image</h3>
                            <form onSubmit={handleAddGallery} className="space-y-4">
                                <input placeholder="Image URL" required className="w-full bg-black border border-zinc-800 p-3 rounded text-white" value={newGalleryItem.url} onChange={e => setNewGalleryItem({...newGalleryItem, url: e.target.value})} />
                                <select className="w-full bg-black border border-zinc-800 p-3 rounded text-white" value={newGalleryItem.span} onChange={e => setNewGalleryItem({...newGalleryItem, span: e.target.value})}>
                                    <option value="md:col-span-1 md:row-span-1">Small Square (1x1)</option>
                                    <option value="md:col-span-2 md:row-span-1">Wide (2x1)</option>
                                    <option value="md:col-span-1 md:row-span-2">Tall (1x2)</option>
                                    <option value="md:col-span-2 md:row-span-2">Large (2x2)</option>
                                </select>
                                <button className="w-full bg-[color:var(--accent)] text-black font-bold uppercase py-3 rounded">Add to Gallery</button>
                            </form>
                        </div>
                        <div className="grid grid-cols-3 gap-4">
                            {gallery.map(item => (
                                <div key={item.id} className="relative group aspect-square">
                                    <img src={item.url} className="w-full h-full object-cover rounded bg-zinc-800" />
                                    <button onClick={() => handleDeleteGallery(item.id)} className="absolute top-1 right-1 bg-red-500 text-white p-1 rounded opacity-0 group-hover:opacity-100 transition-opacity">
                                        <Trash2 size={12} />
                                    </button>
                                </div>
                            ))}
                        </div>
                    </div>
                )}
                {/* --- REVIEWS MANAGEMENT --- */}
                {activeTab === 'reviews' && (
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                         <div className="bg-zinc-900 p-6 rounded-xl border border-zinc-800">
                            <h3 className="text-lg font-bold uppercase italic mb-4">Add Testimonial</h3>
                            <form onSubmit={handleAddReview} className="space-y-4">
                                <input placeholder="Customer Name" required className="w-full bg-black border border-zinc-800 p-3 rounded text-white" value={newReview.name} onChange={e => setNewReview({...newReview, name: e.target.value})} />
                                <input placeholder="Role (e.g. Member, Athlete)" required className="w-full bg-black border border-zinc-800 p-3 rounded text-white" value={newReview.role} onChange={e => setNewReview({...newReview, role: e.target.value})} />
                                <textarea placeholder="Comment" required className="w-full bg-black border border-zinc-800 p-3 rounded text-white" rows={3} value={newReview.comment} onChange={e => setNewReview({...newReview, comment: e.target.value})} />
                                <div className="grid grid-cols-2 gap-4">
                                    <input placeholder="Rating (1-5)" type="number" max="5" min="1" required className="w-full bg-black border border-zinc-800 p-3 rounded text-white" value={newReview.rating} onChange={e => setNewReview({...newReview, rating: parseInt(e.target.value)})} />
                                    <input placeholder="Image URL (Optional)" className="w-full bg-black border border-zinc-800 p-3 rounded text-white" value={newReview.img} onChange={e => setNewReview({...newReview, img: e.target.value})} />
                                </div>
                                <button className="w-full bg-[color:var(--accent)] text-black font-bold uppercase py-3 rounded hover:bg-white transition-colors">Add Review</button>
                            </form>
                        </div>
                        <div className="space-y-4">
                            {reviews.map(review => (
                                <div key={review.id} className="bg-zinc-900 p-4 rounded-xl border border-zinc-800 flex justify-between items-start">
                                    <div className="flex gap-4">
                                        <img src={review.img || `https://ui-avatars.com/api/?name=${review.name}`} className="w-10 h-10 rounded-full bg-zinc-800" />
                                        <div>
                                            <h4 className="font-bold text-white">{review.name} <span className="text-[color:var(--accent)] text-xs ml-2">{'★'.repeat(review.rating)}</span></h4>
                                            <p className="text-xs text-zinc-500 uppercase">{review.role}</p>
                                            <p className="text-sm text-zinc-300 mt-2 line-clamp-2">"{review.comment}"</p>
                                        </div>
                                    </div>
                                    <button onClick={() => handleDeleteReview(review.id)} className="text-zinc-600 hover:text-red-500"><Trash2 size={16} /></button>
                                </div>
                            ))}
                        </div>
                    </div>
                )}

                {/* --- SHOP MANAGEMENT --- */}
                {activeTab === 'shop' && (
                    <div className="space-y-8">
                        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                            <div className="bg-zinc-900 p-6 rounded-xl border border-zinc-800">
                                <h3 className="text-lg font-bold uppercase italic mb-4">Add Product</h3>
                                <form onSubmit={handleAddShopItem} className="space-y-4">
                                    <div className="grid grid-cols-2 gap-4">
                                        <input placeholder="Product Name" className="bg-black border border-zinc-800 p-3 rounded text-white" value={newShopItem.name} onChange={e => setNewShopItem({...newShopItem, name: e.target.value})} />
                                        <input placeholder="Price" className="bg-black border border-zinc-800 p-3 rounded text-white" value={newShopItem.price} onChange={e => setNewShopItem({...newShopItem, price: e.target.value})} />
                                    </div>
                                    <input placeholder="Category" className="w-full bg-black border border-zinc-800 p-3 rounded text-white" value={newShopItem.category} onChange={e => setNewShopItem({...newShopItem, category: e.target.value})} />
                                    <input placeholder="Image URL" className="w-full bg-black border border-zinc-800 p-3 rounded text-white" value={newShopItem.img} onChange={e => setNewShopItem({...newShopItem, img: e.target.value})} />
                                    <button className="w-full bg-[color:var(--accent)] text-black font-bold uppercase py-3 rounded">Add Item</button>
                                </form>
                            </div>
                            <div className="bg-zinc-900 p-6 rounded-xl border border-zinc-800 max-h-[400px] overflow-y-auto">
                                <h3 className="text-lg font-bold uppercase italic mb-4">Inventory</h3>
                                {shopItems.map(item => (
                                    <div key={item.id} className="flex justify-between items-center py-3 border-b border-zinc-800 last:border-0">
                                        <div className="flex items-center gap-3">
                                            <img src={item.img} className="w-10 h-10 rounded object-cover bg-zinc-800" />
                                            <div>
                                                <div className="font-bold text-sm">{item.name}</div>
                                                <div className="text-xs text-zinc-500">{item.category}</div>
                                            </div>
                                        </div>
                                        <div className="flex items-center gap-4">
                                            <span className="text-[color:var(--accent)] font-bold">${item.price}</span>
                                            <button onClick={() => handleDeleteShopItem(item.id)} className="text-zinc-600 hover:text-red-500"><Trash2 size={16} /></button>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                        
                        <div className="bg-zinc-900 p-6 rounded-xl border border-zinc-800">
                             <h3 className="text-lg font-bold uppercase italic mb-4">Recent Orders</h3>
                             <table className="w-full text-left">
                                <thead className="text-xs uppercase text-zinc-500 border-b border-zinc-800">
                                    <tr><th className="pb-3">Customer</th><th className="pb-3">Contact</th><th className="pb-3">Item (Qty)</th><th className="pb-3">Address</th><th className="pb-3">Status</th></tr>
                                </thead>
                                <tbody className="text-sm">
                                    {orders.map(order => (
                                        <tr key={order.id} className="border-b border-zinc-800">
                                            <td className="py-3">{order.customerName}</td>
                                            <td className="py-3 text-zinc-400">{order.phone}</td>
                                            <td className="py-3 text-[color:var(--accent)]">{order.itemName} ({order.quantity})</td>
                                            <td className="py-3 text-zinc-400">{order.address}</td>
                                            <td className="py-3"><span className={`px-2 py-1 rounded text-xs font-bold uppercase ${order.status === 'completed' ? 'bg-green-900 text-green-400' : 'bg-yellow-900 text-yellow-400'}`}>{order.status}</span></td>
                                        </tr>
                                    ))}
                                </tbody>
                             </table>
                        </div>
                    </div>
                )}

                {/* --- EQUIPMENT MANAGEMENT --- */}
                {activeTab === 'equipment' && (
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                        <div className="bg-zinc-900 p-6 rounded-xl border border-zinc-800 h-fit">
                            <h3 className="text-lg font-bold uppercase italic mb-4">Add Equipment</h3>
                            <form onSubmit={handleAddEquipment} className="space-y-4">
                                <input placeholder="Equipment Name" required className="w-full bg-black border border-zinc-800 p-3 rounded text-white" value={newEquipment.name} onChange={e => setNewEquipment({...newEquipment, name: e.target.value})} />
                                <input placeholder="Category (Cardio, Strength, etc)" required className="w-full bg-black border border-zinc-800 p-3 rounded text-white" value={newEquipment.category} onChange={e => setNewEquipment({...newEquipment, category: e.target.value})} />
                                <input placeholder="Image URL" required className="w-full bg-black border border-zinc-800 p-3 rounded text-white" value={newEquipment.img} onChange={e => setNewEquipment({...newEquipment, img: e.target.value})} />
                                <textarea placeholder="Description" required className="w-full bg-black border border-zinc-800 p-3 rounded text-white" value={newEquipment.description} onChange={e => setNewEquipment({...newEquipment, description: e.target.value})} />
                                <button className="w-full bg-[color:var(--accent)] text-black font-bold uppercase py-3 rounded">Add Item</button>
                            </form>
                        </div>
                        <div className="space-y-4 max-h-[600px] overflow-y-auto">
                            {equipment.map(item => (
                                <div key={item.id} className="bg-zinc-900 p-4 rounded-xl border border-zinc-800 flex gap-4 items-center">
                                    <img src={item.img} className="w-16 h-16 object-cover rounded bg-black" />
                                    <div className="flex-1">
                                        <div className="flex justify-between">
                                            <h4 className="font-bold text-white">{item.name}</h4>
                                            <button onClick={() => handleDeleteEquipment(item.id)} className="text-zinc-600 hover:text-red-500"><Trash2 size={16} /></button>
                                        </div>
                                        <span className="text-[10px] bg-black px-2 py-0.5 rounded text-zinc-400 uppercase">{item.category}</span>
                                        <p className="text-xs text-zinc-500 mt-1 line-clamp-1">{item.description}</p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                )}

                 {/* --- SOCIAL LINKS --- */}
                 {activeTab === 'socials' && (
                    <div className="bg-zinc-900 p-6 rounded-xl border border-zinc-800 max-w-2xl">
                        <h3 className="text-lg font-bold uppercase italic mb-6">Social Media Links</h3>
                        <div className="space-y-4">
                            {Object.keys(config.socials).map((platform) => (
                                <div key={platform}>
                                    <label className="text-xs font-bold uppercase text-zinc-500 mb-1 block">{platform}</label>
                                    <input 
                                        className="w-full bg-black border border-zinc-800 p-3 rounded text-white focus:border-[color:var(--accent)] outline-none"
                                        placeholder={`https://${platform}.com/...`}
                                        value={(config.socials as any)[platform]}
                                        onChange={e => handleConfigChange('socials', platform, e.target.value)}
                                    />
                                </div>
                            ))}
                        </div>
                    </div>
                )}

                {/* --- CONTENT & MEDIA EDITOR --- */}
                 {activeTab === 'content' && (
                    <div className="space-y-4 max-w-4xl mx-auto">
                        <div className="flex justify-between items-center mb-6">
                            <h3 className="text-xl font-bold uppercase italic">Section Content & Media</h3>
                        </div>

                        {/* Helper function to render a collapsible section */}
                        {[
                            { id: 'hero', label: 'Hero Section', fields: ['title1', 'title2', 'subtitle'], media: ['bgImage'] },
                            { id: 'about', label: 'About (Senses)', fields: ['title', 'subtitle', 'description'], media: ['cardImage'] },
                            { id: 'video', label: 'Video Showcase', fields: ['title', 'subtitle'], media: ['videoUrl', 'posterUrl'] },
                            { id: 'contact', label: 'Contact Info', fields: ['title', 'description', 'address', 'phone', 'email'], media: [] },
                            { id: 'gallery', label: 'Gallery Headers', fields: ['title', 'subtitle', 'description'], media: [] },
                            { id: 'equipment', label: 'Equipment Headers', fields: ['title', 'subtitle', 'description'], media: [] },
                            { id: 'shop', label: 'Shop Headers', fields: ['title', 'subtitle'], media: [] },
                            { id: 'reviews', label: 'Reviews Header', fields: ['title', 'subtitle'], media: [] }
                        ].map((section) => (
                            <div key={section.id} className="bg-zinc-900 border border-zinc-800 rounded-xl overflow-hidden">
                                <button 
                                    onClick={() => setExpandedSection(expandedSection === section.id ? null : section.id)}
                                    className="w-full flex items-center justify-between p-6 hover:bg-zinc-800 transition-colors"
                                >
                                    <span className="font-bold uppercase tracking-wider">{section.label}</span>
                                    {expandedSection === section.id ? <ChevronDown /> : <ChevronRight />}
                                </button>
                                
                                {expandedSection === section.id && (
                                    <div className="p-6 border-t border-zinc-800 bg-black/50 space-y-6">
                                        {/* Text Fields */}
                                        <div className="space-y-4">
                                            <h4 className="text-xs font-bold uppercase text-[color:var(--accent)] mb-2">Text Content</h4>
                                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                                {section.fields.map(field => (
                                                    <div key={field} className={field === 'description' || field === 'address' ? 'md:col-span-2' : ''}>
                                                        <label className="text-[10px] font-bold uppercase text-zinc-500 mb-1 block">{field}</label>
                                                        {field === 'description' || field === 'address' ? (
                                                            <textarea 
                                                                className="w-full bg-zinc-950 border border-zinc-800 p-3 rounded text-white focus:border-[color:var(--accent)] outline-none text-sm"
                                                                rows={3}
                                                                value={(config.content as any)[section.id]?.[field] || ''}
                                                                onChange={e => handleConfigChange('content', `${section.id}.${field}`, e.target.value)}
                                                            />
                                                        ) : (
                                                            <input 
                                                                className="w-full bg-zinc-950 border border-zinc-800 p-3 rounded text-white focus:border-[color:var(--accent)] outline-none text-sm font-bold"
                                                                value={(config.content as any)[section.id]?.[field] || ''}
                                                                onChange={e => handleConfigChange('content', `${section.id}.${field}`, e.target.value)}
                                                            />
                                                        )}
                                                    </div>
                                                ))}
                                            </div>
                                        </div>

                                        {/* Media Fields */}
                                        {section.media.length > 0 && (
                                            <div className="space-y-4 pt-4 border-t border-zinc-800">
                                                <h4 className="text-xs font-bold uppercase text-[color:var(--accent)] mb-2 flex items-center gap-2"><ImageIcon size={14} /> Media URLs</h4>
                                                <div className="space-y-4">
                                                    {section.media.map(field => (
                                                        <div key={field}>
                                                            <label className="text-[10px] font-bold uppercase text-zinc-500 mb-1 block">{field}</label>
                                                            <input 
                                                                className="w-full bg-zinc-950 border border-zinc-800 p-3 rounded text-zinc-300 font-mono text-xs focus:border-[color:var(--accent)] outline-none"
                                                                placeholder="https://..."
                                                                value={(config.content as any)[section.id]?.[field] || ''}
                                                                onChange={e => handleConfigChange('content', `${section.id}.${field}`, e.target.value)}
                                                            />
                                                        </div>
                                                    ))}
                                                </div>
                                            </div>
                                        )}
                                    </div>
                                )}
                            </div>
                        ))}
                    </div>
                 )}

                 {/* --- SECTIONS TOGGLE --- */}
                {activeTab === 'sections' && (
                    <div className="bg-zinc-900 p-6 rounded-xl border border-zinc-800">
                        <h3 className="text-lg font-bold uppercase italic mb-6">Section Visibility</h3>
                        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                            {Object.entries(config.sections).map(([key, isVisible]) => (
                                <div key={key} className="flex items-center justify-between bg-black p-4 rounded border border-zinc-800">
                                    <span className="capitalize font-bold">{key}</span>
                                    <button 
                                        onClick={() => handleConfigChange('sections', key, !isVisible)}
                                        className={`w-12 h-6 rounded-full relative transition-colors ${isVisible ? 'bg-[color:var(--accent)]' : 'bg-zinc-700'}`}
                                    >
                                        <div className={`absolute top-1 w-4 h-4 rounded-full bg-white transition-all ${isVisible ? 'left-7' : 'left-1'}`}></div>
                                    </button>
                                </div>
                            ))}
                        </div>
                    </div>
                )}
                                 {/* --- MESSAGES --- */}
                {activeTab === 'messages' && (
                    <div className="bg-zinc-900 border border-zinc-800 rounded-xl overflow-hidden">
                        <div className="p-4 border-b border-zinc-800">
                            <h3 className="text-lg font-bold uppercase italic">Inbox</h3>
                        </div>
                        <div className="divide-y divide-zinc-800">
                            {messages.length === 0 ? (
                                <div className="p-8 text-center text-zinc-500 uppercase tracking-widest">No messages received</div>
                            ) : (
                                messages.map(msg => (
                                    <div key={msg.id} className="p-6 hover:bg-zinc-900/50 transition-colors">
                                        <div className="flex justify-between items-start mb-2">
                                            <div>
                                                <h4 className="font-bold text-[color:var(--accent)]">{msg.firstName} {msg.lastName}</h4>
                                                <span className="text-xs text-zinc-500">{msg.email}</span>
                                            </div>
                                            <span className="text-xs text-zinc-600">{new Date(msg.date).toLocaleDateString()}</span>
                                        </div>
                                        <p className="text-zinc-300 text-sm mt-2">{msg.message}</p>
                                    </div>
                                ))
                            )}
                        </div>
                    </div>
                )}

                 {/* --- MEMBERSHIPS REQUESTS --- */}
                 {activeTab === 'memberships' && (
                    <div className="bg-zinc-900 border border-zinc-800 rounded-xl overflow-hidden">
                        <table className="w-full text-left">
                            <thead className="bg-black text-zinc-500 text-xs uppercase font-bold tracking-wider">
                                <tr>
                                    <th className="p-4">Date</th>
                                    <th className="p-4">Name</th>
                                    <th className="p-4">Plan</th>
                                    <th className="p-4">Phone</th>
                                    <th className="p-4 text-right">Status</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-zinc-800">
                                {memberships.map(m => (
                                    <tr key={m.id} className="hover:bg-zinc-800/50 transition-colors">
                                        <td className="p-4 text-zinc-500 text-sm">{new Date(m.date).toLocaleDateString()}</td>
                                        <td className="p-4 font-bold">{m.name}</td>
                                        <td className="p-4 text-[color:var(--accent)]">{m.planName}</td>
                                        <td className="p-4 text-zinc-400">{m.phone}</td>
<td className="p-4 text-right flex justify-end gap-2">
  {m.status === 'pending' ? (
    <button 
      onClick={() => handleApproveMembership(m.id)}
      className="px-3 py-1 text-xs font-bold uppercase bg-green-600 hover:bg-green-700 rounded"
    >
      Approve
    </button>
  ) : (
    <span className="px-3 py-1 text-xs rounded bg-green-900 text-green-400 uppercase font-bold">Approved</span>
  )}

  <button 
    onClick={() => handleDeleteMembership(m.id)}
    className="px-3 py-1 text-xs font-bold uppercase bg-red-600 hover:bg-red-700 rounded"
  >
    Delete
  </button>
</td>


                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                 )}

                {/* --- APPEARANCE --- */}
                {activeTab === 'appearance' && (
                    <div className="bg-zinc-900 p-6 rounded-xl border border-zinc-800">
                        <h3 className="text-lg font-bold uppercase italic mb-6">Global Theme Colors</h3>
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                            <div>
                                <label className="block text-xs font-bold uppercase text-zinc-500 mb-2">Accent Color</label>
                                <div className="flex gap-2">
                                    <input type="color" value={config.colors.accent} onChange={e => handleConfigChange('colors', 'accent', e.target.value)} className="h-10 w-10 rounded cursor-pointer border-none" />
                                    <input type="text" value={config.colors.accent} onChange={e => handleConfigChange('colors', 'accent', e.target.value)} className="bg-black border border-zinc-800 rounded px-3 text-white flex-1" />
                                </div>
                            </div>
                            <div>
                                <label className="block text-xs font-bold uppercase text-zinc-500 mb-2">Background Color</label>
                                <div className="flex gap-2">
                                    <input type="color" value={config.colors.background} onChange={e => handleConfigChange('colors', 'background', e.target.value)} className="h-10 w-10 rounded cursor-pointer border-none" />
                                    <input type="text" value={config.colors.background} onChange={e => handleConfigChange('colors', 'background', e.target.value)} className="bg-black border border-zinc-800 rounded px-3 text-white flex-1" />
                                </div>
                            </div>
                        </div>
                    </div>
                )}
            </div>
        </div>
    </div>
  );
};

export default Dashboard;

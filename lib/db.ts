
// Mock Database Service

// --- TYPES ---
export interface ClassItem { id: string; name: string; img: string; type: string; }
export interface TrainerItem { id: string; name: string; role: string; img: string; }
export interface MessageItem { id: string; firstName: string; lastName: string; email: string; message: string; date: string; read: boolean; }
export interface ReviewItem { id: string; name: string; rating: number; comment: string; img: string; role: string; }

// New Types
export interface ShopItem { id: string; name: string; price: string; img: string; category: string; }
export interface PlanItem { id: string; name: string; price: string; description: string; features: string[]; highlight: boolean; }
export interface OrderItem { id: string; itemName: string; customerName: string; address: string; phone: string; quantity: number; date: string; status: 'pending' | 'completed'; }
export interface MembershipRequest { id: string; planName: string; name: string; phone: string; gender: string; address: string; date: string; status: 'pending' | 'approved'; }

// Newly Requested Types
export interface GalleryItem { id: string; url: string; span: string; } // span is css class like 'col-span-2'
export interface EquipmentItem { id: string; category: string; name: string; description: string; img: string; }

export interface SiteConfig {
  colors: { accent: string; background: string; text: string; };
  sections: { [key: string]: boolean };
  socials: { instagram: string; facebook: string; twitter: string; youtube: string; tiktok: string; };
  content: {
    hero: { title1: string; title2: string; subtitle: string; bgImage: string; };
    about: { title: string; subtitle: string; description: string; cardImage: string; };
    facilities: { title: string; subtitle: string; };
    equipment: { title: string; subtitle: string; description: string; };
    video: { title: string; subtitle: string; videoUrl: string; posterUrl: string; };
    gallery: { title: string; subtitle: string; description: string; };
    classes: { title: string; };
    trainers: { title: string; subtitle: string; description: string; };
    membership: { title: string; subtitle: string; };
    shop: { title: string; subtitle: string; };
    contact: { title: string; description: string; address: string; phone: string; email: string; };
    reviews: { title: string; subtitle: string; };
  };
}

//login
export const adminCredentials = {
  username: "admin",
  password: "admin123",   // change this anytime
};




// --- INITIAL DATA ---
const initialClasses: ClassItem[] = [
  { id: '1', name: "LM DANCE", img: "https://images.unsplash.com/photo-1535525153412-5a42439a210d?q=80&w=800&auto=format&fit=crop", type: "Group Class" },
  { id: '2', name: "MOBILITY", img: "https://images.unsplash.com/photo-1599058945522-28d584b6f0ff?q=80&w=800&auto=format&fit=crop", type: "Recovery" },
  { id: '3', name: "LOCALIZED", img: "https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?q=80&w=800&auto=format&fit=crop", type: "Strength" },
];

const initialTrainers: TrainerItem[] = [
  { id: '1', name: "Alex Sterling", role: "Head Coach", img: "https://picsum.photos/400/500?random=10" },
  { id: '2', name: "Sarah Connor", role: "Strength & Conditioning", img: "https://picsum.photos/400/500?random=11" },
  { id: '3', name: "Marcus Yates", role: "Mobility & Yoga", img: "https://picsum.photos/400/500?random=12" },
  { id: '4', name: "Elena Rodriguez", role: "HIIT Specialist", img: "https://picsum.photos/400/500?random=13" },
];

const initialReviews: ReviewItem[] = [
    { id: '1', name: "Jessica M.", role: "Member since 2023", rating: 5, comment: "The best gym I've ever been to. The atmosphere is unmatched.", img: "https://randomuser.me/api/portraits/women/44.jpg" },
    { id: '2', name: "David K.", role: "Athlete", rating: 5, comment: "Serious equipment for serious training. Love the Arsenal section.", img: "https://randomuser.me/api/portraits/men/32.jpg" },
    { id: '3', name: "Sarah L.", role: "Yoga Enthusiast", rating: 5, comment: "The classes are incredibly motivating. Highly recommend!", img: "https://randomuser.me/api/portraits/women/68.jpg" }
];

const initialShop: ShopItem[] = [
  { id: '1', name: "Pro Lifting Belt", price: "45.00", category: "Accessories", img: "https://images.unsplash.com/photo-1517836357463-d25dfeac3438?q=80&w=600&auto=format&fit=crop" },
  { id: '2', name: "Whey Protein Isolate", price: "60.00", category: "Nutrition", img: "https://images.unsplash.com/photo-1593095948071-474c5cc2989d?q=80&w=600&auto=format&fit=crop" },
  { id: '3', name: "Resistance Bands Set", price: "25.00", category: "Equipment", img: "https://images.unsplash.com/photo-1598289431512-b97b0917affc?q=80&w=600&auto=format&fit=crop" },
  { id: '4', name: "Gym Duffel Bag", price: "35.00", category: "Accessories", img: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?q=80&w=600&auto=format&fit=crop" },
];

const initialPlans: PlanItem[] = [
    { id: '1', name: "Day Pass", price: "15", description: "Perfect for the occasional visitor.", features: ["Full Gym Access", "Locker Room Access", "Free WiFi", "Valid for 24 Hours"], highlight: false },
    { id: '2', name: "Monthly", price: "55", description: "Unlimited access. Cancel anytime.", features: ["Unlimited Gym Access", "All Group Classes", "App Access", "No Commitment"], highlight: true },
    { id: '3', name: "Annual", price: "450", description: "Commit to yourself. Save big.", features: ["Everything in Monthly", "2 Personal Training Sessions", "Nutrition Guide", "Priority Support"], highlight: false }
];

const initialGallery: GalleryItem[] = [
  { id: '1', url: "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?q=80&w=800&auto=format&fit=crop", span: "md:col-span-2 md:row-span-2" },
  { id: '2', url: "https://images.unsplash.com/photo-1517836357463-d25dfeac3438?q=80&w=800&auto=format&fit=crop", span: "md:col-span-1 md:row-span-1" },
  { id: '3', url: "https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?q=80&w=800&auto=format&fit=crop", span: "md:col-span-1 md:row-span-2" },
  { id: '4', url: "https://images.unsplash.com/photo-1581009146145-b5ef050c2e1e?q=80&w=800&auto=format&fit=crop", span: "md:col-span-1 md:row-span-1" },
  { id: '5', url: "https://images.unsplash.com/photo-1593079831268-3381b0db4a77?q=80&w=800&auto=format&fit=crop", span: "md:col-span-2 md:row-span-1" },
  { id: '6', url: "https://images.unsplash.com/photo-1574680096145-d05b474e2155?q=80&w=800&auto=format&fit=crop", span: "md:col-span-1 md:row-span-1" },
];

const initialEquipment: EquipmentItem[] = [
  { id: '1', category: "Cardio", name: "Technogym Excite Live", description: "Immersive running experience with live bio-feedback.", img: "https://images.unsplash.com/photo-1576678927484-cc907957088c?q=80&w=800&auto=format&fit=crop" },
  { id: '2', category: "Strength", name: "Hammer Strength ISO", description: "Plate-loaded machines designed for natural movement arcs.", img: "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?q=80&w=800&auto=format&fit=crop" },
  { id: '3', category: "Free Weights", name: "Eleiko Competition Set", description: "Olympic-grade bars and calibrated plates for precision.", img: "https://images.unsplash.com/photo-1590487988256-9ed24133863e?q=80&w=800&auto=format&fit=crop" },
  { id: '4', category: "Functional", name: "Rogue Monster Rigs", description: "Infinite configurability for cross-training and calisthenics.", img: "https://images.unsplash.com/photo-1517963879466-cd11fa693160?q=80&w=800&auto=format&fit=crop" },
  { id: '5', category: "Conditioning", name: "Assault AirBike Elite", description: "High-intensity interval training specialized equipment.", img: "https://images.unsplash.com/photo-1517964603305-11c0f6f66012?q=80&w=800&auto=format&fit=crop" },
  { id: '6', category: "Performance", name: "Concept2 Rowers", description: "The gold standard for indoor rowing and endurance.", img: "https://images.unsplash.com/photo-1577221084712-45b0445d2b00?q=80&w=800&auto=format&fit=crop" },
  { id: '7', category: "Strength", name: "Watson Dumbbells", description: "Heavy duty customized dumbbells up to 100kg.", img: "https://images.unsplash.com/photo-1583454110551-21f2fa2afe61?q=80&w=800&auto=format&fit=crop" },
  { id: '8', category: "Accessory", name: "Cable Stations", description: "Multi-functional cable crossovers for isolation work.", img: "https://images.unsplash.com/photo-1593079831268-3381b0db4a77?q=80&w=800&auto=format&fit=crop" }
];

const initialConfig: SiteConfig = {
  colors: { accent: '#FACC15', background: '#09090b', text: '#ffffff' },
  sections: {
    hero: true, about: true, facilities: true, equipment: true, shop: true, video: true,
    gallery: true, classes: true, trainers: true, membership: true, reviews: true,
    socials: true, contact: true
  },
  socials: {
      instagram: "#", facebook: "#", twitter: "#", youtube: "#", tiktok: "#"
  },
  content: {
    hero: { 
        title1: "IRON", 
        title2: "&VOLT", 
        subtitle: "Reinventing the way you move. Since 2024.",
        bgImage: "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?q=80&w=2070&auto=format&fit=crop"
    },
    about: { 
        title: "Senses", 
        subtitle: "Activate Your", 
        description: "Iron & Volt has clubs located in Coimbra, Leiria, Lisbon, and Porto. Get to know each one and unleash your potential.",
        cardImage: "https://images.unsplash.com/photo-1574680096145-d05b474e2155?q=80&w=800&auto=format&fit=crop"
    },
    facilities: { title: "Your Club", subtitle: "Choose" },
    equipment: { title: "Arsenal", subtitle: "The", description: "We don't compromise on quality. Train with the same equipment used by Olympians and professional athletes." },
    video: { 
        title: "Watch The Hype", 
        subtitle: "Experience The Energy",
        videoUrl: "https://assets.mixkit.co/videos/preview/mixkit-athlete-working-out-with-heavy-ropes-in-gym-43750-large.mp4",
        posterUrl: "https://images.unsplash.com/photo-1599058945522-28d584b6f0ff?q=80&w=2069&auto=format&fit=crop"
    },
    gallery: { title: "The Vibe", subtitle: "Inside the Club", description: "Where raw industrial design meets state-of-the-art performance." },
    classes: { title: "Classes" },
    trainers: { title: "Experts", subtitle: "Built by", description: "Our team of certified professionals is here to guide you." },
    membership: { title: "Strong", subtitle: "Fitness Go" },
    shop: { title: "Store", subtitle: "Gym" },
    contact: { title: "Touch", description: "Have questions? Want to schedule a tour? Drop us a line or visit us at the club.", address: "123 Iron Avenue, Muscle District, Metro City", phone: "(555) 123-4567", email: "info@ironvolt.com" },
    reviews: { title: "Stories", subtitle: "Member" }
  }
};

// --- DB LOGIC ---

const DB_KEYS = {
  CLASSES: 'iv_classes',
  TRAINERS: 'iv_trainers',
  REVIEWS: 'iv_reviews',
  MESSAGES: 'iv_messages',
  SHOP: 'iv_shop',
  PLANS: 'iv_plans',
  ORDERS: 'iv_orders',
  MEMBERSHIPS: 'iv_memberships',
  CONFIG: 'iv_config',
  GALLERY: 'iv_gallery',
  EQUIPMENT: 'iv_equipment'
};

// Helper: Deep Merge to prevent crashes when new fields are added to schema
function deepMerge(target: any, source: any): any {
  if (Array.isArray(source)) {
      return Array.isArray(target) ? target : source;
  }
  
  if (typeof target !== 'object' || target === null) {
    return source;
  }
  
  const output = { ...target };
  
  if (typeof source === 'object' && source !== null) {
    Object.keys(source).forEach(key => {
      if (typeof source[key] === 'object' && source[key] !== null && key in target) {
        output[key] = deepMerge(target[key], source[key]);
      } else if (!(key in target)) {
        output[key] = source[key];
      }
    });
  }
  return output;
}

const getStorage = <T>(key: string, initial: T): T => {
  try {
    const item = localStorage.getItem(key);
    if (!item) return initial;
    
    const parsed = JSON.parse(item);
    return deepMerge(parsed, initial) as T;
  } catch (e) {
    console.error(`Error loading ${key}`, e);
    return initial;
  }
};

const setStorage = (key: string, value: any) => {
  localStorage.setItem(key, JSON.stringify(value));
  window.dispatchEvent(new Event('db-update'));
};

export const db = {
  classes: {
    getAll: () => getStorage<ClassItem[]>(DB_KEYS.CLASSES, initialClasses),
    add: (item: Omit<ClassItem, 'id'>) => setStorage(DB_KEYS.CLASSES, [...db.classes.getAll(), { ...item, id: Math.random().toString(36).substr(2, 9) }]),
    delete: (id: string) => setStorage(DB_KEYS.CLASSES, db.classes.getAll().filter(i => i.id !== id)),
    reset: () => setStorage(DB_KEYS.CLASSES, initialClasses)
  },
  trainers: {
    getAll: () => getStorage<TrainerItem[]>(DB_KEYS.TRAINERS, initialTrainers),
    add: (item: Omit<TrainerItem, 'id'>) => setStorage(DB_KEYS.TRAINERS, [...db.trainers.getAll(), { ...item, id: Math.random().toString(36).substr(2, 9) }]),
    delete: (id: string) => setStorage(DB_KEYS.TRAINERS, db.trainers.getAll().filter(i => i.id !== id))
  },
  reviews: {
    getAll: () => getStorage<ReviewItem[]>(DB_KEYS.REVIEWS, initialReviews),
    add: (item: Omit<ReviewItem, 'id'>) => setStorage(DB_KEYS.REVIEWS, [...db.reviews.getAll(), { ...item, id: Math.random().toString(36).substr(2, 9) }]),
    delete: (id: string) => setStorage(DB_KEYS.REVIEWS, db.reviews.getAll().filter(i => i.id !== id))
  },
  shop: {
    getAll: () => getStorage<ShopItem[]>(DB_KEYS.SHOP, initialShop),
    add: (item: Omit<ShopItem, 'id'>) => setStorage(DB_KEYS.SHOP, [...db.shop.getAll(), { ...item, id: Math.random().toString(36).substr(2, 9) }]),
    delete: (id: string) => setStorage(DB_KEYS.SHOP, db.shop.getAll().filter(i => i.id !== id))
  },
  plans: {
    getAll: () => getStorage<PlanItem[]>(DB_KEYS.PLANS, initialPlans),
    add: (item: Omit<PlanItem, 'id'>) => setStorage(DB_KEYS.PLANS, [...db.plans.getAll(), { ...item, id: Math.random().toString(36).substr(2, 9) }]),
    delete: (id: string) => setStorage(DB_KEYS.PLANS, db.plans.getAll().filter(i => i.id !== id)),
    update: (plans: PlanItem[]) => setStorage(DB_KEYS.PLANS, plans)
  },
  gallery: {
    getAll: () => getStorage<GalleryItem[]>(DB_KEYS.GALLERY, initialGallery),
    add: (item: Omit<GalleryItem, 'id'>) => setStorage(DB_KEYS.GALLERY, [...db.gallery.getAll(), { ...item, id: Math.random().toString(36).substr(2, 9) }]),
    delete: (id: string) => setStorage(DB_KEYS.GALLERY, db.gallery.getAll().filter(i => i.id !== id))
  },
  equipment: {
    getAll: () => getStorage<EquipmentItem[]>(DB_KEYS.EQUIPMENT, initialEquipment),
    add: (item: Omit<EquipmentItem, 'id'>) => setStorage(DB_KEYS.EQUIPMENT, [...db.equipment.getAll(), { ...item, id: Math.random().toString(36).substr(2, 9) }]),
    delete: (id: string) => setStorage(DB_KEYS.EQUIPMENT, db.equipment.getAll().filter(i => i.id !== id))
  },
  messages: {
    getAll: () => getStorage<MessageItem[]>(DB_KEYS.MESSAGES, []),
    add: (item: Omit<MessageItem, 'id' | 'date' | 'read'>) => {
        const current = db.messages.getAll();
        const newList = [{ ...item, id: Math.random().toString(36).substr(2, 9), date: new Date().toISOString(), read: false }, ...current];
        setStorage(DB_KEYS.MESSAGES, newList);
    },
    delete: (id: string) => setStorage(DB_KEYS.MESSAGES, db.messages.getAll().filter(i => i.id !== id))
  },
  orders: {
    getAll: () => getStorage<OrderItem[]>(DB_KEYS.ORDERS, []),
    add: (item: Omit<OrderItem, 'id' | 'date' | 'status'>) => {
        const current = db.orders.getAll();
        const newList = [{ ...item, id: Math.random().toString(36).substr(2, 9), date: new Date().toISOString(), status: 'pending' }, ...current];
        setStorage(DB_KEYS.ORDERS, newList);
    },
    complete: (id: string) => setStorage(DB_KEYS.ORDERS, db.orders.getAll().map(o => o.id === id ? { ...o, status: 'completed' } : o)),
    delete: (id: string) => setStorage(DB_KEYS.ORDERS, db.orders.getAll().filter(i => i.id !== id))
  },
  membershipRequests: {
    getAll: () => getStorage<MembershipRequest[]>(DB_KEYS.MEMBERSHIPS, []),
    add: (item: Omit<MembershipRequest, 'id' | 'date' | 'status'>) => {
        const current = db.membershipRequests.getAll();
        const newList = [{ ...item, id: Math.random().toString(36).substr(2, 9), date: new Date().toISOString(), status: 'pending' }, ...current];
        setStorage(DB_KEYS.MEMBERSHIPS, newList);
    },
    approve: (id: string) => setStorage(DB_KEYS.MEMBERSHIPS, db.membershipRequests.getAll().map(m => m.id === id ? { ...m, status: 'approved' } : m)),
    delete: (id: string) => setStorage(DB_KEYS.MEMBERSHIPS, db.membershipRequests.getAll().filter(i => i.id !== id))
  },
  config: {
    get: () => getStorage<SiteConfig>(DB_KEYS.CONFIG, initialConfig),
    update: (newConfig: SiteConfig) => setStorage(DB_KEYS.CONFIG, newConfig),
    reset: () => {
        localStorage.removeItem(DB_KEYS.CONFIG);
        window.location.reload();
    },
    updateColors: (colors: SiteConfig['colors']) => {
        const config = db.config.get();
        config.colors = colors;
        setStorage(DB_KEYS.CONFIG, config);
    }
  }
};

// --- INITIALIZE IF EMPTY ---
if (!localStorage.getItem(DB_KEYS.CONFIG)) {
    db.config.update(initialConfig);
}

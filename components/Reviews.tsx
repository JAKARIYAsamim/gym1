
import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Star, Quote } from 'lucide-react';
import { db, ReviewItem } from '../lib/db';
import { Reveal } from './Reveal';

const Reviews: React.FC = () => {
  const [reviews, setReviews] = useState<ReviewItem[]>([]);
  const [content, setContent] = useState(db.config.get().content.reviews);

  useEffect(() => {
    setReviews(db.reviews.getAll());
    const handleUpdate = () => {
        setReviews(db.reviews.getAll());
        setContent(db.config.get().content.reviews);
    };
    window.addEventListener('db-update', handleUpdate);
    return () => window.removeEventListener('db-update', handleUpdate);
  }, []);

  return (
    <section id="reviews" className="py-24 bg-zinc-950 relative overflow-hidden">
      {/* Background Accent */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-[color:var(--accent)]/5 rounded-full blur-[100px] pointer-events-none"></div>

      <div className="container mx-auto px-6 relative z-10">
        <Reveal>
        <div className="text-center mb-16">
            <h2 className="text-[color:var(--accent)] font-bold uppercase tracking-widest mb-2">{content?.subtitle || "Success Stories"}</h2>
            <h3 className="text-5xl md:text-6xl font-bold uppercase text-white italic">{content?.title || "Wall of Fame"}</h3>
        </div>
        </Reveal>

        {reviews.length === 0 ? (
           <p className="text-zinc-500 text-center uppercase tracking-widest">No reviews yet.</p>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {reviews.map((review, index) => (
              <motion.div
                key={review.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="bg-black border border-zinc-800 p-8 rounded-2xl relative hover:border-[color:var(--accent)] transition-colors group"
              >
                <Quote className="absolute top-6 right-6 text-zinc-800 group-hover:text-[color:var(--accent)]/20 w-12 h-12 transition-colors" />
                
                <div className="flex items-center gap-1 mb-6 text-[color:var(--accent)]">
                    {[...Array(5)].map((_, i) => (
                        <Star key={i} size={16} fill={i < review.rating ? "currentColor" : "none"} className={i < review.rating ? "" : "text-zinc-700"} />
                    ))}
                </div>

                <p className="text-zinc-300 text-lg mb-8 leading-relaxed relative z-10">"{review.comment}"</p>

                <div className="flex items-center gap-4">
                    <img src={review.img || `https://ui-avatars.com/api/?name=${review.name}&background=random`} alt={review.name} className="w-12 h-12 rounded-full object-cover border border-zinc-700" />
                    <div>
                        <h4 className="font-bold uppercase text-white">{review.name}</h4>
                        <span className="text-xs text-[color:var(--accent)] uppercase tracking-wider">{review.role}</span>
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

export default Reviews;

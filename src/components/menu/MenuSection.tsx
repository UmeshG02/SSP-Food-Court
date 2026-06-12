"use client";

import { useState } from "react";
import { useCartStore, MenuItem } from "@/store/cartStore";
import { menuItems } from "@/data/menu";
import { motion, AnimatePresence } from "framer-motion";
import { Plus, Check, Star } from "lucide-react";
import Image from "next/image";

const categories = ["All", "Starters", "Mughlai Mains", "Tandoori & Kebabs", "South Indian", "Chai & Drinks", "Desserts & Sweets"];

export default function MenuSection() {
  const [activeCategory, setActiveCategory] = useState("All");
  const addItem = useCartStore((state) => state.addItem);
  const setCartOpen = useCartStore((state) => state.setIsOpen);

  // Keep track of which items were just clicked to trigger a "+1" micro-animation
  const [animatingId, setAnimatingId] = useState<number | null>(null);

  const filteredItems = activeCategory === "All"
    ? menuItems
    : menuItems.filter((item) => item.category === activeCategory);

  const handleAddToCart = (e: React.MouseEvent, item: MenuItem) => {
    e.stopPropagation();
    addItem(item);
    setAnimatingId(item.id);
    
    // Auto-reset micro animation
    setTimeout(() => {
      setAnimatingId(null);
    }, 900);
  };

  return (
    <section id="menu" className="py-24 bg-[#0A0A0A] relative z-10">
      {/* Accent lighting blobs */}
      <div className="absolute top-1/3 right-0 w-[500px] h-[500px] bg-primary/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-1/3 left-0 w-[500px] h-[500px] bg-accent/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <div className="text-center space-y-4 mb-16">
          <span className="text-primary font-bold text-xs uppercase tracking-widest border-b border-primary/20 pb-1.5 inline-block">
            Digital Culinary Menu
          </span>
          <h2 className="heading-font text-3xl md:text-5xl font-bold text-white tracking-tight leading-tight">
            Explore Our Gourmet Offerings
          </h2>
          <p className="text-white/60 text-sm max-w-lg mx-auto">
            Browse our curated selections, from crisp hand-crafted appetizers to rich Mughlai main courses, clay-oven tandoori kebabs, South Indian dosas, and traditional sweets.
          </p>
        </div>

        {/* Categories Tab Navigation */}
        <div className="flex flex-wrap justify-center gap-2 mb-12 border-b border-white/5 pb-6">
          {categories.map((cat) => {
            const isActive = activeCategory === cat;
            return (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`relative px-5 py-2.5 rounded-full text-xs font-semibold uppercase tracking-wider transition-all duration-300 focus:outline-none ${
                  isActive
                    ? "text-black bg-primary font-bold shadow-md glow-primary/25"
                    : "text-white/60 hover:text-white hover:bg-white/5 border border-white/5"
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>

        {/* Menu Items Grid */}
        <motion.div
          layout
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          <AnimatePresence mode="popLayout">
            {filteredItems.map((item) => (
              <motion.div
                key={item.id}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.3 }}
                className="glass-card flex flex-col rounded-3xl overflow-hidden group border border-white/5"
              >
                {/* Product Image Container */}
                <div className="relative h-64 w-full overflow-hidden bg-neutral-900">
                  <Image
                    src={item.image}
                    alt={item.name}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                    sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  />
                  {/* Category Tag */}
                  <span className="absolute top-4 left-4 bg-[#0F0F0F]/80 backdrop-blur-md text-accent border border-white/10 text-[10px] font-bold uppercase tracking-widest px-3 py-1 rounded-full">
                    {item.category}
                  </span>
                  
                  {/* Premium rating graphic */}
                  <span className="absolute top-4 right-4 bg-primary/95 text-white text-[10px] font-bold px-2.5 py-1 rounded-full flex items-center space-x-1 shadow-md">
                    <Star size={10} className="fill-current" />
                    <span>4.9</span>
                  </span>
                </div>

                {/* Card Content details */}
                <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
                  <div className="space-y-2">
                    <div className="flex justify-between items-start gap-4">
                      <h3 className="font-bold text-white text-base group-hover:text-primary transition-colors">
                        {item.name}
                      </h3>
                      <span className="font-extrabold text-accent text-base tracking-wide flex-shrink-0">
                        ${item.price.toFixed(2)}
                      </span>
                    </div>
                    <p className="text-white/50 text-xs leading-relaxed line-clamp-2">
                      {item.description}
                    </p>
                  </div>

                  {/* Order / Actions Row */}
                  <div className="flex items-center justify-between pt-2 border-t border-white/5">
                    <button
                      onClick={() => {
                        addItem(item);
                        setCartOpen(true);
                      }}
                      className="text-xs text-white/40 hover:text-white transition-colors uppercase tracking-wider font-semibold focus:outline-none"
                    >
                      Instant Buy
                    </button>

                    <button
                      onClick={(e) => handleAddToCart(e, item)}
                      className="relative p-2.5 rounded-xl bg-white/5 border border-white/10 text-white hover:bg-primary hover:border-primary hover:text-white transition-all duration-300 focus:outline-none flex items-center justify-center overflow-hidden"
                      aria-label="Add to cart"
                    >
                      <AnimatePresence mode="wait">
                        {animatingId === item.id ? (
                          <motion.div
                            key="check"
                            initial={{ scale: 0 }}
                            animate={{ scale: 1 }}
                            exit={{ scale: 0 }}
                          >
                            <Check size={16} className="text-accent" />
                          </motion.div>
                        ) : (
                          <motion.div
                            key="plus"
                            initial={{ scale: 0 }}
                            animate={{ scale: 1 }}
                            exit={{ scale: 0 }}
                          >
                            <Plus size={16} />
                          </motion.div>
                        )}
                      </AnimatePresence>

                      {/* Micro interaction "+1" alert floating up */}
                      {animatingId === item.id && (
                        <motion.span
                          initial={{ opacity: 1, y: 0 }}
                          animate={{ opacity: 0, y: -25 }}
                          exit={{ opacity: 0 }}
                          transition={{ duration: 0.8 }}
                          className="absolute text-[10px] font-bold text-primary bg-[#0F0F0F] px-1.5 py-0.5 rounded border border-primary/20 pointer-events-none"
                        >
                          +1
                        </motion.span>
                      )}
                    </button>
                  </div>
                </div>

              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        {/* Delivery Partner Integrations (Swiggy / Zomato) */}
        <div className="mt-24 pt-16 border-t border-white/5 space-y-10">
          <div className="text-center space-y-3">
            <p className="text-xs font-bold uppercase tracking-widest text-[#FFD166]">
              Prefer dining at home?
            </p>
            <h3 className="heading-font text-2xl md:text-3xl font-bold text-white tracking-tight">
              Order via Our Delivery Partners
            </h3>
          </div>

          <div className="flex flex-wrap justify-center gap-8 max-w-2xl mx-auto">
            {/* Zomato Card */}
            <a
              href="https://zomato.com"
              target="_blank"
              rel="noopener noreferrer"
              className="glass-card flex-1 min-w-[240px] p-6 rounded-2xl border border-white/5 flex items-center justify-between group hover:border-red-500/30"
            >
              <div className="space-y-1">
                <p className="text-white font-extrabold text-base tracking-wide group-hover:text-red-500 transition-colors">Zomato</p>
                <p className="text-white/40 text-xs font-medium">Order online for instant home delivery</p>
              </div>
              <span className="p-3.5 rounded-xl bg-red-500/10 text-red-500 group-hover:bg-red-500 group-hover:text-white transition-all duration-300">
                <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24">
                  <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm1 15h-2v-6h2v6zm0-8h-2V7h2v2z"/>
                </svg>
              </span>
            </a>

            {/* Swiggy Card */}
            <a
              href="https://swiggy.com"
              target="_blank"
              rel="noopener noreferrer"
              className="glass-card flex-1 min-w-[240px] p-6 rounded-2xl border border-white/5 flex items-center justify-between group hover:border-orange-500/30"
            >
              <div className="space-y-1">
                <p className="text-white font-extrabold text-base tracking-wide group-hover:text-orange-500 transition-colors">Swiggy</p>
                <p className="text-white/40 text-xs font-medium">Delivering hot chef specialties in minutes</p>
              </div>
              <span className="p-3.5 rounded-xl bg-orange-500/10 text-orange-500 group-hover:bg-orange-500 group-hover:text-white transition-all duration-300">
                <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24">
                  <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm1 15h-2v-6h2v6zm0-8h-2V7h2v2z"/>
                </svg>
              </span>
            </a>
          </div>
        </div>

      </div>
    </section>
  );
}

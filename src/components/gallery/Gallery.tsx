"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Search, X, ChevronLeft, ChevronRight } from "lucide-react";
import Image from "next/image";

interface GalleryItem {
  id: number;
  image: string;
  category: "Food" | "Drinks" | "Desserts" | "Interior";
  title: string;
}

const galleryItems: GalleryItem[] = [
  {
    id: 1,
    image: "https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?auto=format&fit=crop&q=80&w=800",
    category: "Food",
    title: "Royal Awadhi Biryani",
  },
  {
    id: 2,
    image: "https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?auto=format&fit=crop&q=80&w=800",
    category: "Drinks",
    title: "Traditional Filter Coffee",
  },
  {
    id: 3,
    image: "/gulab-jamun.png",
    category: "Desserts",
    title: "Golden Gulab Jamun with Rabri",
  },
  {
    id: 4,
    image: "https://images.unsplash.com/photo-1550966871-3ed3cdb5ed0c?auto=format&fit=crop&q=80&w=800",
    category: "Interior",
    title: "Premium Dining Seating Area",
  },
  {
    id: 5,
    image: "https://images.unsplash.com/photo-1668236543090-82eba5ee5976?auto=format&fit=crop&q=80&w=800",
    category: "Food",
    title: "Crispy Ghee Roast Dosa",
  },
  {
    id: 6,
    image: "/mango-lassi.png",
    category: "Drinks",
    title: "Kesar Mango Lassi",
  },
  {
    id: 7,
    image: "/rasmalai.png",
    category: "Desserts",
    title: "Saffron Pista Rasmalai",
  },
  {
    id: 8,
    image: "https://images.unsplash.com/photo-1555939594-58d7cb561ad1?auto=format&fit=crop&q=80&w=800",
    category: "Interior",
    title: "Live Tandoor Clay Oven Counter",
  }
];

const categories = ["All", "Food", "Drinks", "Desserts", "Interior"];

export default function Gallery() {
  const [activeCategory, setActiveCategory] = useState("All");
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const filteredItems = activeCategory === "All"
    ? galleryItems
    : galleryItems.filter((item) => item.category === activeCategory);

  const handlePrev = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (lightboxIndex === null) return;
    const newIndex = lightboxIndex === 0 ? filteredItems.length - 1 : lightboxIndex - 1;
    setLightboxIndex(newIndex);
  };

  const handleNext = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (lightboxIndex === null) return;
    const newIndex = lightboxIndex === filteredItems.length - 1 ? 0 : lightboxIndex + 1;
    setLightboxIndex(newIndex);
  };

  return (
    <section id="gallery" className="py-24 bg-[#0A0A0A] relative z-10">
      <div className="max-w-7xl mx-auto px-6">
        
        {/* Header */}
        <div className="text-center space-y-4 mb-16">
          <span className="text-primary font-bold text-xs uppercase tracking-widest border-b border-primary/20 pb-1.5 inline-block">
            Culinary Visuals
          </span>
          <h2 className="heading-font text-3xl md:text-5xl font-bold text-white tracking-tight leading-tight">
            SSP Food Court Gallery
          </h2>
          <p className="text-white/60 text-sm max-w-md mx-auto">
            Take a visual tour of our royal Indian dishes, frothed traditional drinks, heritage sweets, and beautiful dining lounge.
          </p>
        </div>

        {/* Filter Navigation */}
        <div className="flex flex-wrap justify-center gap-2 mb-12 border-b border-white/5 pb-6">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-5 py-2 rounded-full text-xs font-semibold uppercase tracking-wider transition-all duration-300 focus:outline-none ${
                activeCategory === cat
                  ? "text-black bg-primary font-bold shadow-md"
                  : "text-white/60 hover:text-white hover:bg-white/5 border border-white/5"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Masonry Grid */}
        <motion.div layout className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          <AnimatePresence mode="popLayout">
            {filteredItems.map((item, idx) => (
              <motion.div
                key={item.id}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.3 }}
                onClick={() => setLightboxIndex(idx)}
                className="relative h-72 rounded-3xl overflow-hidden group cursor-pointer border border-white/5 shadow-lg"
              >
                <Image
                  src={item.image}
                  alt={item.title}
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-500"
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                />
                
                {/* Hover Glass Overlay Details */}
                <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-between p-6">
                  <span className="self-end p-2 bg-white/10 border border-white/10 rounded-full text-white backdrop-blur-md">
                    <Search size={16} />
                  </span>
                  
                  <div>
                    <span className="text-primary font-extrabold text-[9px] uppercase tracking-wider block mb-0.5">
                      {item.category}
                    </span>
                    <h4 className="heading-font text-white text-base font-bold">
                      {item.title}
                    </h4>
                  </div>
                </div>

              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>

      {/* Lightbox Preview Modal */}
      <AnimatePresence>
        {lightboxIndex !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setLightboxIndex(null)}
            className="fixed inset-0 z-50 bg-black/95 backdrop-blur-md flex items-center justify-center p-4"
          >
            {/* Close Button */}
            <button
              onClick={() => setLightboxIndex(null)}
              className="absolute top-6 right-6 p-2 rounded-full bg-white/5 hover:bg-white/10 text-white/80 hover:text-white transition-colors focus:outline-none border border-white/10 z-50"
              aria-label="Close Preview"
            >
              <X size={20} />
            </button>

            {/* Prev Button */}
            <button
              onClick={handlePrev}
              className="absolute left-6 top-1/2 -translate-y-1/2 p-3 rounded-full bg-white/5 hover:bg-white/10 text-white/85 hover:text-white transition-colors focus:outline-none border border-white/10 z-50"
              aria-label="Previous image"
            >
              <ChevronLeft size={22} />
            </button>

            {/* Image Container */}
            <motion.div
              key={lightboxIndex}
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              transition={{ duration: 0.3 }}
              className="relative max-w-4xl w-full h-[70vh] flex flex-col justify-center items-center pointer-events-none"
            >
              <div className="relative w-full h-full max-h-[85%] overflow-hidden rounded-2xl border border-white/10">
                <Image
                  src={filteredItems[lightboxIndex].image}
                  alt={filteredItems[lightboxIndex].title}
                  fill
                  className="object-contain"
                  sizes="80vw"
                  priority
                />
              </div>
              
              {/* Photo Title Overlay card */}
              <div className="text-center mt-4 pointer-events-auto">
                <span className="text-primary font-bold text-xs uppercase tracking-widest">
                  {filteredItems[lightboxIndex].category}
                </span>
                <h3 className="heading-font text-white text-xl font-bold mt-0.5">
                  {filteredItems[lightboxIndex].title}
                </h3>
              </div>
            </motion.div>

            {/* Next Button */}
            <button
              onClick={handleNext}
              className="absolute right-6 top-1/2 -translate-y-1/2 p-3 rounded-full bg-white/5 hover:bg-white/10 text-white/85 hover:text-white transition-colors focus:outline-none border border-white/10 z-50"
              aria-label="Next image"
            >
              <ChevronRight size={22} />
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}

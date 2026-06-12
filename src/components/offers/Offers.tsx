"use client";

import { specialOffers } from "@/data/offers";
import { motion } from "framer-motion";
import { Tag, Sparkles, Copy, Check } from "lucide-react";
import { useState } from "react";

export default function Offers() {
  const [copiedId, setCopiedId] = useState<number | null>(null);

  const handleCopyCode = (code: string, id: number) => {
    navigator.clipboard.writeText(code);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  return (
    <section id="offers" className="py-24 bg-[#0A0A0A] relative z-10">
      {/* Background glow effects */}
      <div className="absolute top-1/4 right-0 w-80 h-80 bg-accent/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <div className="text-center space-y-4 mb-16">
          <span className="text-primary font-bold text-xs uppercase tracking-widest border-b border-primary/20 pb-1.5 inline-block">
            Special Deals & Promotions
          </span>
          <h2 className="heading-font text-3xl md:text-5xl font-bold text-white tracking-tight leading-tight">
            Exclusive Culinary Offers
          </h2>
          <p className="text-white/60 text-sm max-w-md mx-auto">
            Avail of our hand-picked chef discounts and combinations. Simply copy the promo codes and apply at checkout!
          </p>
        </div>

        {/* Promo Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {specialOffers.map((offer, index) => (
            <motion.div
              key={offer.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="relative rounded-3xl overflow-hidden border border-white/5 bg-gradient-to-br from-neutral-900 to-[#121212] flex flex-col justify-between h-[360px] group shadow-2xl transition-all duration-300 hover:border-white/10 hover:shadow-[0_15px_40px_-20px_rgba(255,107,53,0.15)]"
            >
              {/* Top Banner with dynamic gradient */}
              <div className={`absolute top-0 inset-x-0 h-2 bg-gradient-to-r ${offer.gradient}`} />

              <div className="p-8 space-y-4 z-10 flex-grow flex flex-col justify-between">
                
                {/* Header tags */}
                <div className="flex justify-between items-center">
                  <span className="text-[10px] uppercase font-bold tracking-widest text-[#FFD166] flex items-center space-x-1.5">
                    <Sparkles size={12} className="text-[#FFD166]" />
                    <span>{offer.tag}</span>
                  </span>
                  
                  <span className="bg-primary/10 border border-primary/20 text-primary text-[10px] font-extrabold uppercase px-3 py-1 rounded-full flex items-center space-x-1.5 shadow-sm">
                    <Tag size={10} />
                    <span>Promo Offer</span>
                  </span>
                </div>

                {/* Offer Details */}
                <div className="space-y-2.5">
                  <h3 className="heading-font text-4xl font-extrabold text-white tracking-tight">
                    {offer.discount}
                  </h3>
                  <div className="space-y-1">
                    <h4 className="font-bold text-white text-lg group-hover:text-primary transition-colors">
                      {offer.title}
                    </h4>
                    <p className="text-white/40 text-[11px] font-medium leading-none">
                      {offer.tagline}
                    </p>
                  </div>
                  <p className="text-white/60 text-xs leading-relaxed pt-1.5">
                    {offer.description}
                  </p>
                </div>

                {/* Promo Code Copy Action Box */}
                <div className="pt-4 flex items-center justify-between border-t border-white/5 mt-auto">
                  <div className="space-y-0.5">
                    <span className="text-[9px] uppercase tracking-wider text-white/30 block font-bold">Use Code</span>
                    <span className="font-mono text-sm font-extrabold text-[#FFD166] tracking-wider">{offer.code}</span>
                  </div>

                  <button
                    onClick={() => handleCopyCode(offer.code, offer.id)}
                    className={`px-4 py-2.5 rounded-xl border text-xs font-semibold flex items-center space-x-2 transition-all duration-300 focus:outline-none ${
                      copiedId === offer.id
                        ? "bg-emerald-500/10 border-emerald-500/30 text-emerald-400"
                        : "bg-white/5 border-white/10 hover:bg-primary hover:border-primary hover:text-white text-white/80"
                    }`}
                  >
                    {copiedId === offer.id ? (
                      <>
                        <Check size={12} />
                        <span>Copied!</span>
                      </>
                    ) : (
                      <>
                        <Copy size={12} />
                        <span>Copy Code</span>
                      </>
                    )}
                  </button>
                </div>

              </div>

            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

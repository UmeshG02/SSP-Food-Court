"use client";

import { motion } from "framer-motion";
import { Leaf, ChefHat, Flame, ShieldCheck } from "lucide-react";
import Image from "next/image";

const features = [
  {
    icon: Leaf,
    title: "Fresh Ingredients",
    description: "Sourced daily from organic, local farms to guarantee vibrant colors and nutrient-dense textures.",
    color: "text-emerald-400"
  },
  {
    icon: ChefHat,
    title: "Expert Chefs",
    description: "Our culinary team features world-renowned chefs dedicated to creating visual and taste masterpieces.",
    color: "text-primary"
  },
  {
    icon: ShieldCheck,
    title: "Fast & Clean Delivery",
    description: "Prepared under strict hygiene standards and delivered to your doorstep in double-insulated packaging.",
    color: "text-blue-400"
  },
  {
    icon: Flame,
    title: "Cozy Ambience",
    description: "A meticulously lit rustic dark space designed to foster connections, deep conversations, and memories.",
    color: "text-accent"
  }
];

export default function About() {
  // Animation configurations
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.15 }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { type: "spring" as const, stiffness: 100 } }
  };

  return (
    <section id="about" className="py-24 bg-[#0F0F0F] relative overflow-hidden z-10">
      {/* Background glow effects */}
      <div className="absolute top-1/4 left-0 w-96 h-96 bg-primary/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-1/4 right-0 w-96 h-96 bg-accent/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
          
          {/* Left Side: Layered Graphic Cards */}
          <div className="lg:col-span-5 relative h-[500px] w-full flex items-center justify-center">
            {/* Background floating decor */}
            <div className="absolute inset-0 border border-white/5 rounded-3xl -rotate-3 translate-x-2 translate-y-2 pointer-events-none" />
            
            {/* Primary Image Panel */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="relative w-full h-[450px] overflow-hidden rounded-3xl border border-white/10 glow-primary/5 z-10 shadow-2xl"
            >
              <Image
                src="https://images.unsplash.com/photo-1550966871-3ed3cdb5ed0c?auto=format&fit=crop&q=80&w=800"
                alt="SSP Food Court Cozy Restaurant Lounge"
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 40vw"
              />
              {/* Glass overlay details card */}
              <div className="absolute bottom-6 left-6 right-6 glass-panel-heavy border border-white/10 p-5 rounded-2xl flex items-center space-x-4">
                <span className="heading-font text-3xl font-extrabold text-primary">10+</span>
                <div className="text-xs text-white/80 leading-snug">
                  <p className="font-bold text-white uppercase tracking-wider">Years of Excellence</p>
                  <p className="text-white/60 mt-0.5">Blending flavors, brewing memories daily.</p>
                </div>
              </div>
            </motion.div>
          </div>

          {/* Right Side: Copy & Interactive Feature Cards */}
          <div className="lg:col-span-7 space-y-8">
            <div className="space-y-4">
              <span className="text-primary font-bold text-xs uppercase tracking-widest border-b border-primary/20 pb-1.5 inline-block">
                Our Philosophy
              </span>
              <h2 className="heading-font text-3xl md:text-5xl font-bold text-white tracking-tight leading-tight">
                Crafting Culinary Masterpieces With Passion
              </h2>
            </div>
            
            <p className="text-white/70 text-base leading-relaxed">
              At SSP Food Court, we blend rich culinary heritage with a warm, premium atmosphere. From traditional clay-oven tandoors to slow-cooked Mughlai mains, golden South Indian dosas, and handcrafted regional sweets, every dish is crafted with passion, authentic spices, and fresh ingredients. We believe dining is not just food—it’s an art form meant to be shared.
            </p>

            {/* Feature Cards Grid */}
            <motion.div
              variants={containerVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-100px" }}
              className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-4"
            >
              {features.map((feat) => {
                const Icon = feat.icon;
                return (
                  <motion.div
                    key={feat.title}
                    variants={itemVariants}
                    className="glass-card p-5 rounded-2xl space-y-3 relative group"
                  >
                    <div className={`p-3 w-12 h-12 flex items-center justify-center rounded-xl bg-white/5 border border-white/10 ${feat.color} group-hover:bg-primary group-hover:text-white group-hover:border-primary transition-all duration-300`}>
                      <Icon size={22} className="group-hover:scale-110 transition-transform" />
                    </div>
                    <h3 className="font-bold text-white text-base group-hover:text-primary transition-colors">
                      {feat.title}
                    </h3>
                    <p className="text-white/50 text-xs leading-relaxed">
                      {feat.description}
                    </p>
                  </motion.div>
                );
              })}
            </motion.div>
          </div>

        </div>

        {/* Our Specialties Cuisine Grid */}
        <div className="mt-24 pt-16 border-t border-white/5 space-y-12">
          <div className="text-center space-y-4">
            <span className="text-primary font-bold text-xs uppercase tracking-widest border-b border-primary/20 pb-1.5 inline-block">
              Signature Flavors
            </span>
            <h3 className="heading-font text-2xl md:text-4xl font-bold text-white tracking-tight">
              Our Culinary Specialties
            </h3>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                title: "Clay-Oven Tandoor Specialties",
                desc: "Succulent kebabs, tandoori meats, and frothed butter naans baked to perfection in our custom clay ovens.",
                img: "https://images.unsplash.com/photo-1555939594-58d7cb561ad1?auto=format&fit=crop&q=80&w=400",
                badge: "Clay-Oven Craft"
              },
              {
                title: "Mughlai & Biryani Masterpieces",
                desc: "Aromatic basmati rice layered with hand-ground spices, and rich signature Mughlai curries slow-cooked for hours.",
                img: "https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?auto=format&fit=crop&q=80&w=400",
                badge: "Imperial Cuisine"
              },
              {
                title: "South Indian Classics & Coffee",
                desc: "Crispy ghee roast dosas, fluffy steamed idlis, and chicory frothed traditional filter coffee served in brassware.",
                img: "https://images.unsplash.com/photo-1668236543090-82eba5ee5976?auto=format&fit=crop&q=80&w=400",
                badge: "Heritage Flavors"
              }
            ].map((spec) => (
              <div key={spec.title} className="group relative h-80 rounded-3xl overflow-hidden border border-white/5 shadow-lg">
                <Image
                  src={spec.img}
                  alt={spec.title}
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-500"
                  sizes="(max-width: 768px) 100vw, 30vw"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent flex flex-col justify-end p-6">
                  <span className="self-start bg-primary text-white text-[9px] font-bold uppercase tracking-widest px-2.5 py-1 rounded-full mb-3">
                    {spec.badge}
                  </span>
                  <h4 className="heading-font text-white text-lg font-bold group-hover:text-primary transition-colors">
                    {spec.title}
                  </h4>
                  <p className="text-white/60 text-xs leading-relaxed mt-2">
                    {spec.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}

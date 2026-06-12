"use client";

import dynamic from "next/dynamic";
import { motion } from "framer-motion";
import { ArrowRight, CalendarDays } from "lucide-react";
import HeroSlider from "./HeroSlider";

export default function Hero() {
  const handleScrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      const offset = 80;
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = element.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: "smooth"
      });
    }
  };

  return (
    <section id="home" className="relative h-screen w-full flex items-center justify-start overflow-hidden bg-[#050505]">
      {/* Background Image Carousel Slider */}
      <HeroSlider />

      {/* Hero Content Overlay */}
      <div className="max-w-7xl mx-auto px-6 w-full relative z-20 pt-10">
        <div className="max-w-2xl text-left space-y-8">
          {/* Animated Gold Tagline */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center space-x-2 bg-gold/5 border border-gold/15 rounded-full px-4 py-1.5 backdrop-blur-md"
          >
            <span className="h-2 w-2 rounded-full bg-saffron animate-pulse" />
            <span className="text-xs font-bold tracking-widest text-cream uppercase">
              SSP FOOD COURT • ROYAL INDIAN DINING
            </span>
          </motion.div>

          {/* Heading */}
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="heading-font text-5xl md:text-7xl font-extrabold tracking-tight text-cream leading-[1.1]"
          >
            Experience <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-saffron via-gold to-cream glow-text-gold">
              Royal Indian Flavors
            </span>
          </motion.h1>

          {/* Subheading */}
          <motion.p
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="text-cream/80 text-base md:text-lg leading-relaxed max-w-xl font-light"
          >
            Embark on a culinary voyage through a floating universe of aromatic spices. Savour clay-oven tandoor delicacies, slow-cooked Mughlai masterpieces, and saffron sweets crafted by master chefs.
          </motion.p>

          {/* Buttons CTA */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="flex flex-wrap gap-4 pt-2"
          >
            <button
              onClick={() => handleScrollToSection("menu")}
              className="px-8 py-4 bg-gradient-to-r from-saffron to-gold hover:from-saffron/90 hover:to-gold/90 text-black font-extrabold rounded-xl flex items-center space-x-2 transition-all duration-300 shadow-lg glow-gold hover:-translate-y-0.5 cursor-pointer"
            >
              <span>Explore Menu</span>
              <ArrowRight size={18} />
            </button>
            <button
              onClick={() => handleScrollToSection("reservation")}
              className="px-8 py-4 bg-transparent border border-gold/40 text-gold hover:text-cream hover:border-cream font-bold rounded-xl flex items-center space-x-2 hover:bg-gold/5 transition-all duration-300 backdrop-blur-md cursor-pointer hover:-translate-y-0.5"
            >
              <CalendarDays size={18} className="text-saffron" />
              <span>Reserve Table</span>
            </button>
          </motion.div>

          {/* Statistics Grid */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.8 }}
            className="grid grid-cols-3 gap-6 pt-10 max-w-xl border-t border-gold/15"
          >
            {[
              { value: "25+", label: "Authentic Spices" },
              { value: "50+", label: "Signature Dishes" },
              { value: "5000+", label: "Happy Guests" }
            ].map((stat, idx) => (
              <div key={idx} className="space-y-1">
                <div className="heading-font text-2xl md:text-3xl font-bold text-gold glow-text-gold">
                  {stat.value}
                </div>
                <div className="text-[10px] md:text-xs font-semibold uppercase tracking-widest text-cream/60">
                  {stat.label}
                </div>
              </div>
            ))}
          </motion.div>
        </div>
      </div>

      {/* Down arrow scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-20 flex flex-col items-center space-y-2 pointer-events-none opacity-60">
        <span className="text-[10px] uppercase tracking-widest text-cream/40">Scroll Down</span>
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ repeat: Infinity, duration: 1.5, ease: "easeInOut" }}
          className="w-1.5 h-6 bg-gold rounded-full"
        />
      </div>
    </section>
  );
}

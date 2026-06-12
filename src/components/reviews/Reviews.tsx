"use client";

import { useEffect, useState, useCallback } from "react";
import useEmblaCarousel from "embla-carousel-react";
import { reviews } from "@/data/reviews";
import { Star, ChevronLeft, ChevronRight, CheckCircle } from "lucide-react";
import Image from "next/image";
import { motion } from "framer-motion";

export default function Reviews() {
  const [emblaRef, emblaApi] = useEmblaCarousel({ loop: true });
  const [selectedIndex, setSelectedIndex] = useState(0);

  const scrollPrev = useCallback(() => emblaApi && emblaApi.scrollPrev(), [emblaApi]);
  const scrollNext = useCallback(() => emblaApi && emblaApi.scrollNext(), [emblaApi]);

  const onSelect = useCallback(() => {
    if (!emblaApi) return;
    setSelectedIndex(emblaApi.selectedScrollSnap());
  }, [emblaApi]);

  // Set up auto-play slider loop
  useEffect(() => {
    if (!emblaApi) return;
    onSelect();
    emblaApi.on("select", onSelect);
    
    const autoplay = setInterval(() => {
      emblaApi.scrollNext();
    }, 4500);

    return () => {
      emblaApi.off("select", onSelect);
      clearInterval(autoplay);
    };
  }, [emblaApi, onSelect]);

  return (
    <section id="reviews" className="py-24 bg-[#0F0F0F] relative z-10">
      {/* Background radial glow */}
      <div className="absolute top-1/2 left-0 -translate-y-1/2 w-96 h-96 bg-primary/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6">
        
        {/* Header Grid: Title + Google Stats summary card */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center mb-16">
          
          <div className="lg:col-span-8 text-left space-y-4">
            <span className="text-primary font-bold text-xs uppercase tracking-widest border-b border-primary/20 pb-1.5 inline-block">
              Guest Testimonials
            </span>
            <h2 className="heading-font text-3xl md:text-5xl font-bold text-white tracking-tight leading-tight">
              What Our Patrons Say About Us
            </h2>
            <p className="text-white/60 text-sm max-w-lg">
              We take pride in our service. Read verified Google Reviews from dining guests who have experienced our food court first-hand.
            </p>
          </div>

          {/* Google Review Summary Badge */}
          <div className="lg:col-span-4 flex justify-end">
            <div className="glass-panel p-6 rounded-2xl border border-white/10 glow-primary/5 flex items-center space-x-4 w-full max-w-sm">
              {/* Google G Graphic */}
              <div className="w-12 h-12 flex items-center justify-center rounded-full bg-white/5 border border-white/10 font-bold text-white text-xl">
                G
              </div>
              <div className="space-y-1 text-xs">
                <div className="flex items-center space-x-1.5 text-sm font-bold text-white">
                  <span>Google Rating</span>
                  <CheckCircle size={14} className="text-blue-400 fill-current" />
                </div>
                <div className="flex items-center space-x-1">
                  <span className="text-base font-extrabold text-white">4.9</span>
                  <div className="flex space-x-0.5 text-accent">
                    {[1, 2, 3, 4, 5].map((s) => (
                      <Star key={s} size={12} className="fill-current" />
                    ))}
                  </div>
                </div>
                <p className="text-white/40">Based on 1,482 verified reviews</p>
              </div>
            </div>
          </div>

        </div>

        {/* Embla Carousel Slider */}
        <div className="relative">
          <div className="overflow-hidden cursor-grab active:cursor-grabbing" ref={emblaRef}>
            <div className="flex">
              {reviews.map((rev) => (
                <div key={rev.id} className="flex-[0_0_100%] min-w-0 md:flex-[0_0_50%] lg:flex-[0_0_33.33%] px-4">
                  <div className="glass-card p-8 rounded-3xl h-[280px] flex flex-col justify-between border border-white/5 relative">
                    
                    {/* Stars & verified date info */}
                    <div className="flex justify-between items-center">
                      <div className="flex space-x-0.5 text-accent">
                        {Array.from({ length: rev.rating }).map((_, i) => (
                          <Star key={i} size={14} className="fill-current" />
                        ))}
                      </div>
                      <span className="text-[10px] text-white/40 font-semibold">{rev.date}</span>
                    </div>

                    {/* Review text */}
                    <p className="text-white/70 text-xs leading-relaxed italic flex-grow pt-4">
                      &ldquo;{rev.text}&rdquo;
                    </p>

                    {/* Reviewer signature details */}
                    <div className="flex items-center space-x-3 pt-4 border-t border-white/5 mt-auto">
                      <div className="relative w-10 h-10 rounded-full overflow-hidden border border-white/10 bg-neutral-900">
                        <Image
                          src={rev.avatar}
                          alt={rev.name}
                          fill
                          className="object-cover"
                          sizes="40px"
                        />
                      </div>
                      <div className="text-xs">
                        <p className="font-bold text-white">{rev.name}</p>
                        <p className="text-[10px] text-white/40 flex items-center">
                          <CheckCircle size={10} className="text-blue-400 mr-1 fill-current" />
                          Verified Google Review
                        </p>
                      </div>
                    </div>

                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Navigation Controls */}
          <div className="flex justify-center items-center space-x-4 mt-8">
            <button
              onClick={scrollPrev}
              className="p-3 rounded-full bg-white/5 border border-white/10 text-white/80 hover:bg-primary hover:border-primary hover:text-white transition-all duration-300 focus:outline-none"
              aria-label="Previous review"
            >
              <ChevronLeft size={18} />
            </button>
            
            {/* Carousel dots indicators */}
            <div className="flex space-x-1.5">
              {reviews.map((_, idx) => (
                <span
                  key={idx}
                  className={`h-1.5 rounded-full transition-all duration-300 ${
                    selectedIndex === idx ? "w-6 bg-primary" : "w-1.5 bg-white/10"
                  }`}
                />
              ))}
            </div>

            <button
              onClick={scrollNext}
              className="p-3 rounded-full bg-white/5 border border-white/10 text-white/80 hover:bg-primary hover:border-primary hover:text-white transition-all duration-300 focus:outline-none"
              aria-label="Next review"
            >
              <ChevronRight size={18} />
            </button>
          </div>

        </div>

      </div>
    </section>
  );
}

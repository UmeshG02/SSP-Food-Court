"use client";

import { useState, useEffect } from "react";
import Image from "next/image";

const slides = [
  {
    id: 1,
    image: "https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?auto=format&fit=crop&q=80&w=1920",
    alt: "Royal Awadhi Biryani"
  },
  {
    id: 2,
    image: "https://images.unsplash.com/photo-1555939594-58d7cb561ad1?auto=format&fit=crop&q=80&w=1920",
    alt: "Live Tandoori Kebabs"
  },
  {
    id: 3,
    image: "https://images.unsplash.com/photo-1668236543090-82eba5ee5976?auto=format&fit=crop&q=80&w=1920",
    alt: "Crispy Ghee Roast Masala Dosa"
  }
];

export default function HeroSlider() {
  const [currentSlide, setCurrentSlide] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 7000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="absolute inset-0 h-full w-full overflow-hidden z-0 bg-[#050505]">
      {/* Background Slides */}
      {slides.map((slide, index) => {
        const isActive = index === currentSlide;
        return (
          <div
            key={slide.id}
            className={`absolute inset-0 h-full w-full transition-opacity duration-1000 ease-in-out ${
              isActive ? "opacity-75 z-10" : "opacity-0 z-0"
            }`}
          >
            {isActive && (
              <Image
                src={slide.image}
                alt={slide.alt}
                fill
                priority
                className="object-cover animate-smooth-scale"
                sizes="100vw"
              />
            )}
          </div>
        );
      })}

      {/* Semi-transparent overlay to ensure text readability while keeping background bright */}
      <div 
        className="absolute inset-0 bg-black/45 pointer-events-none z-20"
      />
    </div>
  );
}

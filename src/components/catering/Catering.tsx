"use client";

import React, { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { motion, AnimatePresence } from "framer-motion";
import { Sparkles, Calendar, Users, FileText, Send, CheckCircle2, X } from "lucide-react";
import Image from "next/image";

// Zod validation schema for catering inquiry
const inquirySchema = z.object({
  fullName: z.string().min(2, "Full name must be at least 2 characters"),
  email: z.string().email("Please enter a valid email address"),
  phone: z.string().min(10, "Phone number must be at least 10 digits"),
  eventDate: z.string().refine((val) => {
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const selectedDate = new Date(val);
    return selectedDate >= today;
  }, "Event date must be today or in the future"),
  guests: z.number().min(10, "Catering services require at least 10 guests"),
  eventType: z.string().min(1, "Please choose an event type"),
  notes: z.string().optional()
});

type InquiryFormValues = z.infer<typeof inquirySchema>;

const cateringServices = [
  {
    title: "Corporate Banquets",
    desc: "From board meetings to corporate conferences, we supply hot boxes, royal appetizers, and full-service multi-cuisine buffets tailored to impress your guests.",
    img: "https://images.unsplash.com/photo-1511795409834-ef04bbd61622?auto=format&fit=crop&q=80&w=600",
    badge: "Business & Corporate",
    capacity: "20 - 500+ Guests",
    menu: [
      "Assorted Tandoori Platters (Hara Bhara Kebab, Murgh Malai)",
      "Royal Mughlai Mains (Butter Chicken, Paneer Butter Masala)",
      "Steamed Basmati & Butter Naans",
      "Kesar Mango Lassi & Madras Filter Coffee"
    ]
  },
  {
    title: "Private Celebrations",
    desc: "Make your traditional weddings, anniversaries, and family events memorable. We coordinate themed menus, live cooking counters (chaat & dosa), and royal desserts.",
    img: "https://images.unsplash.com/photo-1555244162-803834f70033?auto=format&fit=crop&q=80&w=600",
    badge: "Social & Weddings",
    capacity: "50 - 1000+ Guests",
    menu: [
      "Live Chaat & Ghee Roast Dosa Counters",
      "Traditional Shahi Dum Biryani (Veg/Meat)",
      "Elegant Plated Starters & Salad Bar",
      "Traditional Sweets Platter (Warm Gulab Jamun & Rasmalai)"
    ]
  },
  {
    title: "Lounge & Venue Buyouts",
    desc: "Book our luxury private dining area or request a full lounge buyout. Complete with custom traditional drinks, live acoustics support, and customized menus.",
    img: "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?auto=format&fit=crop&q=80&w=600",
    badge: "Exclusive Venues",
    capacity: "15 - 150 Guests",
    menu: [
      "Custom Indian Fusion Tapas",
      "Signature Clay-Oven Tikka & Seekh Kebabs",
      "Craft Beverages & Masala Chai Bar",
      "Gourmet Indian & Western Fusion Dessert Cups"
    ]
  }
];

export default function Catering() {
  const [isInquiryOpen, setIsInquiryOpen] = useState(false);
  const [successData, setSuccessData] = useState<InquiryFormValues | null>(null);
  const [flippedCards, setFlippedCards] = useState<boolean[]>([false, false, false]);

  const toggleFlip = (index: number) => {
    setFlippedCards((prev) => {
      const next = [...prev];
      next[index] = !next[index];
      return next;
    });
  };

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting }
  } = useForm<InquiryFormValues>({
    resolver: zodResolver(inquirySchema),
    defaultValues: {
      fullName: "",
      email: "",
      phone: "",
      eventDate: new Date().toISOString().split("T")[0],
      guests: 25,
      eventType: "Corporate",
      notes: ""
    }
  });

  const onSubmit = async (data: InquiryFormValues) => {
    // Simulate API Submission
    await new Promise((resolve) => setTimeout(resolve, 1500));
    setSuccessData(data);
  };

  const handleCloseSuccess = () => {
    setSuccessData(null);
    setIsInquiryOpen(false);
    reset();
  };

  return (
    <section id="catering" className="py-24 bg-[#0A0A0A] relative z-10">
      {/* Background blobs */}
      <div className="absolute top-1/4 left-0 w-80 h-80 bg-primary/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6">
        
        {/* Header */}
        <div className="text-center space-y-4 mb-16">
          <span className="text-primary font-bold text-xs uppercase tracking-widest border-b border-primary/20 pb-1.5 inline-block">
            Gourmet Catering & Events
          </span>
          <h2 className="heading-font text-3xl md:text-5xl font-bold text-white tracking-tight leading-tight">
            SSP Gourmet Catering Services
          </h2>
          <p className="text-white/60 text-sm max-w-md mx-auto">
            Bring authentic royal Indian multi-cuisine banquet catering straight to your corporate conferences, traditional weddings, or private venue celebrations.
          </p>
        </div>

        {/* Catering Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
          {cateringServices.map((service, index) => (
            <div
              key={service.title}
              onClick={() => toggleFlip(index)}
              className="relative cursor-pointer w-full h-[380px]"
              style={{ perspective: "1200px" }}
            >
              <motion.div
                animate={{ rotateY: flippedCards[index] ? 180 : 0 }}
                transition={{ duration: 0.6, ease: "easeInOut" }}
                className="w-full h-full relative"
                style={{ transformStyle: "preserve-3d" }}
              >
                {/* Front Side */}
                <div
                  className="absolute inset-0 flex flex-col rounded-3xl overflow-hidden border border-white/5 bg-neutral-900/90 backdrop-blur-md shadow-xl select-none group"
                  style={{ backfaceVisibility: "hidden" }}
                >
                  <div className="relative h-48 w-full overflow-hidden bg-neutral-900">
                    <Image
                      src={service.img}
                      alt={service.title}
                      fill
                      className="object-cover group-hover:scale-105 transition-transform duration-500"
                      sizes="(max-width: 768px) 100vw, 30vw"
                    />
                    <span className="absolute top-4 left-4 bg-[#0F0F0F]/80 backdrop-blur-md text-[#FFD166] border border-white/10 text-[9px] font-bold uppercase tracking-widest px-3 py-1 rounded-full">
                      {service.badge}
                    </span>
                  </div>

                  <div className="p-6 flex-1 flex flex-col justify-between">
                    <div className="space-y-2">
                      <h3 className="heading-font text-xl font-bold text-white group-hover:text-primary transition-colors">
                        {service.title}
                      </h3>
                      <p className="text-white/50 text-xs leading-relaxed line-clamp-3">
                        {service.desc}
                      </p>
                    </div>
                    <span className="text-[10px] text-primary font-bold uppercase tracking-widest mt-4 block">
                      Click to View Details →
                    </span>
                  </div>
                </div>

                {/* Back Side */}
                <div
                  className="absolute inset-0 flex flex-col rounded-3xl overflow-hidden border border-primary/20 bg-gradient-to-br from-neutral-900 to-[#121212] p-8 shadow-xl justify-between text-left select-none"
                  style={{
                    backfaceVisibility: "hidden",
                    transform: "rotateY(180deg)"
                  }}
                >
                  <div className="space-y-4">
                    {/* Header */}
                    <div>
                      <span className="text-[9px] uppercase font-bold tracking-widest text-primary">Catering Package</span>
                      <h3 className="heading-font text-xl font-bold text-white mt-1">
                        {service.title}
                      </h3>
                    </div>

                    {/* Capacity */}
                    <div className="space-y-1">
                      <span className="text-[9px] uppercase tracking-wider text-white/30 block font-bold">Recommended Guest Size</span>
                      <span className="text-sm font-extrabold text-[#FFD166] tracking-wide">
                        {service.capacity}
                      </span>
                    </div>

                    {/* Menu Highlights */}
                    <div className="space-y-2">
                      <span className="text-[9px] uppercase tracking-wider text-white/30 block font-bold">Menu Highlights</span>
                      <ul className="space-y-1.5">
                        {service.menu.map((item, idx) => (
                          <li key={idx} className="flex items-start text-xs text-white/70 leading-relaxed">
                            <span className="h-1.5 w-1.5 rounded-full bg-primary mt-1.5 mr-2 shrink-0" />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  {/* Footer Back Prompt */}
                  <span className="text-[10px] text-white/30 font-bold uppercase tracking-widest pt-4 border-t border-white/5 block text-center">
                    ← Click to Flip Back
                  </span>
                </div>
              </motion.div>
            </div>
          ))}
        </div>

        {/* Center Booking CTA */}
        <div className="text-center pt-6">
          <button
            onClick={() => setIsInquiryOpen(true)}
            className="px-10 py-4 bg-primary hover:bg-primary/95 text-white font-bold rounded-xl transition-all duration-300 shadow-lg glow-primary focus:outline-none hover:-translate-y-0.5"
          >
            Inquire About Catering
          </button>
        </div>

      </div>

      {/* Inquiry Form Modal */}
      <AnimatePresence>
        {isInquiryOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.6 }}
              exit={{ opacity: 0 }}
              onClick={() => {
                if (!successData) setIsInquiryOpen(false);
              }}
              className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm"
            />
            
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              className="fixed inset-x-6 md:inset-x-auto md:left-1/2 md:top-1/2 md:-translate-x-1/2 md:-translate-y-1/2 md:w-full md:max-w-lg z-50 glass-panel-heavy p-8 md:p-10 rounded-3xl border border-white/10 shadow-2xl overflow-y-auto max-h-[90vh]"
            >
              {/* Close Button */}
              <button
                onClick={() => setIsInquiryOpen(false)}
                className="absolute top-4 right-4 p-1.5 rounded-full hover:bg-white/5 text-white/40 hover:text-white transition-colors focus:outline-none"
              >
                <X size={18} />
              </button>

              {!successData ? (
                /* The Inquiry Form */
                <div className="space-y-6">
                  <div className="text-center space-y-1">
                    <h3 className="heading-font text-2xl font-bold text-white">Catering & Event Inquiry</h3>
                    <p className="text-white/40 text-xs font-semibold uppercase tracking-wider text-primary">
                      Let us design your bespoke menu
                    </p>
                  </div>

                  <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      
                      {/* Name */}
                      <div className="space-y-1">
                        <label className="text-[10px] font-bold uppercase tracking-wider text-white/60">Full Name</label>
                        <input
                          type="text"
                          placeholder="Your name"
                          {...register("fullName")}
                          className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-2.5 text-xs text-white placeholder-white/35 focus:outline-none focus:border-primary transition-all"
                        />
                        {errors.fullName && (
                          <p className="text-primary text-[10px] font-semibold">{errors.fullName.message}</p>
                        )}
                      </div>

                      {/* Email */}
                      <div className="space-y-1">
                        <label className="text-[10px] font-bold uppercase tracking-wider text-white/60">Email Address</label>
                        <input
                          type="email"
                          placeholder="name@example.com"
                          {...register("email")}
                          className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-2.5 text-xs text-white placeholder-white/35 focus:outline-none focus:border-primary transition-all"
                        />
                        {errors.email && (
                          <p className="text-primary text-[10px] font-semibold">{errors.email.message}</p>
                        )}
                      </div>

                      {/* Phone */}
                      <div className="space-y-1">
                        <label className="text-[10px] font-bold uppercase tracking-wider text-white/60">Phone Number</label>
                        <input
                          type="tel"
                          placeholder="(555) 000-0000"
                          {...register("phone")}
                          className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-2.5 text-xs text-white placeholder-white/35 focus:outline-none focus:border-primary transition-all"
                        />
                        {errors.phone && (
                          <p className="text-primary text-[10px] font-semibold">{errors.phone.message}</p>
                        )}
                      </div>

                      {/* Event Date */}
                      <div className="space-y-1">
                        <label className="text-[10px] font-bold uppercase tracking-wider text-white/60">Event Date</label>
                        <input
                          type="date"
                          {...register("eventDate")}
                          className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-2.5 text-xs text-white focus:outline-none focus:border-primary transition-all [color-scheme:dark]"
                        />
                        {errors.eventDate && (
                          <p className="text-primary text-[10px] font-semibold">{errors.eventDate.message}</p>
                        )}
                      </div>

                      {/* Event Type select */}
                      <div className="space-y-1">
                        <label className="text-[10px] font-bold uppercase tracking-wider text-white/60">Event Type</label>
                        <select
                          {...register("eventType")}
                          className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-2.5 text-xs text-white focus:outline-none focus:border-primary transition-all appearance-none"
                        >
                          <option value="Corporate" className="bg-[#1A1A1A]">Corporate Banquet</option>
                          <option value="Wedding" className="bg-[#1A1A1A]">Wedding Celebration</option>
                          <option value="Private Lounge" className="bg-[#1A1A1A]">Private Lounge Buyout</option>
                          <option value="Other" className="bg-[#1A1A1A]">Other Ceremony</option>
                        </select>
                      </div>

                      {/* Guest Count */}
                      <div className="space-y-1">
                        <label className="text-[10px] font-bold uppercase tracking-wider text-white/60">Guest Count</label>
                        <input
                          type="number"
                          placeholder="Minimum 10"
                          {...register("guests", { valueAsNumber: true })}
                          className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-2.5 text-xs text-white placeholder-white/35 focus:outline-none focus:border-primary transition-all"
                        />
                        {errors.guests && (
                          <p className="text-primary text-[10px] font-semibold">{errors.guests.message}</p>
                        )}
                      </div>

                    </div>

                    {/* Notes */}
                    <div className="space-y-1">
                      <label className="text-[10px] font-bold uppercase tracking-wider text-white/60">Special Notes (Dietary / Plating)</label>
                      <textarea
                        rows={2}
                        placeholder="Mention any custom cuisines or dietary needs..."
                        {...register("notes")}
                        className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-2.5 text-xs text-white placeholder-white/35 focus:outline-none focus:border-primary transition-all resize-none"
                      />
                    </div>

                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="w-full py-3 bg-primary hover:bg-primary/95 text-white font-bold rounded-xl text-xs transition-colors focus:outline-none disabled:opacity-50"
                    >
                      {isSubmitting ? "Submitting Inquiry..." : "Submit Catering Inquiry"}
                    </button>
                  </form>
                </div>
              ) : (
                /* Success Notification Card */
                <div className="flex flex-col items-center text-center space-y-6">
                  <div className="p-4 rounded-full bg-green-500/10 border border-green-500/20 text-green-500">
                    <CheckCircle2 size={48} className="animate-bounce" />
                  </div>

                  <div className="space-y-1">
                    <h3 className="heading-font text-2xl font-bold text-white">Inquiry Received!</h3>
                    <p className="text-white/40 text-xs uppercase tracking-widest font-semibold text-primary">
                      Our Event Director will contact you
                    </p>
                  </div>

                  <p className="text-white/60 text-xs leading-relaxed max-w-sm">
                    Thank you, {successData.fullName}. We have received your request for a {successData.eventType} event on {successData.eventDate} for {successData.guests} guests. Our dining coordinator will email you within 24 hours to design your bespoke dining experience.
                  </p>

                  <button
                    onClick={handleCloseSuccess}
                    className="w-full py-3 bg-primary hover:bg-primary/95 text-white rounded-xl text-xs font-semibold transition-colors focus:outline-none"
                  >
                    Close
                  </button>
                </div>
              )}
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </section>
  );
}

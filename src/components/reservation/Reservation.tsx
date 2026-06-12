"use client";

import React, { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { motion, AnimatePresence } from "framer-motion";
import { Calendar, Users, Clock, Mail, Phone, User, CheckCircle2, X } from "lucide-react";

// Form Zod validation schema
const reservationSchema = z.object({
  fullName: z.string().min(2, "Full name must be at least 2 characters"),
  email: z.string().email("Please enter a valid email address"),
  phone: z.string().min(10, "Phone number must be at least 10 digits"),
  date: z.string().refine((val) => {
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const selectedDate = new Date(val);
    return selectedDate >= today;
  }, "Reservation date must be today or in the future"),
  time: z.string().min(1, "Please choose a dining time slot"),
  guests: z.number().min(1, "Must reserve for at least 1 guest").max(20, "For parties larger than 20, contact us directly")
});

type ReservationFormValues = z.infer<typeof reservationSchema>;

export default function Reservation() {
  const [successData, setSuccessData] = useState<ReservationFormValues | null>(null);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting }
  } = useForm<ReservationFormValues>({
    resolver: zodResolver(reservationSchema),
    defaultValues: {
      fullName: "",
      email: "",
      phone: "",
      date: new Date().toISOString().split("T")[0], // today by default
      time: "19:00", // dinner hour default
      guests: 2
    }
  });

  const onSubmit = async (data: ReservationFormValues) => {
    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 1500));
    setSuccessData(data);
  };

  const handleCloseModal = () => {
    setSuccessData(null);
    reset();
  };

  return (
    <section id="reservation" className="py-24 bg-[#0F0F0F] relative z-10">
      {/* Decorative blurred background shapes */}
      <div className="absolute top-1/2 left-1/4 -translate-y-1/2 w-80 h-80 bg-primary/10 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-4xl mx-auto px-6">
        {/* Header */}
        <div className="text-center space-y-4 mb-16">
          <span className="text-primary font-bold text-xs uppercase tracking-widest border-b border-primary/20 pb-1.5 inline-block">
            Table Reservation
          </span>
          <h2 className="heading-font text-3xl md:text-5xl font-bold text-white tracking-tight leading-tight">
            Book A Dining Table
          </h2>
          <p className="text-white/60 text-sm max-w-md mx-auto">
            Secure your gourmet experience. Fill out our booking schedule to guarantee a premium window table.
          </p>
        </div>

        {/* Form Container */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          className="glass-panel p-8 md:p-12 rounded-3xl border border-white/10 glow-primary/5 shadow-2xl relative"
        >
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              
              {/* Full Name */}
              <div className="space-y-2">
                <label className="text-xs font-bold uppercase tracking-wider text-white/70 block">
                  Full Name
                </label>
                <div className="relative">
                  <User className="absolute left-4 top-1/2 -translate-y-1/2 text-white/40" size={18} />
                  <input
                    type="text"
                    placeholder="Enter your name"
                    {...register("fullName")}
                    className="w-full bg-white/5 border border-white/10 rounded-xl pl-12 pr-4 py-3.5 text-sm text-white placeholder-white/35 focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-all"
                  />
                </div>
                {errors.fullName && (
                  <p className="text-primary text-xs font-semibold">{errors.fullName.message}</p>
                )}
              </div>

              {/* Email Address */}
              <div className="space-y-2">
                <label className="text-xs font-bold uppercase tracking-wider text-white/70 block">
                  Email Address
                </label>
                <div className="relative">
                  <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-white/40" size={18} />
                  <input
                    type="email"
                    placeholder="name@example.com"
                    {...register("email")}
                    className="w-full bg-white/5 border border-white/10 rounded-xl pl-12 pr-4 py-3.5 text-sm text-white placeholder-white/35 focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-all"
                  />
                </div>
                {errors.email && (
                  <p className="text-primary text-xs font-semibold">{errors.email.message}</p>
                )}
              </div>

              {/* Phone Number */}
              <div className="space-y-2">
                <label className="text-xs font-bold uppercase tracking-wider text-white/70 block">
                  Phone Number
                </label>
                <div className="relative">
                  <Phone className="absolute left-4 top-1/2 -translate-y-1/2 text-white/40" size={18} />
                  <input
                    type="tel"
                    placeholder="(555) 000-0000"
                    {...register("phone")}
                    className="w-full bg-white/5 border border-white/10 rounded-xl pl-12 pr-4 py-3.5 text-sm text-white placeholder-white/35 focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-all"
                  />
                </div>
                {errors.phone && (
                  <p className="text-primary text-xs font-semibold">{errors.phone.message}</p>
                )}
              </div>

              {/* Date */}
              <div className="space-y-2">
                <label className="text-xs font-bold uppercase tracking-wider text-white/70 block">
                  Reservation Date
                </label>
                <div className="relative">
                  <Calendar className="absolute left-4 top-1/2 -translate-y-1/2 text-white/40" size={18} />
                  <input
                    type="date"
                    {...register("date")}
                    className="w-full bg-white/5 border border-white/10 rounded-xl pl-12 pr-4 py-3.5 text-sm text-white focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-all [color-scheme:dark]"
                  />
                </div>
                {errors.date && (
                  <p className="text-primary text-xs font-semibold">{errors.date.message}</p>
                )}
              </div>

              {/* Time */}
              <div className="space-y-2">
                <label className="text-xs font-bold uppercase tracking-wider text-white/70 block">
                  Time Slot
                </label>
                <div className="relative">
                  <Clock className="absolute left-4 top-1/2 -translate-y-1/2 text-white/40" size={18} />
                  <select
                    {...register("time")}
                    className="w-full bg-white/5 border border-white/10 rounded-xl pl-12 pr-4 py-3.5 text-sm text-white focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-all appearance-none"
                  >
                    <option value="" className="bg-[#1C1C1C]">Select Time</option>
                    <option value="07:30" className="bg-[#1C1C1C]">7:30 AM (South Indian Breakfast)</option>
                    <option value="09:30" className="bg-[#1C1C1C]">9:30 AM (Late Breakfast & Filter Coffee)</option>
                    <option value="12:30" className="bg-[#1C1C1C]">12:30 PM (Early Lunch)</option>
                    <option value="13:30" className="bg-[#1C1C1C]">1:30 PM (Royal Indian Lunch)</option>
                    <option value="16:30" className="bg-[#1C1C1C]">4:30 PM (Evening Snacks & Masala Chai)</option>
                    <option value="19:30" className="bg-[#1C1C1C]">7:30 PM (Dinner Session)</option>
                    <option value="20:30" className="bg-[#1C1C1C]">8:30 PM (Peak Dinner Hour)</option>
                    <option value="21:30" className="bg-[#1C1C1C]">9:30 PM (Late Dinner Dining)</option>
                  </select>
                </div>
                {errors.time && (
                  <p className="text-primary text-xs font-semibold">{errors.time.message}</p>
                )}
              </div>

              {/* Number of Guests */}
              <div className="space-y-2">
                <label className="text-xs font-bold uppercase tracking-wider text-white/70 block">
                  Number of Guests
                </label>
                <div className="relative">
                  <Users className="absolute left-4 top-1/2 -translate-y-1/2 text-white/40" size={18} />
                  <select
                    {...register("guests", { valueAsNumber: true })}
                    className="w-full bg-white/5 border border-white/10 rounded-xl pl-12 pr-4 py-3.5 text-sm text-white focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-all appearance-none"
                  >
                    {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((num) => (
                      <option key={num} value={num} className="bg-[#1C1C1C]">
                        {num} {num === 1 ? "Guest" : "Guests"}
                      </option>
                    ))}
                    <option value="12" className="bg-[#1C1C1C]">12 Guests (Large Table)</option>
                    <option value="16" className="bg-[#1C1C1C]">16 Guests (Banquet)</option>
                  </select>
                </div>
                {errors.guests && (
                  <p className="text-primary text-xs font-semibold">{errors.guests.message}</p>
                )}
              </div>

            </div>

            {/* Submission button */}
            <div className="pt-4 text-center">
              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full md:w-auto px-12 py-4 bg-primary hover:bg-primary/95 text-white font-bold rounded-xl transition-all duration-300 shadow-lg glow-primary focus:outline-none disabled:opacity-50 disabled:cursor-not-allowed hover:-translate-y-0.5"
              >
                {isSubmitting ? "Processing Reservation..." : "Confirm Booking"}
              </button>
            </div>
          </form>
        </motion.div>
      </div>

      {/* Success Modal Overlay */}
      <AnimatePresence>
        {successData && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.6 }}
              exit={{ opacity: 0 }}
              onClick={handleCloseModal}
              className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm"
            />
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="fixed inset-x-6 md:inset-x-auto md:left-1/2 md:top-1/2 md:-translate-x-1/2 md:-translate-y-1/2 md:w-full md:max-w-md z-50 glass-panel-heavy p-8 rounded-3xl border border-white/10 shadow-2xl flex flex-col justify-center items-center text-center space-y-6"
            >
              {/* Close Button */}
              <button
                onClick={handleCloseModal}
                className="absolute top-4 right-4 p-1.5 rounded-full hover:bg-white/5 text-white/40 hover:text-white transition-colors focus:outline-none"
              >
                <X size={18} />
              </button>

              <div className="p-4 rounded-full bg-green-500/10 border border-green-500/20 text-green-500">
                <CheckCircle2 size={48} className="animate-bounce" />
              </div>

              <div className="space-y-1">
                <h3 className="heading-font text-2xl font-bold text-white">Reservation Confirmed!</h3>
                <p className="text-white/60 text-xs uppercase tracking-widest font-semibold text-primary">
                  We look forward to serving you
                </p>
              </div>

              {/* Ticket details summary */}
              <div className="p-5 bg-white/5 border border-white/5 rounded-2xl w-full text-left space-y-3 text-xs leading-relaxed">
                <p className="text-white/40 uppercase tracking-widest font-bold border-b border-white/5 pb-1.5">
                  Booking Summary
                </p>
                <p><span className="font-semibold text-white/80">Guest Host:</span> {successData.fullName}</p>
                <p><span className="font-semibold text-white/80">Party Size:</span> {successData.guests} Guests</p>
                <p><span className="font-semibold text-white/80">Schedule Date:</span> {successData.date}</p>
                <p><span className="font-semibold text-white/80">Dining Time:</span> {successData.time}</p>
                <p><span className="font-semibold text-white/80">Voucher Code:</span> SSP-T-{Math.floor(1000 + Math.random() * 9000)}</p>
              </div>

              <button
                onClick={handleCloseModal}
                className="w-full py-3 bg-primary hover:bg-primary/95 text-white rounded-xl text-sm font-semibold transition-colors focus:outline-none"
              >
                Done
              </button>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </section>
  );
}

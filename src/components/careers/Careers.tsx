"use client";

import React, { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { motion, AnimatePresence } from "framer-motion";
import { Briefcase, Send, CheckCircle2, X } from "lucide-react";

// Schema for job applications
const applicationSchema = z.object({
  fullName: z.string().min(2, "Full name must be at least 2 characters"),
  email: z.string().email("Please enter a valid email address"),
  phone: z.string().min(10, "Phone number must be at least 10 digits"),
  position: z.string().min(1, "Please select a target role"),
  experience: z.string().min(10, "Please describe your experience in at least 10 characters")
});

type ApplicationFormValues = z.infer<typeof applicationSchema>;

export default function Careers() {
  const [isOpen, setIsOpen] = useState(false);
  const [successData, setSuccessData] = useState<ApplicationFormValues | null>(null);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting }
  } = useForm<ApplicationFormValues>({
    resolver: zodResolver(applicationSchema),
    defaultValues: {
      fullName: "",
      email: "",
      phone: "",
      position: "Barista",
      experience: ""
    }
  });

  const onSubmit = async (data: ApplicationFormValues) => {
    // Simulate API request
    await new Promise((resolve) => setTimeout(resolve, 1500));
    setSuccessData(data);
  };

  const handleCloseSuccess = () => {
    setSuccessData(null);
    setIsOpen(false);
    reset();
  };

  return (
    <section id="careers" className="py-16 bg-[#0A0A0A] relative z-10 border-t border-white/5">
      <div className="max-w-4xl mx-auto px-6">
        {/* Banner container card */}
        <div className="glass-panel p-8 md:p-12 rounded-3xl border border-white/10 glow-primary/5 flex flex-col md:flex-row justify-between items-center gap-8 shadow-2xl relative overflow-hidden group">
          {/* Accent lighting strip inside card */}
          <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-primary to-accent" />

          <div className="space-y-3 max-w-xl text-left">
            <span className="text-primary font-bold text-xs uppercase tracking-widest flex items-center space-x-1.5">
              <Briefcase size={12} />
              <span>We Are Hiring</span>
            </span>
            <h3 className="heading-font text-2xl md:text-3xl font-extrabold text-white">
              Join the SSP Food Court Family
            </h3>
            <p className="text-white/60 text-xs leading-relaxed">
              We are always looking for passionate baristas, gourmet chefs, friendly hosts, and restaurant managers to craft amazing dining experiences.
            </p>
          </div>

          <button
            onClick={() => setIsOpen(true)}
            className="w-full md:w-auto px-8 py-3.5 bg-primary hover:bg-primary/95 text-white font-bold rounded-xl text-xs transition-all duration-300 shadow-md glow-primary focus:outline-none shrink-0"
          >
            Apply Now
          </button>
        </div>
      </div>

      {/* Careers Form Modal */}
      <AnimatePresence>
        {isOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.6 }}
              exit={{ opacity: 0 }}
              onClick={() => {
                if (!successData) setIsOpen(false);
              }}
              className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm"
            />

            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              className="fixed inset-x-6 md:inset-x-auto md:left-1/2 md:top-1/2 md:-translate-x-1/2 md:-translate-y-1/2 md:w-full md:max-w-md z-50 glass-panel-heavy p-8 rounded-3xl border border-white/10 shadow-2xl overflow-y-auto max-h-[90vh]"
            >
              {/* Close Button */}
              <button
                onClick={() => setIsOpen(false)}
                className="absolute top-4 right-4 p-1.5 rounded-full hover:bg-white/5 text-white/40 hover:text-white transition-colors focus:outline-none"
              >
                <X size={18} />
              </button>

              {!successData ? (
                /* Career Inquiry Form */
                <div className="space-y-6">
                  <div className="text-center space-y-1">
                    <h3 className="heading-font text-2xl font-bold text-white font-serif">Apply For A Role</h3>
                    <p className="text-white/40 text-xs font-semibold uppercase tracking-wider text-primary">
                      Take your career to the next level
                    </p>
                  </div>

                  <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
                    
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

                    {/* Position dropdown */}
                    <div className="space-y-1">
                      <label className="text-[10px] font-bold uppercase tracking-wider text-white/60">Target Position</label>
                      <select
                        {...register("position")}
                        className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-2.5 text-xs text-white focus:outline-none focus:border-primary transition-all appearance-none"
                      >
                        <option value="Sous Chef" className="bg-[#1A1A1A]">Gourmet Sous Chef</option>
                        <option value="Barista" className="bg-[#1A1A1A]">Artisan Barista</option>
                        <option value="Restaurant Manager" className="bg-[#1A1A1A]">Restaurant Manager</option>
                        <option value="Kitchen Helper" className="bg-[#1A1A1A]">Kitchen Line Cook</option>
                        <option value="Server / Host" className="bg-[#1A1A1A]">Hospitality Host / Server</option>
                      </select>
                    </div>

                    {/* Experience Cover Letter */}
                    <div className="space-y-1">
                      <label className="text-[10px] font-bold uppercase tracking-wider text-white/60">Professional Experience Summary</label>
                      <textarea
                        rows={3}
                        placeholder="Detail your past hospitality positions or degrees..."
                        {...register("experience")}
                        className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-2.5 text-xs text-white placeholder-white/35 focus:outline-none focus:border-primary transition-all resize-none"
                      />
                      {errors.experience && (
                        <p className="text-primary text-[10px] font-semibold">{errors.experience.message}</p>
                      )}
                    </div>

                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="w-full py-3 bg-primary hover:bg-primary/95 text-white font-bold rounded-xl text-xs transition-colors focus:outline-none disabled:opacity-50"
                    >
                      {isSubmitting ? "Submitting Application..." : "Submit Job Application"}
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
                    <h3 className="heading-font text-2xl font-bold text-white">Application Received!</h3>
                    <p className="text-white/40 text-xs uppercase tracking-widest font-semibold text-primary">
                      Thank you for applying
                    </p>
                  </div>

                  <p className="text-white/60 text-xs leading-relaxed max-w-sm font-light">
                    We have successfully cataloged your profile for the <strong className="text-white">{successData.position}</strong> position. Our recruiting coordinator will call or email you at <span className="text-accent">{successData.email}</span> in 3-5 business days to arrange interviews.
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

"use client";

import { useState } from "react";
import { Mail, Phone, MapPin, Clock, Send, CheckCircle2, Navigation } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

export default function Contact() {
  const [formData, setFormData] = useState({ name: "", email: "", message: "" });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (formData.name && formData.email && formData.message) {
      setSubmitted(true);
      setFormData({ name: "", email: "", message: "" });
      setTimeout(() => setSubmitted(false), 5000);
    }
  };

  return (
    <section id="contact" className="py-24 bg-[#0F0F0F] relative z-10">
      {/* Decorative glows */}
      <div className="absolute bottom-1/4 left-0 w-80 h-80 bg-primary/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <div className="text-center space-y-4 mb-16">
          <span className="text-primary font-bold text-xs uppercase tracking-widest border-b border-primary/20 pb-1.5 inline-block">
            Connect With Us
          </span>
          <h2 className="heading-font text-3xl md:text-5xl font-bold text-white tracking-tight leading-tight">
            We Would Love To Hear From You
          </h2>
          <p className="text-white/60 text-sm max-w-md mx-auto">
            Have a question about group events, catering contracts, or menus? Drop us a line or visit us.
          </p>
        </div>

        {/* Contact Info & Form Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          
          {/* Left Column: Business Details & Map Placeholder */}
          <div className="lg:col-span-5 space-y-8 flex flex-col justify-between">
            <div className="space-y-6">
              <h3 className="heading-font text-2xl font-bold text-white">Contact Info</h3>
              
              <div className="space-y-5">
                {/* Outlet 1: Downtown Lounge */}
                <div className="p-5 bg-white/5 border border-white/5 rounded-2xl space-y-3 hover:border-primary/20 transition-all">
                  <h4 className="text-primary font-bold text-xs tracking-wider uppercase border-b border-primary/20 pb-1">
                    Downtown Lounge & Cafe (Flagship)
                  </h4>
                  <div className="space-y-2 text-xs">
                    <p className="flex items-center space-x-2.5 text-white/70">
                      <MapPin size={14} className="text-primary shrink-0" />
                      <span>123 Food Street, Downtown City</span>
                    </p>
                    <p className="flex items-center space-x-2.5 text-white/70">
                      <Phone size={14} className="text-primary shrink-0" />
                      <span>+1 (555) 123-4567</span>
                    </p>
                    <p className="flex items-center space-x-2.5 text-white/70">
                      <Clock size={14} className="text-primary shrink-0" />
                      <span>Mon - Sun: 8:00 AM - 11:00 PM</span>
                    </p>
                  </div>
                </div>

                {/* Outlet 2: Highway Express */}
                <div className="p-5 bg-white/5 border border-white/5 rounded-2xl space-y-3 hover:border-accent/20 transition-all">
                  <h4 className="text-accent font-bold text-xs tracking-wider uppercase border-b border-accent/20 pb-1">
                    Highway Express & Drive-Thru
                  </h4>
                  <div className="space-y-2 text-xs">
                    <p className="flex items-center space-x-2.5 text-white/70">
                      <MapPin size={14} className="text-accent shrink-0" />
                      <span>789 Expressway Lane, Bypass Junction</span>
                    </p>
                    <p className="flex items-center space-x-2.5 text-white/70">
                      <Phone size={14} className="text-accent shrink-0" />
                      <span>+1 (555) 987-6543</span>
                    </p>
                    <p className="flex items-center space-x-2.5 text-white/70">
                      <Clock size={14} className="text-accent shrink-0" />
                      <span>Mon - Sun: 6:00 AM - 12:00 AM</span>
                    </p>
                  </div>
                </div>

                {/* Central Support */}
                <div className="flex items-center space-x-2.5 text-xs text-white/50 pl-2">
                  <Mail size={16} className="text-primary shrink-0" />
                  <span>Central Support: <strong className="text-white/80 font-medium">contact@sspfoodcourt.com</strong></span>
                </div>
              </div>
            </div>

            {/* Styled Map Placeholder */}
            <div className="relative h-48 w-full rounded-2xl overflow-hidden border border-white/10 bg-[#151515] p-6 flex flex-col justify-between shadow-lg group">
              {/* Fake abstract cartography lines inside map */}
              <div className="absolute inset-0 opacity-10 bg-[radial-gradient(#fff_1px,transparent_1px)] [background-size:16px_16px] pointer-events-none" />
              <div className="absolute top-1/2 left-1/3 w-24 h-0.5 bg-primary/20 rotate-45 pointer-events-none" />
              <div className="absolute top-1/4 left-2/3 w-32 h-0.5 bg-accent/20 -rotate-12 pointer-events-none" />

              {/* Fake Marker Pin */}
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 flex flex-col items-center">
                <span className="w-8 h-8 rounded-full bg-primary/20 flex items-center justify-center border border-primary animate-ping absolute" />
                <MapPin size={28} className="text-primary fill-primary/20 z-10" />
              </div>

              <div className="z-10 bg-[#0F0F0F]/90 backdrop-blur-sm border border-white/5 p-3 rounded-xl text-left max-w-xs self-start">
                <p className="text-[10px] uppercase font-bold tracking-widest text-[#FFD166]">SSP Food Court</p>
                <p className="text-[9px] text-white/55 mt-0.5">123 Food Street, Downtown</p>
              </div>

              <a
                href="https://maps.google.com"
                target="_blank"
                rel="noopener noreferrer"
                className="z-10 bg-primary hover:bg-primary/95 text-white py-2 px-4 rounded-lg text-xs font-semibold self-end flex items-center space-x-1.5 focus:outline-none transition-colors"
              >
                <Navigation size={12} />
                <span>Get Directions</span>
              </a>
            </div>

          </div>

          {/* Right Column: Contact Message Form */}
          <div className="lg:col-span-7">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              className="glass-panel p-8 md:p-12 rounded-3xl border border-white/10 shadow-2xl relative"
            >
              <form onSubmit={handleSubmit} className="space-y-6">
                
                {/* Name */}
                <div className="space-y-2">
                  <label className="text-xs font-bold uppercase tracking-wider text-white/70 block">
                    Your Name
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    placeholder="Enter your full name"
                    className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3.5 text-sm text-white placeholder-white/35 focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-all"
                  />
                </div>

                {/* Email */}
                <div className="space-y-2">
                  <label className="text-xs font-bold uppercase tracking-wider text-white/70 block">
                    Email Address
                  </label>
                  <input
                    type="email"
                    required
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    placeholder="name@example.com"
                    className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3.5 text-sm text-white placeholder-white/35 focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-all"
                  />
                </div>

                {/* Message */}
                <div className="space-y-2">
                  <label className="text-xs font-bold uppercase tracking-wider text-white/70 block">
                    Your Message
                  </label>
                  <textarea
                    required
                    rows={4}
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    placeholder="Tell us what you're thinking..."
                    className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3.5 text-sm text-white placeholder-white/35 focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-all resize-none"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full py-4 bg-primary hover:bg-primary/95 text-white font-bold rounded-xl transition-all duration-300 shadow-lg glow-primary focus:outline-none flex items-center justify-center space-x-2 hover:-translate-y-0.5"
                >
                  <span>Send Message</span>
                  <Send size={16} />
                </button>

                <AnimatePresence>
                  {submitted && (
                    <motion.div
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0 }}
                      className="p-4 bg-green-500/10 border border-green-500/20 rounded-xl text-green-500 text-xs font-semibold flex items-center space-x-2"
                    >
                      <CheckCircle2 size={16} />
                      <span>Message sent successfully! Our host team will contact you shortly.</span>
                    </motion.div>
                  )}
                </AnimatePresence>

              </form>
            </motion.div>
          </div>

        </div>

      </div>
    </section>
  );
}

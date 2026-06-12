"use client";

import React, { useState } from "react";
import { MapPin, Phone, Clock, Navigation, Wifi, ShieldAlert, Award, Coffee, Car } from "lucide-react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";

interface Branch {
  id: number;
  name: string;
  type: string;
  address: string;
  phone: string;
  hours: string;
  img: string;
  mapUrl: string;
  features: { icon: any; name: string }[];
  color: string;
}

const branches: Branch[] = [
  {
    id: 1,
    name: "Downtown Lounge & Cafe",
    type: "Flagship Lounge",
    address: "123 Food Street, Downtown City",
    phone: "+1 (555) 123-4567",
    hours: "Mon - Sun: 8:00 AM - 11:00 PM",
    img: "https://images.unsplash.com/photo-1550966871-3ed3cdb5ed0c?auto=format&fit=crop&q=80&w=800",
    mapUrl: "https://maps.google.com",
    features: [
      { icon: Car, name: "Valet Parking" },
      { icon: Wifi, name: "High-Speed Wi-Fi" },
      { icon: Coffee, name: "Specialty Cafe Bar" },
      { icon: Award, name: "VIP Dining Area" }
    ],
    color: "border-primary text-primary"
  },
  {
    id: 2,
    name: "Highway Express & Drive-Thru",
    type: "Bypass Junction Outlet",
    address: "789 Expressway Lane, Bypass Junction",
    phone: "+1 (555) 987-6543",
    hours: "Mon - Sun: 6:00 AM - 12:00 AM (Midnight)",
    img: "https://images.unsplash.com/photo-1543007630-9710e4a00a20?auto=format&fit=crop&q=80&w=800",
    mapUrl: "https://maps.google.com",
    features: [
      { icon: Car, name: "Drive-Thru Lane" },
      { icon: Wifi, name: "Free Wi-Fi" },
      { icon: Coffee, name: "Grab & Go Pastries" },
      { icon: ShieldAlert, name: "24/7 Security" }
    ],
    color: "border-accent text-accent"
  }
];

export default function BranchFinder() {
  const [selectedBranchId, setSelectedBranchId] = useState<number>(1);

  const selectedBranch = branches.find((b) => b.id === selectedBranchId) || branches[0];

  return (
    <section id="branches" className="py-24 bg-[#0F0F0F] relative z-10 border-t border-white/5">
      {/* Glow backgrounds */}
      <div className="absolute bottom-1/4 right-0 w-80 h-80 bg-accent/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6">
        
        {/* Header */}
        <div className="text-center space-y-4 mb-16">
          <span className="text-primary font-bold text-xs uppercase tracking-widest border-b border-primary/20 pb-1.5 inline-block">
            Our Outlets
          </span>
          <h2 className="heading-font text-3xl md:text-5xl font-bold text-white tracking-tight leading-tight">
            Flagship Locations & Outlets
          </h2>
          <p className="text-white/60 text-sm max-w-md mx-auto">
            Find your nearest SSP dining space. Switch tabs to view specific operating hours, contact lines, and map navigators.
          </p>
        </div>

        {/* Branch Selector Navigation Tabs */}
        <div className="flex justify-center space-x-4 mb-12">
          {branches.map((b) => {
            const isActive = selectedBranchId === b.id;
            return (
              <button
                key={b.id}
                onClick={() => setSelectedBranchId(b.id)}
                className={`px-6 py-3 rounded-xl text-xs font-semibold uppercase tracking-wider transition-all duration-300 border focus:outline-none ${
                  isActive
                    ? b.id === 1
                      ? "bg-primary border-primary text-white shadow-lg glow-primary/10"
                      : "bg-accent border-accent text-black shadow-lg glow-accent/10"
                    : "bg-white/5 border-white/5 text-white/60 hover:text-white"
                }`}
              >
                {b.name.split(" & ")[0]}
              </button>
            );
          })}
        </div>

        {/* Dynamic Branch Card Layout */}
        <AnimatePresence mode="wait">
          <motion.div
            key={selectedBranchId}
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            transition={{ duration: 0.3 }}
            className="glass-panel rounded-3xl border border-white/10 overflow-hidden shadow-2xl"
          >
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
              
              {/* Left Column: Image Overlay */}
              <div className="lg:col-span-5 relative h-72 lg:h-auto min-h-[320px] bg-neutral-900">
                <Image
                  src={selectedBranch.img}
                  alt={selectedBranch.name}
                  fill
                  className="object-cover"
                  sizes="(max-width: 1024px) 100vw, 40vw"
                />
                {/* Type Tag overlay */}
                <span className="absolute top-6 left-6 bg-[#0F0F0F]/80 backdrop-blur-md text-white border border-white/10 text-[9px] font-bold uppercase tracking-widest px-3 py-1 rounded-full">
                  {selectedBranch.type}
                </span>
              </div>

              {/* Right Column: Branch Details */}
              <div className="lg:col-span-7 p-8 md:p-10 flex flex-col justify-between space-y-8">
                <div className="space-y-6">
                  
                  <div className="space-y-1">
                    <span className="text-[10px] font-bold uppercase tracking-wider text-primary">
                      SSP Outlet Location
                    </span>
                    <h3 className="heading-font text-2xl md:text-3xl font-extrabold text-white">
                      {selectedBranch.name}
                    </h3>
                  </div>

                  {/* Info table list */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
                    <div className="space-y-1">
                      <p className="font-bold text-white/40 uppercase tracking-wider text-[9px]">Address</p>
                      <p className="flex items-center space-x-2 text-white/80">
                        <MapPin size={14} className="text-primary shrink-0" />
                        <span>{selectedBranch.address}</span>
                      </p>
                    </div>

                    <div className="space-y-1">
                      <p className="font-bold text-white/40 uppercase tracking-wider text-[9px]">Direct Dial</p>
                      <p className="flex items-center space-x-2 text-white/80">
                        <Phone size={14} className="text-primary shrink-0" />
                        <span>{selectedBranch.phone}</span>
                      </p>
                    </div>

                    <div className="space-y-1 md:col-span-2">
                      <p className="font-bold text-white/40 uppercase tracking-wider text-[9px]">Operating Hours</p>
                      <p className="flex items-center space-x-2 text-white/80">
                        <Clock size={14} className="text-primary shrink-0" />
                        <span>{selectedBranch.hours}</span>
                      </p>
                    </div>
                  </div>

                  {/* Branch Amenities & Highlights */}
                  <div className="space-y-3">
                    <p className="font-bold text-white/40 uppercase tracking-wider text-[9px]">Outlet Highlights</p>
                    <div className="grid grid-cols-2 gap-3">
                      {selectedBranch.features.map((feat) => {
                        const Icon = feat.icon;
                        return (
                          <div key={feat.name} className="flex items-center space-x-2.5 p-3 bg-white/5 border border-white/5 rounded-xl text-xs text-white/70">
                            <Icon size={14} className="text-primary shrink-0" />
                            <span>{feat.name}</span>
                          </div>
                        );
                      })}
                    </div>
                  </div>

                </div>

                {/* Direct Action Link */}
                <div className="pt-4 border-t border-white/5 flex">
                  <a
                    href={selectedBranch.mapUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-6 py-3 bg-white/5 border border-white/10 hover:bg-primary hover:border-primary hover:text-white text-xs font-semibold rounded-xl flex items-center space-x-2 transition-all focus:outline-none"
                  >
                    <Navigation size={12} />
                    <span>Navigate on Map</span>
                  </a>
                </div>

              </div>

            </div>
          </motion.div>
        </AnimatePresence>

      </div>
    </section>
  );
}

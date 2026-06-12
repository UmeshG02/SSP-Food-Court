"use client";

import { ArrowRight, MapPin, Phone, Mail, Clock } from "lucide-react";
import React, { useState } from "react";

export default function Footer() {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (email.trim()) {
      setSubscribed(true);
      setEmail("");
      setTimeout(() => setSubscribed(false), 5000);
    }
  };

  const handleQuickLink = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    const targetId = href.substring(1);
    const element = document.getElementById(targetId);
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
    <footer id="footer" className="bg-[#0A0A0A] border-t border-white/5 pt-16 pb-8 relative z-10 overflow-hidden">
      {/* Decorative ambient background light */}
      <div className="absolute -bottom-48 -right-48 w-96 h-96 rounded-full bg-primary/10 blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
        {/* Brand Section */}
        <div className="space-y-4">
          <span className="heading-font text-2xl font-bold tracking-wide text-white">
            SSP <span className="text-primary">Food Court</span>
          </span>
          <p className="text-white/60 text-sm leading-relaxed max-w-sm">
            Experience culinary artistry blended with royal hospitality. From clay-oven Tandoori kebabs to aromatic South Indian classics and frothed filter coffee, we serve unforgettable moments.
          </p>
          {/* Social Icons */}
          <div className="flex space-x-3 pt-2">
            {[
              {
                href: "https://facebook.com",
                name: "Facebook",
                svg: (
                  <svg className="w-[18px] h-[18px] fill-current" viewBox="0 0 24 24">
                    <path d="M22 12c0-5.52-4.48-10-10-10S2 6.48 2 12c0 4.84 3.44 8.87 8 9.8V15H8v-3h2V9.5C10 7.57 11.57 6 13.5 6H16v3h-2c-.55 0-1 .45-1 1v2h3v3h-3v6.95c4.56-.93 8-4.96 8-9.75z" />
                  </svg>
                )
              },
              {
                href: "https://instagram.com",
                name: "Instagram",
                svg: (
                  <svg className="w-[18px] h-[18px] stroke-current fill-none stroke-2" viewBox="0 0 24 24" strokeLinecap="round" strokeLinejoin="round">
                    <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
                    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                    <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
                  </svg>
                )
              },
              {
                href: "https://twitter.com",
                name: "X",
                svg: (
                  <svg className="w-[16px] h-[16px] fill-current" viewBox="0 0 24 24">
                    <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
                  </svg>
                )
              },
              {
                href: "https://youtube.com",
                name: "YouTube",
                svg: (
                  <svg className="w-[18px] h-[18px] fill-current" viewBox="0 0 24 24">
                    <path d="M23.498 6.163a3.003 3.003 0 0 0-2.11-2.108C19.53 3.5 12 3.5 12 3.5s-7.53 0-9.388.555A3.003 3.003 0 0 0 .502 6.163C0 8.07 0 12 0 12s0 3.93.502 5.837a3.003 3.003 0 0 0 2.11 2.108C4.47 20.5 12 20.5 12 20.5s7.53 0 9.388-.555a3.003 3.003 0 0 0 2.11-2.108C24 15.93 24 12 24 12s0-3.93-.502-5.837zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
                  </svg>
                )
              }
            ].map((social) => (
              <a
                key={social.name}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 flex items-center justify-center rounded-full bg-white/5 border border-white/10 text-white/80 hover:text-primary hover:border-primary hover:bg-primary/5 transition-all duration-300"
                aria-label={social.name}
              >
                {social.svg}
              </a>
            ))}
          </div>
        </div>

        {/* Quick Links */}
        <div>
          <h3 className="heading-font text-lg font-semibold text-white mb-6 tracking-wider uppercase border-l-2 border-primary pl-3">
            Quick Links
          </h3>
          <ul className="space-y-3">
            {[
              { name: "Home", href: "#home" },
              { name: "About Us", href: "#about" },
              { name: "Digital Menu", href: "#menu" },
              { name: "Table Reservation", href: "#reservation" },
              { name: "Special Offers", href: "#offers" },
              { name: "Contact Info", href: "#contact" }
            ].map((link) => (
              <li key={link.name}>
                <a
                  href={link.href}
                  onClick={(e) => handleQuickLink(e, link.href)}
                  className="text-white/60 hover:text-primary text-sm flex items-center transition-colors group"
                >
                  <span className="w-1.5 h-1.5 rounded-full bg-primary/40 mr-2 group-hover:bg-primary group-hover:scale-125 transition-all" />
                  {link.name}
                </a>
              </li>
            ))}
          </ul>
        </div>

        {/* Contact info details */}
        <div>
          <h3 className="heading-font text-lg font-semibold text-white mb-6 tracking-wider uppercase border-l-2 border-primary pl-3">
            Get In Touch
          </h3>
          <ul className="space-y-4 text-xs">
            <li className="space-y-1">
              <p className="font-bold text-white uppercase tracking-wider text-[10px]">Downtown Lounge (Flagship)</p>
              <div className="flex items-start space-x-2 text-white/60">
                <MapPin size={14} className="text-primary mt-0.5 shrink-0" />
                <span>123 Food Street, Downtown City</span>
              </div>
              <div className="flex items-center space-x-2 text-white/60">
                <Phone size={14} className="text-primary shrink-0" />
                <span>+1 (555) 123-4567</span>
              </div>
            </li>
            <li className="space-y-1 pt-1.5">
              <p className="font-bold text-[#FFD166] uppercase tracking-wider text-[10px]">Highway Express & Drive-Thru</p>
              <div className="flex items-start space-x-2 text-white/60">
                <MapPin size={14} className="text-accent mt-0.5 shrink-0" />
                <span>789 Expressway Lane, Bypass Junction</span>
              </div>
              <div className="flex items-center space-x-2 text-white/60">
                <Phone size={14} className="text-accent shrink-0" />
                <span>+1 (555) 987-6543</span>
              </div>
            </li>
            <li className="flex items-center space-x-2 text-white/60 pt-1.5 border-t border-white/5">
              <Mail size={14} className="text-primary shrink-0" />
              <span>contact@sspfoodcourt.com</span>
            </li>
          </ul>
        </div>

        {/* Newsletter Section */}
        <div>
          <h3 className="heading-font text-lg font-semibold text-white mb-6 tracking-wider uppercase border-l-2 border-primary pl-3">
            Newsletter
          </h3>
          <p className="text-white/60 text-sm leading-relaxed mb-4">
            Subscribe to our newsletter to receive updates on chef specials, seasonal menus, and exclusive discount codes.
          </p>
          <form onSubmit={handleSubscribe} className="space-y-2">
            <div className="relative flex">
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Your email address"
                className="w-full bg-white/5 border border-white/10 rounded-l-lg px-4 py-2.5 text-sm text-white placeholder-white/40 focus:outline-none focus:border-primary/60 focus:ring-1 focus:ring-primary/40 transition-all"
              />
              <button
                type="submit"
                className="bg-primary hover:bg-primary/95 text-white px-4 rounded-r-lg flex items-center justify-center transition-colors focus:outline-none"
                aria-label="Subscribe"
              >
                <ArrowRight size={18} />
              </button>
            </div>
            {subscribed && (
              <p className="text-primary text-xs font-semibold animate-pulse">
                Thank you for subscribing! Keep an eye on your inbox.
              </p>
            )}
          </form>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 border-t border-white/5 pt-8 flex flex-col md:flex-row justify-between items-center text-sm text-white/40">
        <p>© 2026 SSP Food Court. All Rights Reserved.</p>
        <div className="flex space-x-6 mt-4 md:mt-0">
          <a href="#" className="hover:text-primary transition-colors">Privacy Policy</a>
          <a href="#" className="hover:text-primary transition-colors">Terms of Service</a>
          <a href="#" className="hover:text-primary transition-colors">Sitemap</a>
        </div>
      </div>
    </footer>
  );
}

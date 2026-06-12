"use client";

import { useCartStore } from "@/store/cartStore";
import { X, Plus, Minus, Trash2, ShoppingBag, ArrowRight, CheckCircle2 } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";
import { useState } from "react";

export default function CartSidebar() {
  const {
    items,
    isOpen,
    setIsOpen,
    addItem,
    removeItem,
    decrementItem,
    clearCart,
    getSubtotal,
    getTax,
    getTotal
  } = useCartStore();

  const [checkoutStep, setCheckoutStep] = useState<"cart" | "success">("cart");

  const handleCheckout = () => {
    if (items.length === 0) return;
    setCheckoutStep("success");
  };

  const handleCloseSuccess = () => {
    clearCart();
    setCheckoutStep("cart");
    setIsOpen(false);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop Overlay */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.6 }}
            exit={{ opacity: 0 }}
            onClick={() => {
              if (checkoutStep === "cart") setIsOpen(false);
            }}
            className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm"
          />

          {/* Cart Sidebar Panel */}
          <motion.div
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", damping: 25, stiffness: 200 }}
            className="fixed right-0 top-0 bottom-0 z-50 w-full max-w-md bg-[#121212] border-l border-white/5 shadow-2xl flex flex-col"
          >
            {checkoutStep === "cart" ? (
              <>
                {/* Header */}
                <div className="p-6 border-b border-white/5 flex justify-between items-center bg-[#1A1A1A]">
                  <div className="flex items-center space-x-2">
                    <ShoppingBag className="text-primary" size={22} />
                    <h2 className="heading-font text-lg font-bold text-white tracking-wide">
                      Your Order ({items.reduce((sum, i) => sum + i.quantity, 0)})
                    </h2>
                  </div>
                  <button
                    onClick={() => setIsOpen(false)}
                    className="p-1.5 rounded-full hover:bg-white/5 text-white/60 hover:text-white transition-colors"
                  >
                    <X size={20} />
                  </button>
                </div>

                {/* Cart Items list */}
                <div className="flex-1 overflow-y-auto p-6 space-y-4 no-scrollbar">
                  {items.length === 0 ? (
                    <div className="h-full flex flex-col items-center justify-center text-center space-y-4">
                      <div className="p-4 rounded-full bg-white/5 border border-white/10 text-white/40">
                        <ShoppingBag size={40} />
                      </div>
                      <div>
                        <p className="font-bold text-white">Your cart is empty</p>
                        <p className="text-sm text-white/50 mt-1">
                          Add some delicious items from our digital menu to start ordering!
                        </p>
                      </div>
                      <button
                        onClick={() => setIsOpen(false)}
                        className="text-xs font-semibold uppercase tracking-wider text-primary border-b border-primary hover:text-white hover:border-white transition-colors"
                      >
                        Continue Shopping
                      </button>
                    </div>
                  ) : (
                    items.map((item) => (
                      <motion.div
                        key={item.id}
                        layout
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="flex items-center space-x-4 p-3 bg-white/5 border border-white/5 rounded-xl"
                      >
                        <div className="relative h-16 w-16 overflow-hidden rounded-lg bg-neutral-900 flex-shrink-0">
                          <Image
                            src={item.image}
                            alt={item.name}
                            fill
                            className="object-cover"
                            sizes="64px"
                          />
                        </div>
                        <div className="flex-1 min-w-0">
                          <h4 className="font-semibold text-sm text-white truncate">{item.name}</h4>
                          <p className="text-xs text-white/50 capitalize">{item.category}</p>
                          <div className="flex items-center space-x-1 mt-1.5">
                            <button
                              onClick={() => decrementItem(item.id)}
                              className="p-1 rounded bg-white/5 text-white/60 hover:text-white hover:bg-white/10 transition-colors"
                              aria-label="Decrease quantity"
                            >
                              <Minus size={12} />
                            </button>
                            <span className="text-xs px-2.5 font-bold text-white">{item.quantity}</span>
                            <button
                              onClick={() => addItem(item)}
                              className="p-1 rounded bg-white/5 text-white/60 hover:text-white hover:bg-white/10 transition-colors"
                              aria-label="Increase quantity"
                            >
                              <Plus size={12} />
                            </button>
                          </div>
                        </div>
                        <div className="flex flex-col items-end space-y-2">
                          <span className="font-bold text-sm text-accent">
                            ${(item.price * item.quantity).toFixed(2)}
                          </span>
                          <button
                            onClick={() => removeItem(item.id)}
                            className="p-1 text-white/40 hover:text-primary transition-colors"
                            aria-label="Remove item"
                          >
                            <Trash2 size={14} />
                          </button>
                        </div>
                      </motion.div>
                    ))
                  )}
                </div>

                {/* Summary footer */}
                {items.length > 0 && (
                  <div className="p-6 border-t border-white/5 bg-[#161616] space-y-4">
                    <div className="space-y-2 text-sm">
                      <div className="flex justify-between text-white/60">
                        <span>Subtotal</span>
                        <span>${getSubtotal().toFixed(2)}</span>
                      </div>
                      <div className="flex justify-between text-white/60">
                        <span>Sales Tax (8%)</span>
                        <span>${getTax().toFixed(2)}</span>
                      </div>
                      <div className="flex justify-between text-base font-bold text-white pt-2 border-t border-white/5">
                        <span>Total Bill</span>
                        <span className="text-accent">${getTotal().toFixed(2)}</span>
                      </div>
                    </div>

                    <div className="flex gap-3 pt-2">
                      <button
                        onClick={() => setIsOpen(false)}
                        className="flex-1 py-3 px-4 border border-white/10 rounded-xl text-sm font-semibold text-white/80 hover:text-white hover:bg-white/5 transition-colors focus:outline-none"
                      >
                        Add More
                      </button>
                      <button
                        onClick={handleCheckout}
                        className="flex-1 py-3 px-4 bg-primary hover:bg-primary/95 text-white rounded-xl text-sm font-semibold flex items-center justify-center space-x-2 transition-all shadow-md glow-primary hover:shadow-primary/20 focus:outline-none"
                      >
                        <span>Checkout</span>
                        <ArrowRight size={16} />
                      </button>
                    </div>
                  </div>
                )}
              </>
            ) : (
              /* Success Checkout Flow */
              <div className="h-full flex flex-col justify-center items-center p-8 text-center space-y-6">
                <motion.div
                  initial={{ scale: 0.5, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  transition={{ type: "spring", damping: 12 }}
                  className="p-5 rounded-full bg-green-500/10 border border-green-500/20 text-green-500"
                >
                  <CheckCircle2 size={56} className="animate-pulse" />
                </motion.div>
                
                <div className="space-y-2">
                  <h3 className="heading-font text-2xl font-bold text-white">Order Confirmed!</h3>
                  <p className="text-sm text-white/60 leading-relaxed max-w-sm">
                    Your gourmet request has been dispatched to our expert kitchen staff. We are preparing it with fresh ingredients.
                  </p>
                </div>

                <div className="p-4 bg-white/5 border border-white/5 rounded-2xl w-full text-left space-y-2 text-xs">
                  <p className="text-white/40 uppercase tracking-widest font-semibold">Delivery details</p>
                  <p className="text-white/80"><span className="font-semibold text-white">Status:</span> Preparing (Estimated delivery in 25-35 mins)</p>
                  <p className="text-white/80"><span className="font-semibold text-white">Order Reference:</span> #SSP-{Math.floor(1000 + Math.random() * 9000)}</p>
                </div>

                <button
                  onClick={handleCloseSuccess}
                  className="w-full py-3.5 bg-primary hover:bg-primary/95 text-white rounded-xl text-sm font-semibold transition-all focus:outline-none"
                >
                  Back to Food Court
                </button>
              </div>
            )}
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}

"use client";

import React, { useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { X, Plus, Minus, Trash2, ArrowUpRight, CheckCircle2, ShoppingBag } from "lucide-react";
import { useCart } from "./CartProvider";

export default function CartDrawer() {
  const { items, isOpen, closeCart, updateQuantity, removeItem, clearCart, subtotal, totalItems } =
    useCart();
  const [checkoutDone, setCheckoutDone] = useState(false);
  const [orderRef, setOrderRef] = useState<string>("");

  const shipping = subtotal === 0 ? 0 : subtotal >= 120 ? 0 : 12;
  const total = subtotal + shipping;

  const handleCheckout = () => {
    const ref = `NX-${Math.floor(100000 + Math.random() * 900000)}`;
    setOrderRef(ref);
    setCheckoutDone(true);
    clearCart();
  };

  const handleClose = () => {
    setCheckoutDone(false);
    closeCart();
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={handleClose}
            className="fixed inset-0 bg-black/75 backdrop-blur-sm z-[140]"
          />

          <motion.aside
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", stiffness: 260, damping: 30 }}
            aria-label="Shopping bag"
            className="fixed top-0 right-0 h-full w-full max-w-md bg-[#060606] border-l border-white/10 z-[150] flex flex-col text-white shadow-2xl"
          >
            {/* Header */}
            <div className="px-6 py-6 border-b border-white/10 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <ShoppingBag className="w-4 h-4 text-white/70" />
                <span className="text-xs font-bold uppercase tracking-[0.35em]">
                  Acquisition Bag ({totalItems})
                </span>
              </div>
              <button
                onClick={handleClose}
                aria-label="Close bag"
                className="p-2 text-white/50 hover:text-white transition-colors border border-white/10 hover:border-white/30"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Body */}
            <div className="flex-1 overflow-y-auto px-6 py-6">
              {checkoutDone ? (
                <div className="h-full flex flex-col items-center justify-center text-center space-y-6 py-12">
                  <CheckCircle2 className="w-12 h-12 text-emerald-400" />
                  <div className="space-y-2">
                    <p className="text-[10px] uppercase tracking-[0.4em] text-emerald-400">
                      Production Slot Reserved
                    </p>
                    <h3 className="font-audiowide text-2xl uppercase tracking-tight">
                      Order {orderRef}
                    </h3>
                    <p className="text-xs text-white/60 leading-relaxed max-w-xs mx-auto">
                      Your fabrication request is queued in our Core-XY print line. Connect Stripe
                      Checkout here when ready to accept live payments.
                    </p>
                  </div>
                  <Link
                    href="/drops"
                    onClick={handleClose}
                    className="px-6 py-3 bg-white text-black text-[10px] font-bold uppercase tracking-[0.3em] hover:bg-white/90 transition-colors"
                  >
                    Continue Exploring
                  </Link>
                </div>
              ) : items.length === 0 ? (
                <div className="h-full flex flex-col items-center justify-center text-center space-y-6 py-12">
                  <div className="w-14 h-14 border border-white/10 flex items-center justify-center text-white/30">
                    <ShoppingBag className="w-6 h-6" />
                  </div>
                  <div className="space-y-2">
                    <p className="text-xs uppercase tracking-[0.3em] text-white/80">
                      Your bag is empty
                    </p>
                    <p className="text-xs text-white/45 max-w-xs">
                      Explore numbered PC modules, automotive trim, and cyber-wearable artifacts.
                    </p>
                  </div>
                  <Link
                    href="/drops"
                    onClick={handleClose}
                    className="inline-flex items-center gap-2 px-6 py-3 border border-white/20 text-[10px] font-bold uppercase tracking-[0.3em] hover:bg-white hover:text-black transition-all"
                  >
                    Browse Active Drops
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              ) : (
                <ul className="space-y-4">
                  {items.map((item) => (
                    <li
                      key={item.id}
                      className="p-4 border border-white/10 bg-white/[0.02] space-y-3"
                    >
                      <div className="flex items-start justify-between gap-4">
                        <div>
                          <span className="text-[10px] uppercase tracking-[0.3em] text-white/40 block">
                            {item.series}
                          </span>
                          <Link
                            href={`/drops/${item.slug}`}
                            onClick={handleClose}
                            className="font-audiowide text-sm uppercase tracking-tight text-white hover:underline"
                          >
                            {item.name}
                          </Link>
                        </div>
                        <span className="text-sm font-bold text-white">
                          €{(item.price * item.quantity).toFixed(0)}
                        </span>
                      </div>

                      <div className="flex flex-wrap gap-2 text-[10px] uppercase tracking-wider text-white/60">
                        <span className="px-2 py-0.5 border border-white/10 bg-black">
                          {item.material}
                        </span>
                        <span className="px-2 py-0.5 border border-white/10 bg-black">
                          {item.colorway}
                        </span>
                        <span className="px-2 py-0.5 border border-white/10 bg-black text-white/45">
                          {item.leadTime}
                        </span>
                      </div>

                      <div className="flex items-center justify-between pt-2 border-t border-white/5">
                        <div className="flex items-center border border-white/15">
                          <button
                            onClick={() => updateQuantity(item.id, item.quantity - 1)}
                            aria-label={`Decrease quantity of ${item.name}`}
                            className="p-1.5 text-white/70 hover:text-white hover:bg-white/10 transition-colors"
                          >
                            <Minus className="w-3 h-3" />
                          </button>
                          <span className="px-3 text-xs font-mono">{item.quantity}</span>
                          <button
                            onClick={() => updateQuantity(item.id, item.quantity + 1)}
                            aria-label={`Increase quantity of ${item.name}`}
                            className="p-1.5 text-white/70 hover:text-white hover:bg-white/10 transition-colors"
                          >
                            <Plus className="w-3 h-3" />
                          </button>
                        </div>

                        <button
                          onClick={() => removeItem(item.id)}
                          aria-label={`Remove ${item.name}`}
                          className="p-1.5 text-white/40 hover:text-red-400 transition-colors"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </li>
                  ))}
                </ul>
              )}
            </div>

            {/* Footer */}
            {items.length > 0 && !checkoutDone && (
              <div className="px-6 py-6 border-t border-white/10 bg-[#040404] space-y-4">
                <div className="space-y-2 text-xs">
                  <div className="flex justify-between text-white/60">
                    <span className="uppercase tracking-widest">Subtotal</span>
                    <span>€{subtotal.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between text-white/60">
                    <span className="uppercase tracking-widest">EU / Worldwide Courier</span>
                    <span>{shipping === 0 ? "FREE" : `€${shipping.toFixed(2)}`}</span>
                  </div>
                  {subtotal < 120 && (
                    <p className="text-[10px] text-white/40 tracking-wider">
                      Add €{(120 - subtotal).toFixed(0)} more for complimentary tracked shipping.
                    </p>
                  )}
                  <div className="flex justify-between text-sm font-bold pt-2 border-t border-white/10">
                    <span className="uppercase tracking-[0.2em]">Total</span>
                    <span>€{total.toFixed(2)}</span>
                  </div>
                </div>

                <Link
                  href="/checkout"
                  onClick={handleClose}
                  className="font-mono block w-full py-4 text-center bg-white text-black text-[11px] font-bold uppercase tracking-[0.35em] hover:bg-neutral-200 transition-colors cursor-pointer"
                >
                  Proceed to Checkout
                </Link>
                <p className="font-mono text-[10px] text-center text-white/40 tracking-wider">
                  Encrypted Stripe checkout · Cards, Apple Pay &amp; Google Pay.
                </p>
              </div>
            )}
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
}

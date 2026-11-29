"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence, useScroll } from "framer-motion";
import { ShoppingBag } from "lucide-react";
import { useCart } from "./CartProvider";

const LINKS = [
  { name: "Drops", href: "/drops", id: "01" },
  { name: "Archive", href: "/archive", id: "02" },
  { name: "Materials", href: "/materials", id: "03" },
  { name: "Custom_Lab", href: "/custom-lab", id: "04" },
];

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const { scrollY } = useScroll();
  const pathname = usePathname();
  const { toggleCart, totalItems } = useCart();

  useEffect(() => {
    const unsubscribe = scrollY.on("change", (latest) => setIsScrolled(latest > 50));
    return () => unsubscribe();
  }, [scrollY]);

  useEffect(() => {
    setIsOpen(false);
  }, [pathname]);

  return (
    <nav
      aria-label="Primary navigation"
      className="fixed top-0 w-full z-[100] px-3 sm:px-4 py-4 sm:py-6 flex justify-center pointer-events-none"
    >
      <motion.div
        animate={{
          maxWidth: isScrolled ? (isOpen ? "420px" : "780px") : "1200px",
          height: isOpen ? "440px" : "60px",
        }}
        transition={{ type: "spring", stiffness: 160, damping: 26 }}
        className="relative w-full bg-black/60 backdrop-blur-[40px] transform-gpu border border-white/[0.08] rounded-[24px] sm:rounded-[28px] overflow-hidden pointer-events-auto shadow-[0_30px_90px_rgba(0,0,0,0.65)]"
      >
        {/* TOP INTERACTION BAR */}
        <div className="h-[60px] px-4 sm:px-6 md:px-8 flex items-center justify-between relative z-20 gap-3">
          {/* LOGO */}
          <Link
            href="/"
            aria-label="NOXIO Home"
            className="flex items-center group cursor-pointer py-1 shrink-0"
          >
            <div className="relative h-10 sm:h-12 flex items-center">
              <Image
                src="/Noxio_Wordmark.png"
                alt="NOXIO Design & Hardware Lab"
                width={300}
                height={150}
                priority
                className="h-8 sm:h-10 md:h-11 w-auto object-contain opacity-95 group-hover:opacity-100 group-hover:scale-105 transition-all duration-500 drop-shadow-[0_0_15px_rgba(255,255,255,0.25)]"
              />
            </div>
          </Link>

          {/* CENTER LINKS — Always accessible on desktop, compact when scrolled */}
          <div
            className={`hidden md:flex items-center transition-all duration-500 ${
              isScrolled ? "gap-6" : "gap-10"
            }`}
          >
            {LINKS.map((link) => {
              const isActive =
                pathname === link.href || pathname.startsWith(`${link.href}/`);
              return (
                <Link
                  key={link.name}
                  href={link.href}
                  className={`relative font-mono text-[10px] font-medium tracking-[0.28em] uppercase transition-all duration-300 group ${
                    isActive ? "text-white" : "text-white/55 hover:text-white"
                  }`}
                >
                  {link.name}
                  <span
                    className={`absolute -bottom-1 left-1/2 -translate-x-1/2 h-[1px] bg-white transition-all duration-300 ${
                      isActive
                        ? "w-full opacity-100"
                        : "w-0 opacity-0 group-hover:w-full group-hover:opacity-100"
                    }`}
                  />
                </Link>
              );
            })}
          </div>

          {/* RIGHT PANEL: Cart + Mobile Burger */}
          <div className="flex items-center gap-2.5 sm:gap-4 shrink-0">
            <button
              type="button"
              onClick={toggleCart}
              aria-label={`Open acquisition bag (${totalItems} items)`}
              className="relative flex items-center gap-2 px-3 py-2 sm:py-1.5 rounded-full border border-white/15 bg-white/[0.04] hover:border-white/40 hover:bg-white/10 transition-all cursor-pointer"
            >
              <ShoppingBag className="w-3.5 h-3.5 text-white/85" />
              <span className="hidden xs:inline sm:inline font-mono text-[10px] font-bold uppercase tracking-[0.2em] text-white/90">
                Bag
              </span>
              {totalItems > 0 && (
                <span className="min-w-[18px] h-[18px] px-1 rounded-full bg-white text-black text-[10px] font-bold flex items-center justify-center">
                  {totalItems}
                </span>
              )}
            </button>

            <button
              type="button"
              onClick={() => setIsOpen(!isOpen)}
              aria-label={isOpen ? "Close navigation menu" : "Open navigation menu"}
              aria-expanded={isOpen}
              className="md:hidden group flex flex-col gap-1.5 items-end justify-center w-9 h-9 pr-1 pointer-events-auto cursor-pointer"
            >
              <motion.div
                animate={{
                  width: isOpen ? 22 : 18,
                  rotate: isOpen ? 45 : 0,
                  y: isOpen ? 3.5 : 0,
                }}
                className="h-[1px] bg-white"
              />
              <motion.div
                animate={{
                  width: isOpen ? 22 : 12,
                  rotate: isOpen ? -45 : 0,
                  y: isOpen ? -3.5 : 0,
                }}
                className="h-[1px] bg-white"
              />
            </button>
          </div>
        </div>

        {/* EXPANDED MOBILE MENU */}
        <AnimatePresence>
          {isOpen && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="absolute inset-0 pt-24 px-8 flex flex-col gap-10 z-10"
            >
              <div className="flex flex-col gap-6">
                {LINKS.map((link, i) => (
                  <motion.div
                    initial={{ x: -20, opacity: 0 }}
                    animate={{ x: 0, opacity: 1 }}
                    transition={{ delay: i * 0.08, ease: "circOut" }}
                    key={link.name}
                  >
                    <Link
                      href={link.href}
                      onClick={() => setIsOpen(false)}
                      className="group flex items-baseline gap-4 cursor-pointer"
                    >
                      <span className="text-[11px] font-light text-white/35 font-mono italic">
                        {link.id}
                      </span>
                      <span className="text-3xl font-extralight tracking-tighter text-white/70 group-hover:text-white group-hover:pl-3 transition-all duration-500 uppercase">
                        {link.name}
                      </span>
                    </Link>
                  </motion.div>
                ))}
              </div>

              <motion.div
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.3 }}
                className="mt-auto pb-8 pt-6 border-t border-white/10 flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.25em] text-white/45"
              >
                <span>Washington DC / Paris</span>
                <a
                  href="https://www.instagram.com/noxiospace?igsh=MW5tNmE4bHd2dDJmcw=="
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-white/75 hover:text-white transition-colors"
                >
                  Instagram ↗
                </a>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Decorative Top Glow */}
        <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_50%_0%,rgba(255,255,255,0.06),transparent_70%)] pointer-events-none" />
      </motion.div>
    </nav>
  );
};

export default Navbar;

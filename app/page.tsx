"use client";

import React, { useEffect, useState, useRef } from "react";
import { motion, useScroll, useTransform, useSpring } from "framer-motion";
import { Plus } from "lucide-react";
import Footer from "@/app/_components/Footer";
import Showcase from "@/app/_components/Showcase";
import Pricing from "@/app/_components/Pricing";
import Navbar from "@/app/_components/Navbar";
import Philosophy from "@/app/_components/Philosophy";
import { TextHoverEffect } from "@/components/ui/text-hover-effect";

interface UnicornScene {
  paused?: boolean;
  destroy?: () => void;
}

export default function App() {
  const heroRef = useRef<HTMLElement>(null);
  const unicornContainerRef = useRef<HTMLDivElement>(null);
  const scenesRef = useRef<UnicornScene[]>([]);
  const [isLoaded, setIsLoaded] = useState(false);
  const [heroVisible, setHeroVisible] = useState(true);

  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });
  const smoothY = useSpring(scrollYProgress, { stiffness: 90, damping: 30 });

  const heroOpacity = useTransform(smoothY, [0, 0.85], [1, 0]);
  const heroScale = useTransform(smoothY, [0, 0.85], [1, 0.92]);

  // Actually PAUSE Unicorn Studio's internal WebGL loop when hero is scrolled out of view
  useEffect(() => {
    const el = heroRef.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        const visible = entry.isIntersecting;
        setHeroVisible(visible);
        scenesRef.current.forEach((scene) => {
          if (scene && typeof scene === "object") {
            scene.paused = !visible;
          }
        });
      },
      { threshold: 0 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    const win = window as unknown as {
      UnicornStudio?: {
        init: () => Promise<UnicornScene[] | void>;
        destroy: () => void;
      };
    };

    const removeWatermarks = () => {
      const container = unicornContainerRef.current;
      if (!container) return;
      const watermarks = container.querySelectorAll(
        'a[href*="unicorn.studio"], [class*="unicorn-watermark"]'
      );
      watermarks.forEach((el) => el.remove());
    };

    let loadTimer: ReturnType<typeof setTimeout> | undefined;

    const initScene = () => {
      if (win.UnicornStudio) {
        try {
          win.UnicornStudio.destroy();
        } catch { }

        win.UnicornStudio.init().then((scenes) => {
          if (Array.isArray(scenes)) {
            scenesRef.current = scenes;
          }
          removeWatermarks();
          loadTimer = setTimeout(() => {
            removeWatermarks();
            setIsLoaded(true);
            window.dispatchEvent(new Event("resize"));
          }, 350);
        });
      }
    };

    if (!win.UnicornStudio) {
      const script = document.createElement("script");
      script.src =
        "https://cdn.jsdelivr.net/gh/hiunicornstudio/unicornstudio.js@v2.0.0/dist/unicornStudio.umd.js";
      script.async = true;
      script.onload = initScene;
      document.head.appendChild(script);
    } else {
      initScene();
    }

    const target = unicornContainerRef.current;
    const observer = target ? new MutationObserver(removeWatermarks) : null;
    if (target && observer) {
      observer.observe(target, { childList: true, subtree: true });
    }
    const disconnectTimer = setTimeout(() => observer?.disconnect(), 4000);

    return () => {
      if (loadTimer) clearTimeout(loadTimer);
      clearTimeout(disconnectTimer);
      observer?.disconnect();
    };
  }, []);

  return (
    <div className="bg-nox-black text-nox-white antialiased min-h-screen overflow-x-clip">
      <div className="fixed top-0 left-[8%] w-[1px] h-screen bg-gradient-to-b from-white/10 via-transparent to-transparent z-10 pointer-events-none" />
      <div className="fixed top-0 right-[8%] w-[1px] h-screen bg-gradient-to-b from-white/10 via-transparent to-transparent z-10 pointer-events-none" />

      <Navbar />

      {/* Hero */}
      <section
        ref={heroRef}
        className="relative h-screen w-full flex flex-col items-center justify-center overflow-hidden"
      >
        <div
          ref={unicornContainerRef}
          style={{
            opacity: isLoaded ? 0.6 : 0,
            visibility: heroVisible ? "visible" : "hidden",
            transition: "opacity 800ms ease-out",
          }}
          className="absolute inset-0 z-0 flex items-center justify-center pointer-events-none will-change-[opacity]"
        >
          <div
            data-us-project="HADgPBXffTUb142hINWF"
            className="w-full h-full scale-[1.12]"
            style={{
              minWidth: "100vw",
              minHeight: "100vh",
              clipPath: "inset(0 0 80px 0)",
            }}
          />

          {/* WATERMARK MASK */}
          <div
            className="absolute bottom-0 left-0 w-full h-[120px] z-[50]"
            style={{
              backgroundColor: "#020202",
              boxShadow: "0 -30px 50px 10px #020202",
            }}
          />
        </div>

        <motion.div
          style={{ opacity: heroOpacity, scale: heroScale }}
          className="relative z-20 flex flex-col items-center w-full px-4 will-change-transform"
        >
          <div className="mb-8 sm:mb-14">
            <div className="w-10 h-10 sm:w-12 sm:h-12 border border-white/10 rounded-full flex items-center justify-center animate-[spin_15s_linear_infinite]">
              <Plus size={10} className="opacity-25" />
            </div>
          </div>

          <div className="w-full max-w-[92vw] sm:max-w-[640px] h-[10rem] sm:h-[15rem] md:h-[20rem] flex items-center justify-center">
            <TextHoverEffect text="NOXIO" />
          </div>

          <div className="mt-6 sm:mt-10 overflow-hidden px-4">
            <p className="font-mono text-[9px] sm:text-[10px] tracking-[0.35em] sm:tracking-[0.8em] uppercase text-white/50 text-center leading-relaxed">
              Physical Couture &amp; Additive Architecture
            </p>
          </div>
        </motion.div>

        {/* Scroll Index */}
        <div className="absolute bottom-8 sm:bottom-12 flex flex-col items-center gap-3 sm:gap-4 opacity-30 z-[60]">
          <div className="w-[1px] h-9 sm:h-12 bg-gradient-to-b from-white to-transparent" />
          <span className="font-mono text-[9px] tracking-[0.5em] uppercase font-bold">Scroll</span>
        </div>
      </section>

      <Showcase />
      <Philosophy />
      <Pricing />
      <Footer />
    </div>
  );
}

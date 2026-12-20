"use client";

import React, { useEffect, useState, useRef } from "react";
import Link from "next/link";
import { motion, useScroll, useTransform, useSpring } from "framer-motion";
import { ArrowUpRight, Plus } from "lucide-react";
import { TextHoverEffect } from "@/components/ui/text-hover-effect";

interface UnicornScene {
  paused?: boolean;
  destroy?: () => void;
}

export default function HeroSection() {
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
      requestIdleCallback?: (cb: () => void, opts?: { timeout: number }) => number;
      cancelIdleCallback?: (id: number) => void;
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
    let idleId: number | undefined;
    let fallbackTimer: ReturnType<typeof setTimeout> | undefined;

    const initScene = () => {
      if (win.UnicornStudio) {
        try {
          win.UnicornStudio.destroy();
        } catch {}

        win.UnicornStudio.init().then((scenes) => {
          if (Array.isArray(scenes)) {
            scenesRef.current = scenes;
          }
          removeWatermarks();
          loadTimer = setTimeout(() => {
            removeWatermarks();
            setIsLoaded(true);
            window.dispatchEvent(new Event("resize"));
          }, 300);
        });
      }
    };

    const bootUnicorn = () => {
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
    };

    // Defer WebGL boot until browser finishes initial paint & hydration (reduces mobile TBT)
    if (typeof win.requestIdleCallback === "function") {
      idleId = win.requestIdleCallback(bootUnicorn, { timeout: 600 });
    } else {
      fallbackTimer = setTimeout(bootUnicorn, 120);
    }

    const target = unicornContainerRef.current;
    const observer = target ? new MutationObserver(removeWatermarks) : null;
    if (target && observer) {
      observer.observe(target, { childList: true, subtree: true });
    }
    const disconnectTimer = setTimeout(() => observer?.disconnect(), 4000);

    return () => {
      if (idleId !== undefined && typeof win.cancelIdleCallback === "function") {
        win.cancelIdleCallback(idleId);
      }
      if (fallbackTimer) clearTimeout(fallbackTimer);
      if (loadTimer) clearTimeout(loadTimer);
      clearTimeout(disconnectTimer);
      observer?.disconnect();
    };
  }, []);

  return (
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
        <div className="mb-6 sm:mb-10">
          <div className="w-10 h-10 sm:w-12 sm:h-12 border border-white/15 rounded-full flex items-center justify-center animate-[spin_15s_linear_infinite]">
            <Plus size={10} className="opacity-40" />
          </div>
        </div>

        <div className="w-full max-w-[92vw] sm:max-w-[640px] h-[9.5rem] sm:h-[14rem] md:h-[18rem] flex items-center justify-center">
          <TextHoverEffect text="B-RAN" />
        </div>

        <div className="mt-4 sm:mt-6 overflow-hidden px-4">
          <p className="font-mono text-[10px] sm:text-[11px] tracking-[0.35em] sm:tracking-[0.7em] uppercase text-white/65 text-center leading-relaxed">
            Physical Couture &amp; Additive Architecture
          </p>
        </div>

        {/* Above-the-fold conversion CTAs */}
        <div className="mt-8 sm:mt-10 flex flex-wrap items-center justify-center gap-3 sm:gap-4">
          <Link
            href="/drops"
            className="font-mono inline-flex items-center gap-2 px-6 py-3.5 bg-white text-black text-[11px] font-bold uppercase tracking-[0.3em] hover:bg-neutral-200 transition-colors"
          >
            Explore Drops
            <ArrowUpRight className="w-3.5 h-3.5" />
          </Link>
          <Link
            href="/custom-lab"
            className="font-mono inline-flex items-center gap-2 px-6 py-3.5 border border-white/25 bg-black/50 backdrop-blur-sm text-white text-[11px] font-bold uppercase tracking-[0.3em] hover:border-white hover:bg-white/10 transition-colors"
          >
            Custom Lab
          </Link>
        </div>
      </motion.div>

      {/* Scroll Index */}
      <div className="absolute bottom-6 sm:bottom-10 flex flex-col items-center gap-2.5 sm:gap-3 opacity-45 z-[60] pointer-events-none">
        <div className="w-[1px] h-8 sm:h-10 bg-gradient-to-b from-white to-transparent" />
        <span className="font-mono text-[9px] tracking-[0.5em] uppercase font-bold">Scroll</span>
      </div>
    </section>
  );
}

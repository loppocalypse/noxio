"use client";

import React, { useEffect, useRef, useState } from "react";
import { CanvasRevealEffect } from "@/components/ui/canvas-reveal-effect";
import { cn } from "@/lib/utils";

const SPOTLIGHT_COLORS = [
  [59, 130, 246],
  [139, 92, 246],
];

export const CardSpotlight = ({
  children,
  radius = 350,
  color = "#262626",
  className,
  ...props
}: {
  radius?: number;
  color?: string;
  children: React.ReactNode;
} & React.HTMLAttributes<HTMLDivElement>) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const maskRef = useRef<HTMLDivElement>(null);
  const [isHovering, setIsHovering] = useState(false);
  const [isNearViewport, setIsNearViewport] = useState(false);
  const [mobileVisible, setMobileVisible] = useState(false);

  // Pre-warm the WebGL shader once the footer approaches the viewport (0ms hover freeze)
  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsNearViewport(true);
          io.disconnect();
        }
      },
      { rootMargin: "300px" }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  // On touch devices (no hover), gently reveal the particle spotlight when the footer enters view
  useEffect(() => {
    const el = containerRef.current;
    if (!el || typeof window === "undefined") return;
    if (window.matchMedia("(hover: hover)").matches) return;

    const io = new IntersectionObserver(
      ([entry]) => setMobileVisible(entry.isIntersecting),
      { threshold: 0.25 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const isActive = isHovering || mobileVisible;

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const el = containerRef.current;
    const mask = maskRef.current;
    if (!el || !mask) return;
    const { left, top } = el.getBoundingClientRect();
    mask.style.setProperty("--spot-x", `${e.clientX - left}px`);
    mask.style.setProperty("--spot-y", `${e.clientY - top}px`);
  };

  return (
    <div
      ref={containerRef}
      className={cn(
        "group/spotlight p-10 rounded-md relative border border-neutral-800 bg-black dark:border-neutral-800 overflow-hidden",
        className
      )}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setIsHovering(true)}
      onMouseLeave={() => setIsHovering(false)}
      {...props}
    >
      <div
        ref={maskRef}
        className={`pointer-events-none absolute z-0 -inset-px rounded-md transition-opacity duration-500 ${
          isActive ? "opacity-100" : "opacity-0 group-hover/spotlight:opacity-100"
        }`}
        style={{
          backgroundColor: color,
          maskImage: `radial-gradient(${radius}px circle at var(--spot-x, 50%) var(--spot-y, 50%), white, transparent 80%)`,
          WebkitMaskImage: `radial-gradient(${radius}px circle at var(--spot-x, 50%) var(--spot-y, 50%), white, transparent 80%)`,
        }}
      >
        {isNearViewport && (
          <CanvasRevealEffect
            animationSpeed={5}
            containerClassName="bg-transparent absolute inset-0 pointer-events-none"
            colors={SPOTLIGHT_COLORS}
            dotSize={3}
            active={isActive}
          />
        )}
      </div>
      {children}
    </div>
  );
};

"use client";
import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { CanvasRevealEffect } from "@/components/ui/canvas-reveal-effect";

const ZINC_COLORS = [[150, 150, 150]];
const BLUE_COLORS = [[59, 130, 246]];
const EMERALD_COLORS = [[16, 185, 129]];

interface CardProps {
  title: string;
  price1Label: string;
  price1Value: string;
  price2Label: string;
  price2Value: string;
  description: string;
  features: string[];
  badge: string;
  buttonText: string;
  href: string;
  prewarm: boolean;
  containerClassName: string;
  colors: number[][];
}

export default function Pricing() {
  const sectionRef = useRef<HTMLElement>(null);
  const [prewarmStage, setPrewarmStage] = useState(0);

  // Stagger WebGL context pre-warming across idle frames (0 -> 1 -> 2 -> 3) so scrolling never hitches
  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    const timers: ReturnType<typeof setTimeout>[] = [];

    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          io.disconnect();
          timers.push(setTimeout(() => setPrewarmStage(1), 50));
          timers.push(setTimeout(() => setPrewarmStage(2), 300));
          timers.push(setTimeout(() => setPrewarmStage(3), 550));
        }
      },
      { rootMargin: "450px" }
    );
    io.observe(el);
    return () => {
      io.disconnect();
      timers.forEach(clearTimeout);
    };
  }, []);

  return (
    <section ref={sectionRef} className="relative py-20 md:py-40 bg-nox-black cv-auto">
      <div className="max-w-[1500px] mx-auto text-center mb-14 md:mb-24 px-5 sm:px-6">
        <span className="font-mono text-[11px] font-bold text-white/45 uppercase tracking-[0.5em] sm:tracking-[0.7em]">
          Active_Drops
        </span>
        <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-semibold tracking-tight uppercase mt-4 sm:mt-6 text-white leading-tight">
          Limited{" "}
          <span className="serif-italic text-white/65 lowercase font-normal text-4xl sm:text-5xl md:text-6xl">
            Production Series
          </span>
        </h2>
      </div>

      <div className="flex flex-col lg:flex-row items-center justify-center w-full gap-6 md:gap-8 mx-auto px-5 sm:px-8 max-w-[1400px]">
        {/* SERIES_01 */}
        <Card
          title="PC & Interior Modules"
          price1Label="Starting From"
          price1Value="€18"
          price2Label="Lead Time"
          price2Value="48h Dispatch"
          description="Fast-turnaround PC modding hardware and geometric self-watering planters."
          features={[
            "GPU Vertical Braces & Custom Fan Grilles",
            "Self-Watering Smart Planters (Matte / Wood)",
            "Automotive Tuning Gauge Pods & Mounts",
          ]}
          badge="Series_01"
          buttonText="Explore_Series"
          href="/drops?category=pc-modding"
          prewarm={prewarmStage >= 1}
          containerClassName="bg-zinc-900"
          colors={ZINC_COLORS}
        />

        {/* SERIES_02 */}
        <Card
          title="SLA Resin & Tactical"
          price1Label="Starting From"
          price1Value="€55"
          price2Label="Edition"
          price2Value="Raw Kit / Airbrushed"
          description="12K SLA engine models, collector busts, LED masks & PA-CF airsoft kits."
          features={[
            "2JZ / RB26 / V8 Scale Engine Miniatures",
            "Limited SLA Anime & Gaming Busts",
            "LED / El-Wire RP Heist Cyber Masks",
            "PA-CF Tactical Airsoft Polymer Kits",
          ]}
          badge="Series_02"
          buttonText="Acquire_Artifact"
          href="/drops?category=miniatures"
          prewarm={prewarmStage >= 2}
          containerClassName="bg-blue-900"
          colors={BLUE_COLORS}
        />

        {/* BESPOKE */}
        <Card
          title="Custom ITX & CAD Lab"
          price1Label="Project Base"
          price1Value="€185+"
          price2Label="Production"
          price2Value="B2B / 1-of-1"
          description="Scratch-built ITX PC cases, classic car restoration & on-demand fabrication."
          features={[
            "Full Custom ITX Cases (Large-Format FDM)",
            "Rare Classic Car Interior Trim & Gears (ASA)",
            "From Scratch Blender / CAD Engineering",
            "Hand-Painted Pro Finish & Worldwide Courier",
          ]}
          badge="Bespoke"
          buttonText="Initialize_Commission"
          href="/custom-lab"
          prewarm={prewarmStage >= 3}
          containerClassName="bg-emerald-900"
          colors={EMERALD_COLORS}
        />
      </div>
    </section>
  );
}

const Card = ({
  title,
  price1Label,
  price1Value,
  price2Label,
  price2Value,
  description,
  features,
  badge,
  buttonText,
  href,
  prewarm,
  containerClassName,
  colors,
}: CardProps) => {
  const cardRef = useRef<HTMLDivElement>(null);
  const [hovered, setHovered] = useState(false);
  const [mobileInView, setMobileInView] = useState(false);

  // On touch devices (no hover), trigger the particle reveal automatically when the card is focused in view
  useEffect(() => {
    const el = cardRef.current;
    if (!el || typeof window === "undefined") return;
    if (window.matchMedia("(hover: hover)").matches) return;

    const io = new IntersectionObserver(
      ([entry]) => setMobileInView(entry.isIntersecting),
      { threshold: 0.55 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const isActive = hovered || mobileInView;

  return (
    <div
      ref={cardRef}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      className="border border-white/[0.12] group/canvas-card flex items-center justify-center max-w-md w-full mx-auto p-6 sm:p-10 relative min-h-[34rem] md:h-[42rem] bg-[#050505] overflow-hidden"
    >
      <Icon className="absolute h-6 w-6 -top-3 -left-3 text-white/25" />
      <Icon className="absolute h-6 w-6 -bottom-3 -left-3 text-white/25" />
      <Icon className="absolute h-6 w-6 -top-3 -right-3 text-white/25" />
      <Icon className="absolute h-6 w-6 -bottom-3 -right-3 text-white/25" />

      {/* Pre-warmed full-quality GLSL WebGL effect: hover on desktop, scroll-focus on mobile */}
      <div
        className={`h-full w-full absolute inset-0 transition-opacity duration-500 pointer-events-none ${
          isActive ? "opacity-100" : "opacity-0"
        }`}
      >
        {prewarm && (
          <CanvasRevealEffect
            animationSpeed={3}
            containerClassName={containerClassName}
            colors={colors}
            dotSize={2}
            active={isActive}
          />
        )}
      </div>

      <div className="relative z-20 w-full h-full flex flex-col justify-between">
        {/* Top: Title & Badge */}
        <div className="space-y-5">
          <span className="font-mono text-[11px] tracking-[0.4em] uppercase text-white/55 block">
            / {badge}
          </span>
          <h3 className="text-white text-2xl font-display font-semibold uppercase tracking-tight leading-tight">
            {title}
          </h3>
          <p className="font-sans text-xs text-neutral-400 font-normal leading-relaxed">
            {description}
          </p>
          <div className="h-[1px] w-12 bg-white/25 group-hover/canvas-card:w-full transition-all duration-700" />
        </div>

        {/* Middle: Pricing & Features */}
        <div className="space-y-8">
          <div className="flex flex-col gap-4">
            <div>
              <span className="font-mono text-[10px] uppercase tracking-widest text-white/50 block mb-1">
                {price1Label}
              </span>
              <span className="font-display text-4xl font-bold text-white tracking-tight">
                {price1Value}
              </span>
            </div>
            <div>
              <span className="font-mono text-[10px] uppercase tracking-widest text-white/50 block mb-1">
                {price2Label}
              </span>
              <span className="font-mono text-base font-normal text-white/85 tracking-wide">
                {price2Value}
              </span>
            </div>
          </div>

          <ul className="space-y-3 opacity-80 group-hover/canvas-card:opacity-100 transition-opacity duration-500">
            {features.map((f, i) => (
              <li key={i} className="flex items-center gap-3">
                <div className="h-[1px] w-3 bg-white/50 shrink-0" />
                <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-white/85">
                  {f}
                </span>
              </li>
            ))}
          </ul>
        </div>

        {/* Bottom: CTA */}
        <Link
          href={href}
          className="font-mono block w-full py-4 text-center bg-white/10 border border-white/20 text-[11px] font-bold uppercase tracking-[0.35em] text-white hover:bg-white hover:text-black transition-all duration-300"
        >
          {buttonText}
        </Link>
      </div>
    </div>
  );
};

const Icon = ({ className, ...rest }: React.SVGProps<SVGSVGElement>) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    fill="none"
    viewBox="0 0 24 24"
    strokeWidth="1.5"
    stroke="currentColor"
    className={className}
    {...rest}
  >
    <path strokeLinecap="round" strokeLinejoin="round" d="M12 6v12m6-6H6" />
  </svg>
);

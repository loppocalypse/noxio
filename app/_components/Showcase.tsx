"use client";

import React from "react";
import { Box, Lock, Search, Settings, Sparkles, Cpu, UnfoldHorizontal } from "lucide-react";
import { GlowingEffect } from "@/components/ui/glowing-effect";

export default function Showcase() {
  return (
    <section className="relative px-5 sm:px-8 md:px-20 py-20 md:py-32 z-20 border-t border-white/5 bg-nox-black cv-auto">
      <div className="max-w-[1500px] mx-auto">
        <div className="mb-12 md:mb-20 space-y-3 md:space-y-4">
          <span className="font-mono text-[11px] font-bold text-white/65 uppercase tracking-[0.5em] sm:tracking-[0.6em] block">Core_Artifacts</span>
          <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-semibold tracking-tight uppercase leading-tight">Additive Manufacturing <i className="serif-italic text-white/75 lowercase font-normal text-4xl sm:text-5xl md:text-6xl">Framework</i></h2>
        </div>

        <ul className="grid grid-cols-1 grid-rows-none gap-4 md:grid-cols-12 md:grid-rows-3 lg:gap-4 xl:max-h-[38rem] xl:grid-rows-2">
          <GridItem
            area="md:[grid-area:1/1/2/7] xl:[grid-area:1/1/2/5]"
            icon={<UnfoldHorizontal className="h-4 w-4 text-white/70" />}
            title="Bespoke PC Architecture"
            description="We don't produce generic plastic. We engineer custom SFF/ITX chassis mods, structural GPU anti-sag monoliths, and high-airflow fan grilles with sub-millimeter precision."
          />

          <GridItem
            area="md:[grid-area:1/7/2/13] xl:[grid-area:2/1/3/5]"
            icon={<Settings className="h-4 w-4 text-white/70" />}
            title="Automotive Restoration & Trim"
            description="We bridge the gap between classic automotive heritage and modern polymer science using UV-resistant, heat-proof ASA and carbon-reinforced filaments."
          />

          <GridItem
            area="md:[grid-area:2/1/3/7] xl:[grid-area:1/5/3/8]"
            icon={<Cpu className="h-4 w-4 text-white/70" />}
            title="Cyber-Wearable Artifacts"
            description="Limited-edition, sculptural masks and wearable props integrated with El-Wire neon optics and matte carbon finishes. Designed for collectors and digital creators."
          />

          <GridItem
            area="md:[grid-area:2/7/3/13] xl:[grid-area:1/8/2/13]"
            icon={<Sparkles className="h-4 w-4 text-white/70" />}
            title="Monolithic Interior Objects"
            description="Parametric desk setups, geometric lighting diffusers, and self-watering architectural planters finished with zero-layer-line matte precision."
          />

          <GridItem
            area="md:[grid-area:3/1/4/13] xl:[grid-area:2/8/3/13]"
            icon={<Search className="h-4 w-4 text-white/70" />}
            title="On-Demand CAD & Mesh Lab"
            description="From raw Blender geometry to physical reality. We turn bespoke 3D concepts into small-batch production runs with industrial-grade tolerances."
          />
        </ul>
      </div>
    </section>
  );
}

interface GridItemProps {
  area: string;
  icon: React.ReactNode;
  title: string;
  description: React.ReactNode;
}

const GridItem = ({ area, icon, title, description }: GridItemProps) => {
  return (
    <li className={`min-h-[14rem] list-none ${area}`}>
      <div className="relative h-full rounded-2xl border border-white/5 p-2 md:rounded-3xl md:p-3">
        <GlowingEffect
          spread={40}
          glow={true}
          disabled={false}
          proximity={64}
          inactiveZone={0.01}
        />
        <div className="relative flex h-full flex-col justify-between gap-6 overflow-hidden rounded-xl p-6 md:p-6 bg-[#050505]/50 backdrop-blur-sm shadow-[0px_0px_27px_0px_#111111]">
          <div className="relative flex flex-1 flex-col justify-between gap-3">
            <div className="w-fit rounded-lg border border-white/10 p-2 bg-white/5">
              {icon}
            </div>
            <div className="space-y-3">
              <h3 className="font-display text-xl font-semibold tracking-tight text-white uppercase">
                {title}
              </h3>
              <p className="font-sans text-sm text-neutral-400 leading-relaxed">
                {description}
              </p>
            </div>
          </div>
        </div>
      </div>
    </li>
  );
};
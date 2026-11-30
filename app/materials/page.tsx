"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowUpRight, Flame, Shield, Sun } from "lucide-react";
import Navbar from "@/app/_components/Navbar";
import Footer from "@/app/_components/Footer";
import { MATERIAL_SPECS } from "@/lib/catalog";

export default function MaterialsPage() {
  const [selectedCode, setSelectedCode] = useState(MATERIAL_SPECS[0].code);
  const active = MATERIAL_SPECS.find((m) => m.code === selectedCode) ?? MATERIAL_SPECS[0];

  return (
    <div className="bg-nox-black text-nox-white min-h-screen">
      <Navbar />

      <main className="max-w-[1500px] mx-auto px-5 sm:px-6 md:px-12 pt-28 md:pt-36 pb-20 md:pb-28 space-y-12 md:space-y-16">
        <div className="space-y-3 md:space-y-4 pb-8 md:pb-12 border-b border-white/10">
          <span className="font-mono text-[10px] sm:text-[11px] font-bold text-white/50 uppercase tracking-[0.45em] sm:tracking-[0.6em] block">
            Polymer_Matrix / Engineering_Specs
          </span>
          <h1 className="font-display text-3xl sm:text-4xl md:text-6xl font-semibold tracking-tight uppercase">
            Industrial <span className="serif-italic text-white/60 lowercase font-normal">Materials Lab</span>
          </h1>
          <p className="text-sm text-white/60 max-w-2xl leading-relaxed">
            Every artifact is fabricated in climate-controlled Core-XY chambers. Compare thermal
            limits, UV stability, and structural stiffness to select the right polymer for your
            environment.
          </p>
        </div>

        {/* Selector Tabs */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
          {MATERIAL_SPECS.map((mat) => (
            <button
              key={mat.code}
              onClick={() => setSelectedCode(mat.code)}
              className={`p-4 sm:p-5 border text-left transition-all cursor-pointer ${
                selectedCode === mat.code
                  ? "border-white bg-white text-black"
                  : "border-white/15 bg-[#060606] text-white hover:border-white/40"
              }`}
            >
              <span
                className={`font-mono text-[10px] uppercase tracking-[0.25em] block mb-2 ${
                  selectedCode === mat.code ? "text-black/60" : "text-white/45"
                }`}
              >
                {mat.process} · {mat.thermalRating}
              </span>
              <span className="font-display text-base sm:text-lg font-semibold uppercase tracking-tight block">
                {mat.code}
              </span>
            </button>
          ))}
        </div>

        {/* Active Material Breakdown */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 border border-white/15 bg-[#060606] p-8 md:p-12">
          <div className="lg:col-span-6 space-y-6">
            <span className="text-[10px] uppercase tracking-[0.4em] text-white/50 block">
              Selected Polymer Profile
            </span>
            <h2 className="font-audiowide text-3xl uppercase tracking-tight">{active.name}</h2>
            <p className="text-sm text-white/70 leading-relaxed">{active.tagline}</p>

            <div className="grid grid-cols-2 gap-4 pt-4">
              <div className="p-4 border border-white/10 bg-black">
                <span className="text-[10px] uppercase tracking-widest text-white/45 block">
                  Layer Tolerance
                </span>
                <span className="text-base font-bold">{active.layerTolerance}</span>
              </div>
              <div className="p-4 border border-white/10 bg-black">
                <span className="text-[10px] uppercase tracking-widest text-white/45 block">
                  Tensile Strength
                </span>
                <span className="text-base font-bold">{active.tensileStrength}</span>
              </div>
              <div className="p-4 border border-white/10 bg-black">
                <span className="text-[10px] uppercase tracking-widest text-white/45 block">
                  Surface Finish
                </span>
                <span className="text-sm font-bold">{active.finish}</span>
              </div>
              <div className="p-4 border border-white/10 bg-black">
                <span className="text-[10px] uppercase tracking-widest text-white/45 block">
                  UV Rating
                </span>
                <span className="text-sm font-bold">{active.uvResistance}</span>
              </div>
            </div>
          </div>

          <div className="lg:col-span-6 flex flex-col justify-between space-y-8 lg:pl-8 lg:border-l lg:border-white/10">
            <div className="space-y-6">
              <h3 className="text-[11px] font-bold uppercase tracking-[0.35em] text-white/60">
                Performance Telemetry
              </h3>

              <div className="space-y-5">
                {[
                  { label: "Thermal Deflection", icon: Flame, score: active.scoreThermal, val: active.thermalRating },
                  { label: "Structural Stiffness", icon: Shield, score: active.scoreStrength, val: active.tensileStrength },
                  { label: "UV / Outdoor Endurance", icon: Sun, score: active.scoreUV, val: active.uvResistance },
                ].map((metric) => {
                  const Icon = metric.icon;
                  return (
                    <div key={metric.label} className="space-y-2">
                      <div className="flex items-center justify-between text-xs">
                        <span className="flex items-center gap-2 uppercase tracking-wider text-white/80">
                          <Icon className="w-3.5 h-3.5 text-white/60" />
                          {metric.label}
                        </span>
                        <span className="font-mono text-white/60">{metric.val}</span>
                      </div>
                      <div className="h-1.5 w-full bg-white/10 overflow-hidden">
                        <div
                          className="h-full bg-white transition-all duration-500"
                          style={{ width: `${metric.score}%` }}
                        />
                      </div>
                    </div>
                  );
                })}
              </div>

              <div className="pt-4 space-y-3">
                <span className="text-[10px] uppercase tracking-[0.3em] text-white/50 block">
                  Recommended Applications
                </span>
                <div className="flex flex-wrap gap-2">
                  {active.bestFor.map((use) => (
                    <span
                      key={use}
                      className="px-3 py-1.5 border border-white/15 bg-black text-[11px] uppercase tracking-wider text-white/80"
                    >
                      {use}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            <div className="flex flex-wrap gap-3 pt-4 border-t border-white/10">
              <Link
                href="/drops"
                className="inline-flex items-center gap-2 px-6 py-3.5 bg-white text-black text-[11px] font-bold uppercase tracking-[0.3em] hover:bg-neutral-200 transition-colors"
              >
                Shop Artifacts <ArrowUpRight className="w-3.5 h-3.5" />
              </Link>
              <Link
                href="/custom-lab"
                className="inline-flex items-center gap-2 px-6 py-3.5 border border-white/20 text-[11px] font-bold uppercase tracking-[0.3em] text-white hover:border-white transition-colors"
              >
                Request Custom Print
              </Link>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}

"use client";

import React, { useState } from "react";
import Link from "next/link";
import dynamic from "next/dynamic";
import { ArrowLeft, Check, ShieldCheck, Truck, Cpu, ShoppingBag } from "lucide-react";
import type { Product } from "@/lib/catalog";
import { useCart } from "@/app/_components/CartProvider";

const ArtifactViewer3D = dynamic(() => import("@/app/_components/ArtifactViewer3D"), {
  ssr: false,
  loading: () => (
    <div className="w-full h-full min-h-[340px] bg-[#050505] border border-white/10 flex items-center justify-center text-[10px] uppercase tracking-[0.4em] text-white/40">
      Initializing_WebGL_Mesh...
    </div>
  ),
});

export default function ProductDetailClient({ product }: { product: Product }) {
  const [selectedMaterialIdx, setSelectedMaterialIdx] = useState(0);
  const [selectedColorIdx, setSelectedColorIdx] = useState(0);
  const [addedToast, setAddedToast] = useState(false);
  const { addItem } = useCart();

  const material = product.materials[selectedMaterialIdx];
  const colorway = product.colorways[selectedColorIdx];
  const finalPrice = product.basePrice + material.priceDelta;
  const isSoldOut = product.status === "sold-out";

  const handleAddToCart = () => {
    if (isSoldOut) return;
    addItem({
      slug: product.slug,
      name: product.name,
      series: product.series,
      price: finalPrice,
      material: material.code,
      colorway: colorway.name,
      leadTime: product.leadTime,
    });
    setAddedToast(true);
    setTimeout(() => setAddedToast(false), 1800);
  };

  return (
    <main className="max-w-[1500px] mx-auto px-5 sm:px-6 md:px-12 pt-28 md:pt-36 pb-20 md:pb-28">
      {/* Breadcrumb */}
      <div className="mb-6 md:mb-10 flex items-center justify-between gap-4">
        <Link
          href="/drops"
          className="font-mono inline-flex items-center gap-2 text-[11px] sm:text-xs uppercase tracking-[0.25em] text-white/55 hover:text-white transition-colors"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          Back to Drops
        </Link>
        <span className="font-mono text-[10px] uppercase tracking-[0.3em] text-white/40">
          {product.sku} / {product.series}
        </span>
      </div>

      {/* Main Split */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 md:gap-10 items-start">
        {/* Left: Interactive 3D Viewer */}
        <div className="lg:col-span-7 space-y-5 md:space-y-6">
          <div className="h-[320px] sm:h-[420px] md:h-[540px]">
            <ArtifactViewer3D
              meshType={product.meshType}
              colorHex={colorway.hex}
              accentHex={colorway.accentHex}
            />
          </div>

          {/* Technical Spec Grid */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            {product.specs.map((spec) => (
              <div
                key={spec.label}
                className="p-4 border border-white/10 bg-[#060606] space-y-1.5"
              >
                <span className="text-[10px] uppercase tracking-[0.2em] text-white/45 block">
                  {spec.label}
                </span>
                <span className="text-xs font-bold text-white block">{spec.value}</span>
              </div>
            ))}
          </div>

          {product.compatibility && (
            <div className="p-6 border border-white/10 bg-[#060606] space-y-3">
              <h3 className="text-[11px] font-bold uppercase tracking-[0.35em] text-white/60">
                Verified Fitment & Compatibility
              </h3>
              <ul className="space-y-2">
                {product.compatibility.map((c) => (
                  <li key={c} className="flex items-center gap-2.5 text-xs text-white/80">
                    <Check className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                    <span>{c}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>

        {/* Right: Configurator */}
        <div className="lg:col-span-5 border border-white/10 bg-[#060606] p-5 sm:p-8 space-y-7 sm:space-y-8">
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-[11px] uppercase tracking-[0.35em] text-white/50">
                {product.categoryLabel}
              </span>
              {product.editionTotal && (
                <span className="text-[10px] uppercase tracking-[0.25em] px-2.5 py-1 border border-white/15 text-white/75">
                  {isSoldOut
                    ? "Batch 01 Sold Out"
                    : `Edition ${product.editionRemaining} / ${product.editionTotal} Remaining`}
                </span>
              )}
            </div>

            <h1 className="font-audiowide text-3xl uppercase tracking-tight text-white">
              {product.name}
            </h1>

            <div className="flex items-baseline gap-4 pt-2">
              <span className="text-4xl font-bold italic text-white">€{finalPrice}</span>
              <span className="text-xs uppercase tracking-[0.25em] text-white/50">
                {product.leadTime}
              </span>
            </div>

            <p className="text-sm text-white/65 leading-relaxed pt-2">{product.longDesc}</p>
          </div>

          {/* Polymer Selector */}
          <div className="space-y-3 pt-4 border-t border-white/10">
            <div className="flex items-center justify-between">
              <label className="text-[11px] font-bold uppercase tracking-[0.3em] text-white/70">
                01 / Polymer Matrix
              </label>
              <Link
                href="/materials"
                className="text-[10px] uppercase tracking-[0.2em] text-white/50 hover:text-white underline"
              >
                Compare Specs
              </Link>
            </div>

            <div className="space-y-2">
              {product.materials.map((m, idx) => (
                <button
                  key={m.code}
                  type="button"
                  onClick={() => setSelectedMaterialIdx(idx)}
                  className={`w-full p-3.5 border text-left flex items-center justify-between transition-all cursor-pointer ${
                    selectedMaterialIdx === idx
                      ? "border-white bg-white/10 text-white"
                      : "border-white/10 bg-black/50 text-white/60 hover:border-white/30"
                  }`}
                >
                  <div>
                    <span className="text-xs font-bold uppercase tracking-wider block">
                      {m.name}
                    </span>
                    <span className="text-[10px] uppercase tracking-widest text-white/45">
                      Thermal Limit: {m.thermalRating}
                    </span>
                  </div>
                  <span className="text-xs font-mono">
                    {m.priceDelta === 0 ? "Included" : `+€${m.priceDelta}`}
                  </span>
                </button>
              ))}
            </div>
          </div>

          {/* Colorway Selector */}
          <div className="space-y-3 pt-4 border-t border-white/10">
            <div className="flex items-center justify-between">
              <label className="text-[11px] font-bold uppercase tracking-[0.3em] text-white/70">
                02 / Finish & Colorway
              </label>
              <span className="text-xs text-white/80">{colorway.name}</span>
            </div>

            <div className="flex flex-wrap gap-3">
              {product.colorways.map((c, idx) => (
                <button
                  key={c.name}
                  type="button"
                  onClick={() => setSelectedColorIdx(idx)}
                  className={`flex items-center gap-2.5 px-3.5 py-2.5 border transition-all cursor-pointer ${
                    selectedColorIdx === idx
                      ? "border-white bg-white/10 text-white"
                      : "border-white/15 text-white/60 hover:border-white/40"
                  }`}
                >
                  <span
                    className="w-4 h-4 rounded-full border border-white/30"
                    style={{ backgroundColor: c.hex }}
                  />
                  <span className="text-[11px] uppercase tracking-wider">{c.name}</span>
                </button>
              ))}
            </div>
          </div>

          {/* CTA */}
          <div className="space-y-3 pt-4 border-t border-white/10">
            {isSoldOut ? (
              <Link
                href="/archive"
                className="block w-full py-4 text-center border border-white/25 text-xs font-bold uppercase tracking-[0.35em] text-white hover:bg-white hover:text-black transition-all"
              >
                Join Batch 02 Waitlist
              </Link>
            ) : (
              <button
                type="button"
                onClick={handleAddToCart}
                className="w-full py-4 bg-white text-black text-xs font-bold uppercase tracking-[0.35em] hover:bg-neutral-200 transition-colors flex items-center justify-center gap-2 cursor-pointer"
              >
                <ShoppingBag className="w-4 h-4" />
                {addedToast ? "Added to Bag" : `Acquire Artifact — €${finalPrice}`}
              </button>
            )}

            <div className="grid grid-cols-3 gap-2 pt-3 text-[10px] uppercase tracking-wider text-white/50 text-center">
              <div className="flex flex-col items-center gap-1.5 p-2 border border-white/5">
                <Cpu className="w-3.5 h-3.5 text-white/70" />
                <span>0.08mm Tol</span>
              </div>
              <div className="flex flex-col items-center gap-1.5 p-2 border border-white/5">
                <Truck className="w-3.5 h-3.5 text-white/70" />
                <span>Worldwide</span>
              </div>
              <div className="flex flex-col items-center gap-1.5 p-2 border border-white/5">
                <ShieldCheck className="w-3.5 h-3.5 text-white/70" />
                <span>QC Checked</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}

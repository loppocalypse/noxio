"use client";

import React, { Suspense, useMemo, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { ArrowUpRight, Search, SlidersHorizontal, ShoppingBag } from "lucide-react";
import Navbar from "@/app/_components/Navbar";
import Footer from "@/app/_components/Footer";
import { useCart } from "@/app/_components/CartProvider";
import { PRODUCTS, type FabricationProcess, type ProductCategory } from "@/lib/catalog";

const CATEGORIES: { value: "all" | ProductCategory; label: string }[] = [
  { value: "all", label: "All_Drops" },
  { value: "pc-modding", label: "PC_Modding" },
  { value: "automotive", label: "Automotive" },
  { value: "miniatures", label: "SLA_Miniatures" },
  { value: "tactical-wearable", label: "Tactical_&_Masks" },
  { value: "interior", label: "Home_Decor" },
];

const PROCESSES: { value: "all" | FabricationProcess; label: string }[] = [
  { value: "all", label: "All Tech" },
  { value: "FDM", label: "FDM Polymer" },
  { value: "SLA", label: "12K SLA Resin" },
];

function DropsCatalogContent() {
  const searchParams = useSearchParams();
  const initialCat = searchParams.get("category") as "all" | ProductCategory | null;

  const [category, setCategory] = useState<"all" | ProductCategory>(
    initialCat && CATEGORIES.some((c) => c.value === initialCat) ? initialCat : "all"
  );
  const [processFilter, setProcessFilter] = useState<"all" | FabricationProcess>("all");
  const [query, setQuery] = useState("");
  const { addItem } = useCart();

  const filtered = useMemo(() => {
    return PRODUCTS.filter((p) => {
      if (category !== "all" && p.category !== category) return false;
      if (processFilter !== "all" && p.process !== processFilter) return false;
      if (query.trim()) {
        const q = query.toLowerCase();
        return (
          p.name.toLowerCase().includes(q) ||
          p.sku.toLowerCase().includes(q) ||
          p.shortDesc.toLowerCase().includes(q) ||
          p.categoryLabel.toLowerCase().includes(q) ||
          p.process.toLowerCase().includes(q)
        );
      }
      return true;
    });
  }, [category, processFilter, query]);

  return (
    <main className="max-w-[1500px] mx-auto px-5 sm:px-6 md:px-12 pt-28 md:pt-36 pb-20 md:pb-28">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 md:gap-8 pb-8 md:pb-12 border-b border-white/10">
        <div className="space-y-3 md:space-y-4">
          <span className="font-mono text-[10px] sm:text-[11px] font-bold text-white/50 uppercase tracking-[0.45em] sm:tracking-[0.6em] block">
            Marketplace / Active_Drops
          </span>
          <h1 className="font-display text-3xl sm:text-4xl md:text-6xl font-semibold tracking-tight uppercase">
            Numbered{" "}
            <span className="serif-italic text-white/60 lowercase font-normal">Production</span>
          </h1>
          <p className="text-sm text-white/60 max-w-xl leading-relaxed">
            FDM industrial polymers &amp; 12K SLA resin collector pieces fabricated on demand.
            Configure polymer, raw kit vs. studio hand-painted finish, and inspect live 3D geometry.
          </p>
        </div>

        {/* Search */}
        <div className="relative w-full md:w-80">
          <Search className="w-4 h-4 text-white/40 absolute left-4 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search 2JZ, ITX, ASA, Resin..."
            className="w-full bg-white/[0.03] border border-white/15 pl-11 pr-4 py-3 text-xs text-white placeholder:text-white/35 focus:outline-none focus:border-white/50 transition-colors"
          />
        </div>
      </div>

      {/* Filters */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-5 py-6 md:py-8 border-b border-white/5">
        <div className="flex flex-wrap gap-2">
          {CATEGORIES.map((c) => {
            const count =
              c.value === "all"
                ? PRODUCTS.length
                : PRODUCTS.filter((p) => p.category === c.value).length;
            return (
              <button
                key={c.value}
                onClick={() => setCategory(c.value)}
                className={`font-mono px-3.5 py-2 text-[10px] sm:text-[11px] uppercase tracking-[0.2em] border transition-all cursor-pointer ${
                  category === c.value
                    ? "bg-white text-black border-white font-bold"
                    : "bg-transparent text-white/60 border-white/15 hover:border-white/40 hover:text-white"
                }`}
              >
                {c.label} <span className="opacity-60">({count})</span>
              </button>
            );
          })}
        </div>

        <div className="flex items-center gap-3">
          <SlidersHorizontal className="w-3.5 h-3.5 text-white/40 shrink-0" />
          <div className="flex flex-wrap gap-2">
            {PROCESSES.map((p) => (
              <button
                key={p.value}
                onClick={() => setProcessFilter(p.value)}
                className={`font-mono px-3 py-1.5 text-[10px] uppercase tracking-[0.2em] border transition-colors cursor-pointer ${
                  processFilter === p.value
                    ? "border-white/70 text-white bg-white/10"
                    : "border-white/10 text-white/45 hover:text-white/80"
                }`}
              >
                {p.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Product Grid */}
      {filtered.length === 0 ? (
        <div className="py-24 text-center space-y-4">
          <p className="font-mono text-sm uppercase tracking-[0.3em] text-white/60">
            No artifacts match your filter.
          </p>
          <button
            onClick={() => {
              setCategory("all");
              setProcessFilter("all");
              setQuery("");
            }}
            className="font-mono px-6 py-2.5 border border-white/20 text-xs uppercase tracking-[0.25em] hover:bg-white hover:text-black transition-colors cursor-pointer"
          >
            Reset Filters
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mt-10">
          {filtered.map((product) => {
            const isSoldOut = product.status === "sold-out";
            const defaultMat = product.materials[0];
            const defaultColor = product.colorways[0];
            const maxTierDelta = product.finishTiers
              ? Math.max(...product.finishTiers.map((t) => t.priceDelta))
              : 0;

            return (
              <article
                key={product.slug}
                className="group border border-white/10 bg-[#060606] hover:border-white/30 transition-all flex flex-col justify-between"
              >
                {/* Visual Top */}
                <Link
                  href={`/drops/${product.slug}`}
                  className="block relative p-6 border-b border-white/10 bg-gradient-to-b from-white/[0.04] to-transparent overflow-hidden"
                >
                  <div className="flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.22em] mb-10 gap-2">
                    <div className="flex items-center gap-2">
                      <span className="text-white/50">{product.sku}</span>
                      <span
                        className={`px-2 py-0.5 border ${
                          product.process === "SLA"
                            ? "border-violet-400/40 text-violet-300 bg-violet-500/10"
                            : "border-white/20 text-white/70 bg-white/5"
                        }`}
                      >
                        {product.process}
                      </span>
                    </div>
                    <span
                      className={`px-2.5 py-1 border ${
                        isSoldOut
                          ? "border-red-500/40 text-red-400 bg-red-500/10"
                          : product.status === "in-stock"
                          ? "border-emerald-500/40 text-emerald-400 bg-emerald-500/10"
                          : "border-blue-500/40 text-blue-300 bg-blue-500/10"
                      }`}
                    >
                      {isSoldOut
                        ? "Sold Out"
                        : product.status === "in-stock"
                        ? product.leadTime
                        : "Made-to-Order"}
                    </span>
                  </div>

                  {/* Stylized Geometric Blueprint Preview */}
                  <div className="h-36 flex items-center justify-center relative">
                    <div
                      className="w-24 h-24 border border-white/20 rotate-45 group-hover:rotate-90 transition-transform duration-700 flex items-center justify-center"
                      style={{
                        boxShadow: `0 0 40px ${defaultColor.accentHex ?? "#ffffff"}22`,
                      }}
                    >
                      <div
                        className="w-12 h-12 border border-white/40 -rotate-45"
                        style={{ backgroundColor: defaultColor.hex }}
                      />
                    </div>
                    <span className="font-mono absolute bottom-0 right-0 text-[10px] uppercase tracking-[0.22em] text-white/45 group-hover:text-white flex items-center gap-1 transition-colors">
                      Inspect 3D <ArrowUpRight className="w-3.5 h-3.5" />
                    </span>
                  </div>
                </Link>

                {/* Info */}
                <div className="p-6 flex-1 flex flex-col justify-between space-y-6">
                  <div className="space-y-3">
                    <div className="flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.25em] text-white/45">
                      <span>{product.categoryLabel}</span>
                      {product.finishTiers && (
                        <span className="text-white/65">Kit / Pro Finish</span>
                      )}
                    </div>

                    <Link href={`/drops/${product.slug}`} className="block">
                      <h2 className="font-display text-lg font-semibold uppercase tracking-tight text-white group-hover:text-white/90">
                        {product.name}
                      </h2>
                    </Link>

                    <p className="text-xs text-white/60 leading-relaxed">
                      {product.shortDesc}
                    </p>
                  </div>

                  <div className="space-y-4 pt-4 border-t border-white/10">
                    <div className="flex items-baseline justify-between">
                      <div>
                        <span className="font-mono text-[10px] uppercase tracking-widest text-white/45 block">
                          {maxTierDelta > 0 ? "Kit → Pro Range" : "Starting From"}
                        </span>
                        <span className="font-display text-2xl font-bold text-white">
                          €{product.basePrice}
                          {maxTierDelta > 0 && (
                            <span className="text-sm font-normal text-white/55">
                              {" "}
                              – €{product.basePrice + maxTierDelta}
                            </span>
                          )}
                        </span>
                      </div>
                      <div className="flex items-center gap-1.5">
                        {product.colorways.map((c) => (
                          <span
                            key={c.name}
                            title={c.name}
                            className="w-3.5 h-3.5 rounded-full border border-white/30"
                            style={{ backgroundColor: c.hex }}
                          />
                        ))}
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-2">
                      <Link
                        href={`/drops/${product.slug}`}
                        className="font-mono py-3 text-center border border-white/15 text-[10px] font-bold uppercase tracking-[0.22em] text-white/80 hover:border-white hover:text-white transition-colors"
                      >
                        Configure
                      </Link>
                      <button
                        disabled={isSoldOut}
                        onClick={() =>
                          addItem({
                            slug: product.slug,
                            name: product.name,
                            series: product.series,
                            price: product.basePrice + defaultMat.priceDelta,
                            material: defaultMat.code,
                            colorway: defaultColor.name,
                            leadTime: product.leadTime,
                          })
                        }
                        className={`font-mono py-3 flex items-center justify-center gap-1.5 text-[10px] font-bold uppercase tracking-[0.22em] transition-colors ${
                          isSoldOut
                            ? "bg-white/5 text-white/30 border border-white/10 cursor-not-allowed"
                            : "bg-white text-black hover:bg-neutral-200 cursor-pointer"
                        }`}
                      >
                        <ShoppingBag className="w-3.5 h-3.5" />
                        {isSoldOut ? "Archived" : "Quick Add"}
                      </button>
                    </div>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      )}
    </main>
  );
}

export default function DropsPage() {
  return (
    <div className="bg-nox-black text-nox-white min-h-screen">
      <Navbar />
      <Suspense
        fallback={
          <div className="min-h-screen flex items-center justify-center font-mono text-xs uppercase tracking-[0.4em] text-white/50">
            Loading_Drops...
          </div>
        }
      >
        <DropsCatalogContent />
      </Suspense>
      <Footer />
    </div>
  );
}

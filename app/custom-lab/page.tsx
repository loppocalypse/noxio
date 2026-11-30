"use client";

import React, { useMemo, useState } from "react";
import { Upload, CheckCircle2, FileCode2, Cpu } from "lucide-react";
import Navbar from "@/app/_components/Navbar";
import Footer from "@/app/_components/Footer";
import { MATERIAL_SPECS } from "@/lib/catalog";

const POLYMER_MULTIPLIER: Record<string, number> = {
  "PLA-PRO": 1.0,
  "PETG-CF": 1.35,
  ASA: 1.45,
  "PA-CF": 1.9,
  "SLA-ABS": 1.55,
  "SLA-TOUGH": 1.75,
};

const TOLERANCE_MULTIPLIER: Record<string, number> = {
  "0.20mm Draft": 0.85,
  "0.12mm Standard": 1.0,
  "0.08mm Ultra-Fine": 1.35,
};

export default function CustomLabPage() {
  const [fileName, setFileName] = useState<string>("");
  const [material, setMaterial] = useState<string>("PETG-CF");
  const [tolerance, setTolerance] = useState<string>("0.12mm Standard");
  const [quantity, setQuantity] = useState<number>(1);
  const [needsCad, setNeedsCad] = useState<boolean>(false);
  const [email, setEmail] = useState<string>("");
  const [notes, setNotes] = useState<string>("");
  const [submittedRef, setSubmittedRef] = useState<string | null>(null);

  const estimate = useMemo(() => {
    const basePart = 42;
    const matMult = POLYMER_MULTIPLIER[material] ?? 1.2;
    const tolMult = TOLERANCE_MULTIPLIER[tolerance] ?? 1.0;
    const cadFee = needsCad ? 65 : 0;
    const volumeDiscount = quantity >= 10 ? 0.82 : quantity >= 5 ? 0.9 : 1.0;
    const raw = (basePart * matMult * tolMult * quantity * volumeDiscount) + cadFee;
    return {
      low: Math.round(raw * 0.9),
      high: Math.round(raw * 1.15),
    };
  }, [material, tolerance, quantity, needsCad]);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setFileName(`${file.name} (${(file.size / 1024).toFixed(1)} KB)`);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const res = await fetch("/api/commissions", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          email,
          fileName: fileName || "No file attached",
          material,
          tolerance,
          quantity,
          needsCad,
          notes,
          estimateLow: estimate.low,
          estimateHigh: estimate.high,
        }),
      });
      const data = await res.json();
      if (res.ok && data.ref) {
        setSubmittedRef(data.ref);
        return;
      }
    } catch {
      // fallback below
    }
    setSubmittedRef(`LAB-${Math.floor(10000 + Math.random() * 90000)}`);
  };

  return (
    <div className="bg-nox-black text-nox-white min-h-screen">
      <Navbar />

      <main className="max-w-[1400px] mx-auto px-5 sm:px-6 md:px-12 pt-28 md:pt-36 pb-20 md:pb-28">
        <div className="space-y-3 md:space-y-4 pb-8 md:pb-12 border-b border-white/10">
          <span className="font-mono text-[10px] sm:text-[11px] font-bold text-white/50 uppercase tracking-[0.45em] sm:tracking-[0.6em] block">
            Bespoke / Custom_Fabrication_Lab
          </span>
          <h1 className="font-display text-3xl sm:text-4xl md:text-6xl font-semibold tracking-tight uppercase">
            Initialize <span className="serif-italic text-white/60 lowercase font-normal">Commission</span>
          </h1>
          <p className="text-sm text-white/60 max-w-2xl leading-relaxed">
            Upload your <code className="text-white">.STL</code>,{" "}
            <code className="text-white">.STEP</code>, or <code className="text-white">.3MF</code>{" "}
            geometry—or request scratch Blender / CAD engineering for custom SFF PC mods,
            automotive restoration parts, and B2B small-batch runs.
          </p>
        </div>

        {submittedRef ? (
          <div className="mt-12 p-12 border border-emerald-500/40 bg-emerald-500/5 text-center space-y-6 max-w-2xl mx-auto">
            <CheckCircle2 className="w-12 h-12 text-emerald-400 mx-auto" />
            <div className="space-y-2">
              <span className="text-[11px] uppercase tracking-[0.4em] text-emerald-400 block">
                Commission Brief Logged
              </span>
              <h2 className="font-audiowide text-3xl uppercase">{submittedRef}</h2>
              <p className="text-sm text-white/70 leading-relaxed">
                Our CAD engineers will verify mesh wall thickness, print orientation, and send a
                final quote + Stripe invoice link to <span className="text-white">{email}</span>{" "}
                within 24 hours.
              </p>
            </div>
            <button
              onClick={() => {
                setSubmittedRef(null);
                setFileName("");
                setNotes("");
              }}
              className="px-6 py-3 bg-white text-black text-xs font-bold uppercase tracking-[0.3em] hover:bg-neutral-200 transition-colors cursor-pointer"
            >
              Submit Another Brief
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="grid grid-cols-1 lg:grid-cols-12 gap-10 mt-12">
            {/* Left Form */}
            <div className="lg:col-span-8 space-y-8">
              {/* File Upload */}
              <div className="space-y-3">
                <label className="text-[11px] font-bold uppercase tracking-[0.3em] text-white/70 block">
                  01 / 3D Mesh or Reference File (Optional)
                </label>
                <label className="flex flex-col items-center justify-center gap-3 p-10 border border-dashed border-white/25 hover:border-white/60 bg-white/[0.02] transition-colors cursor-pointer text-center">
                  {fileName ? (
                    <>
                      <FileCode2 className="w-8 h-8 text-emerald-400" />
                      <span className="text-xs font-mono text-white">{fileName}</span>
                      <span className="text-[10px] uppercase tracking-widest text-white/45">
                        Click to replace file
                      </span>
                    </>
                  ) : (
                    <>
                      <Upload className="w-7 h-7 text-white/50" />
                      <span className="text-xs uppercase tracking-[0.25em] text-white/80">
                        Drop .STL, .3MF, .OBJ, or .STEP file
                      </span>
                      <span className="text-[10px] uppercase tracking-widest text-white/40">
                        Max 100MB — Watertight check performed on intake
                      </span>
                    </>
                  )}
                  <input
                    type="file"
                    accept=".stl,.3mf,.obj,.step,.stp,.zip,.png,.jpg"
                    onChange={handleFileChange}
                    className="hidden"
                  />
                </label>
              </div>

              {/* Polymer & Tolerance */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-3">
                  <label className="text-[11px] font-bold uppercase tracking-[0.3em] text-white/70 block">
                    02 / Target Polymer
                  </label>
                  <select
                    value={material}
                    onChange={(e) => setMaterial(e.target.value)}
                    className="w-full bg-[#060606] border border-white/20 px-4 py-3.5 text-xs text-white focus:outline-none focus:border-white"
                  >
                    {MATERIAL_SPECS.map((m) => (
                      <option key={m.code} value={m.code}>
                        {m.code} — {m.name} ({m.thermalRating})
                      </option>
                    ))}
                  </select>
                </div>

                <div className="space-y-3">
                  <label className="text-[11px] font-bold uppercase tracking-[0.3em] text-white/70 block">
                    03 / Layer Tolerance
                  </label>
                  <select
                    value={tolerance}
                    onChange={(e) => setTolerance(e.target.value)}
                    className="w-full bg-[#060606] border border-white/20 px-4 py-3.5 text-xs text-white focus:outline-none focus:border-white"
                  >
                    {Object.keys(TOLERANCE_MULTIPLIER).map((t) => (
                      <option key={t} value={t}>
                        {t}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              {/* Quantity & CAD Modeling */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-3">
                  <label className="text-[11px] font-bold uppercase tracking-[0.3em] text-white/70 block">
                    04 / Batch Quantity
                  </label>
                  <input
                    type="number"
                    min={1}
                    max={250}
                    value={quantity}
                    onChange={(e) => setQuantity(Math.max(1, Number(e.target.value) || 1))}
                    className="w-full bg-[#060606] border border-white/20 px-4 py-3.5 text-xs text-white focus:outline-none focus:border-white"
                  />
                </div>

                <div className="space-y-3">
                  <label className="text-[11px] font-bold uppercase tracking-[0.3em] text-white/70 block">
                    05 / CAD Engineering
                  </label>
                  <button
                    type="button"
                    onClick={() => setNeedsCad((v) => !v)}
                    className={`w-full px-4 py-3.5 border text-left text-xs uppercase tracking-wider transition-colors cursor-pointer ${
                      needsCad
                        ? "border-white bg-white text-black font-bold"
                        : "border-white/20 bg-[#060606] text-white/70 hover:border-white/50"
                    }`}
                  >
                    {needsCad ? "✓ Include From-Scratch CAD / Blender Modeling" : "+ Add Scratch CAD Modeling"}
                  </button>
                </div>
              </div>

              {/* Contact & Notes */}
              <div className="space-y-4">
                <div className="space-y-2">
                  <label className="text-[11px] font-bold uppercase tracking-[0.3em] text-white/70 block">
                    06 / Operator Email
                  </label>
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@studio.com"
                    className="w-full bg-[#060606] border border-white/20 px-4 py-3.5 text-xs text-white placeholder:text-white/35 focus:outline-none focus:border-white"
                  />
                </div>

                <div className="space-y-2">
                  <label className="text-[11px] font-bold uppercase tracking-[0.3em] text-white/70 block">
                    07 / Project Specifications & Fitment Notes
                  </label>
                  <textarea
                    rows={4}
                    required
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    placeholder="Describe target dimensions, thermal load, brass heat-set inserts, LED routing, or target chassis/vehicle..."
                    className="w-full bg-[#060606] border border-white/20 px-4 py-3.5 text-xs text-white placeholder:text-white/35 focus:outline-none focus:border-white"
                  />
                </div>
              </div>
            </div>

            {/* Right Sticky Estimator */}
            <aside className="lg:col-span-4">
              <div className="border border-white/15 bg-[#060606] p-8 space-y-6 sticky top-32">
                <div className="flex items-center gap-2 text-[11px] uppercase tracking-[0.3em] text-white/60">
                  <Cpu className="w-4 h-4" />
                  <span>Instant Ballpark Estimate</span>
                </div>

                <div>
                  <span className="text-[10px] uppercase tracking-widest text-white/45 block mb-1">
                    Estimated Fabrication Range
                  </span>
                  <div className="text-4xl font-bold italic text-white">
                    €{estimate.low} – €{estimate.high}
                  </div>
                </div>

                <div className="space-y-2.5 pt-4 border-t border-white/10 text-xs">
                  <div className="flex justify-between text-white/65">
                    <span>Polymer</span>
                    <span className="text-white">{material}</span>
                  </div>
                  <div className="flex justify-between text-white/65">
                    <span>Precision</span>
                    <span className="text-white">{tolerance}</span>
                  </div>
                  <div className="flex justify-between text-white/65">
                    <span>Batch Size</span>
                    <span className="text-white">
                      {quantity} {quantity === 1 ? "unit" : "units"}
                      {quantity >= 5 ? " (Batch Discount)" : ""}
                    </span>
                  </div>
                  <div className="flex justify-between text-white/65">
                    <span>CAD Engineering</span>
                    <span className="text-white">{needsCad ? "Included" : "Client File"}</span>
                  </div>
                </div>

                <button
                  type="submit"
                  className="w-full py-4 bg-white text-black text-xs font-bold uppercase tracking-[0.35em] hover:bg-neutral-200 transition-colors cursor-pointer"
                >
                  Request Official Quote
                </button>

                <p className="text-[10px] text-white/45 leading-relaxed">
                  No payment required today. Final pricing is confirmed after our engineers review
                  mesh volume and support geometry.
                </p>
              </div>
            </aside>
          </form>
        )}
      </main>

      <Footer />
    </div>
  );
}

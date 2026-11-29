"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Bell, CheckCircle2, ArrowUpRight } from "lucide-react";
import Navbar from "@/app/_components/Navbar";
import Footer from "@/app/_components/Footer";
import { PRODUCTS } from "@/lib/catalog";

const ARCHIVED_EXTRA = [
  {
    sku: "NX-ARC-01",
    name: "ZERO-G ITX Cantilever Stand",
    batch: "Batch 01 — 20/20 Claimed",
    material: "PA-CF Nylon",
    year: "2026 Q1",
    desc: "Single-piece angled desktop riser engineered for FormD T1 & Terra builds.",
  },
  {
    sku: "NX-ARC-02",
    name: "E36 M-Tech Air Duct Intake Pair",
    batch: "Batch 01 — 30/30 Claimed",
    material: "Automotive ASA",
    year: "2026 Q2",
    desc: "Direct fog-light replacement brake cooling ducts printed in UV-stable ASA.",
  },
];

export default function ArchivePage() {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const soldOutCatalog = PRODUCTS.filter((p) => p.status === "sold-out");

  const handleWaitlist = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    setSubmitted(true);
    setEmail("");
  };

  return (
    <div className="bg-nox-black text-nox-white min-h-screen">
      <Navbar />

      <main className="max-w-[1500px] mx-auto px-5 sm:px-6 md:px-12 pt-28 md:pt-36 pb-20 md:pb-28 space-y-12 md:space-y-16">
        <div className="space-y-3 md:space-y-4 pb-8 md:pb-12 border-b border-white/10">
          <span className="font-mono text-[10px] sm:text-[11px] font-bold text-white/50 uppercase tracking-[0.45em] sm:tracking-[0.6em] block">
            Archive / Past_Editions
          </span>
          <h1 className="font-display text-3xl sm:text-4xl md:text-6xl font-semibold tracking-tight uppercase">
            Vaulted <span className="serif-italic text-white/60 lowercase font-normal">Production Runs</span>
          </h1>
          <p className="text-sm text-white/60 max-w-xl leading-relaxed">
            Every numbered NOXIO series is produced in strict small batches. Join the restock alert
            protocol to get 24-hour early access when a vaulted mold returns for Batch 02.
          </p>
        </div>

        {/* Archived Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {soldOutCatalog.map((item) => (
            <div
              key={item.slug}
              className="p-8 border border-white/10 bg-[#060606] flex flex-col justify-between space-y-6"
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between text-[10px] uppercase tracking-[0.3em]">
                  <span className="text-white/45">{item.sku}</span>
                  <span className="px-2 py-0.5 border border-red-500/40 text-red-400">
                    Sold Out
                  </span>
                </div>
                <h2 className="font-audiowide text-xl uppercase tracking-tight">{item.name}</h2>
                <p className="text-xs text-white/60 leading-relaxed">{item.shortDesc}</p>
              </div>
              <div className="pt-4 border-t border-white/10 flex items-center justify-between">
                <span className="text-[10px] uppercase tracking-[0.25em] text-white/45">
                  {item.editionTotal} Units Fabricated
                </span>
                <Link
                  href={`/drops/${item.slug}`}
                  className="inline-flex items-center gap-1 text-[10px] uppercase tracking-[0.25em] text-white hover:underline"
                >
                  Inspect 3D <ArrowUpRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>
          ))}

          {ARCHIVED_EXTRA.map((item) => (
            <div
              key={item.sku}
              className="p-8 border border-white/10 bg-[#060606] flex flex-col justify-between space-y-6"
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between text-[10px] uppercase tracking-[0.3em]">
                  <span className="text-white/45">{item.sku}</span>
                  <span className="px-2 py-0.5 border border-white/20 text-white/60">
                    {item.year}
                  </span>
                </div>
                <h2 className="font-audiowide text-xl uppercase tracking-tight">{item.name}</h2>
                <p className="text-xs text-white/60 leading-relaxed">{item.desc}</p>
              </div>
              <div className="pt-4 border-t border-white/10 flex items-center justify-between text-[10px] uppercase tracking-[0.25em] text-white/45">
                <span>{item.batch}</span>
                <span>{item.material}</span>
              </div>
            </div>
          ))}
        </div>

        {/* Waitlist Signup */}
        <section className="p-8 md:p-12 border border-white/15 bg-white/[0.02] flex flex-col lg:flex-row items-start lg:items-center justify-between gap-8">
          <div className="space-y-2 max-w-xl">
            <div className="flex items-center gap-2 text-xs uppercase tracking-[0.35em] text-white/70">
              <Bell className="w-4 h-4" />
              <span>Batch 02 Restock Protocol</span>
            </div>
            <h2 className="font-audiowide text-2xl uppercase tracking-tight">
              Get Early Drop Access
            </h2>
            <p className="text-xs text-white/60 leading-relaxed">
              Receive a single dispatch notification before new numbered PC chassis, cyber masks,
              and automotive trim batches go public.
            </p>
          </div>

          {submitted ? (
            <div className="flex items-center gap-3 px-6 py-4 border border-emerald-500/40 bg-emerald-500/10 text-emerald-300 text-xs uppercase tracking-[0.25em]">
              <CheckCircle2 className="w-4 h-4" />
              <span>Registered on Drop Waitlist</span>
            </div>
          ) : (
            <form onSubmit={handleWaitlist} className="flex flex-col sm:flex-row gap-3 w-full lg:w-auto">
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="operator@domain.com"
                className="bg-black border border-white/20 px-4 py-3.5 text-xs text-white placeholder:text-white/35 min-w-[260px] focus:outline-none focus:border-white"
              />
              <button
                type="submit"
                className="px-7 py-3.5 bg-white text-black text-[11px] font-bold uppercase tracking-[0.3em] hover:bg-neutral-200 transition-colors cursor-pointer"
              >
                Notify Me
              </button>
            </form>
          )}
        </section>
      </main>

      <Footer />
    </div>
  );
}

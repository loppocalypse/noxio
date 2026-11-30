"use client";

import React, { Suspense, useEffect, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { CheckCircle2, Cpu, PackageCheck, Printer, Truck } from "lucide-react";
import Navbar from "@/app/_components/Navbar";
import Footer from "@/app/_components/Footer";
import { useCart } from "@/app/_components/CartProvider";
import type { FulfillmentStatus } from "@/lib/store";

const STAGE_ORDER: FulfillmentStatus[] = ["queued", "printing", "qc", "dispatched"];

const STAGES: {
  key: FulfillmentStatus;
  id: string;
  label: string;
  desc: string;
  icon: typeof Cpu;
}[] = [
  { key: "queued", id: "01", label: "Order Queued", desc: "Production slot locked", icon: Cpu },
  { key: "printing", id: "02", label: "Fabrication", desc: "FDM / 12K SLA print line", icon: Printer },
  { key: "qc", id: "03", label: "Finishing & QC", desc: "Tolerance & finish check", icon: PackageCheck },
  { key: "dispatched", id: "04", label: "Dispatched", desc: "Insured courier tracking", icon: Truck },
];

function CheckoutSuccessContent() {
  const searchParams = useSearchParams();
  const { clearCart } = useCart();

  const orderRef = searchParams.get("order") ?? "NX-CONFIRMED";
  const initialTotal = searchParams.get("total");
  const isDemo = searchParams.get("mode") === "demo";

  const [fulfillmentStatus, setFulfillmentStatus] = useState<FulfillmentStatus>("queued");
  const [trackingNumber, setTrackingNumber] = useState<string>("");
  const [liveTotal, setLiveTotal] = useState<string | null>(initialTotal);

  useEffect(() => {
    clearCart();
  }, [clearCart]);

  useEffect(() => {
    if (!orderRef || orderRef === "NX-CONFIRMED") return;
    fetch(`/api/orders/${encodeURIComponent(orderRef)}`)
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (!data) return;
        if (data.fulfillmentStatus) setFulfillmentStatus(data.fulfillmentStatus);
        if (data.trackingNumber) setTrackingNumber(data.trackingNumber);
        if (typeof data.total === "number") setLiveTotal(data.total.toFixed(2));
      })
      .catch(() => {});
  }, [orderRef]);

  const currentIdx = STAGE_ORDER.indexOf(fulfillmentStatus);

  return (
    <main className="max-w-[960px] mx-auto px-5 sm:px-6 md:px-12 pt-32 md:pt-40 pb-24">
      <div className="border border-white/15 bg-[#060606] p-8 sm:p-12 space-y-10">
        <div className="text-center space-y-4">
          <CheckCircle2 className="w-12 h-12 text-emerald-400 mx-auto" />
          <span className="font-mono text-[11px] uppercase tracking-[0.45em] text-emerald-400 block">
            {isDemo ? "Demo Order Verified" : "Payment Authorized"}
          </span>
          <h1 className="font-display text-3xl sm:text-5xl font-semibold uppercase tracking-tight">
            Order {orderRef}
          </h1>
          <p className="text-sm text-white/65 max-w-lg mx-auto leading-relaxed">
            Your fabrication slot is logged in the NOXIO production queue.
            {liveTotal ? ` Total: €${liveTotal}.` : ""} Bookmark this page to follow live
            production progress.
          </p>
          {trackingNumber && (
            <div className="inline-block px-4 py-2 border border-emerald-400/40 bg-emerald-500/10 font-mono text-xs text-emerald-300">
              Courier Tracking: {trackingNumber}
            </div>
          )}
        </div>

        {/* Live 4-Stage Fabrication Tracker */}
        <div className="pt-8 border-t border-white/10 space-y-5">
          <span className="font-mono text-[10px] uppercase tracking-[0.4em] text-white/50 block">
            Live Production Pipeline Status
          </span>
          <div className="grid grid-cols-1 sm:grid-cols-4 gap-3">
            {STAGES.map((stage, idx) => {
              const Icon = stage.icon;
              const reached = idx <= currentIdx;
              return (
                <div
                  key={stage.id}
                  className={`p-4 border space-y-2 transition-colors ${
                    reached
                      ? "border-emerald-400/60 bg-emerald-500/10"
                      : "border-white/10 bg-black/50 opacity-50"
                  }`}
                >
                  <div className="flex items-center justify-between font-mono text-[10px] text-white/50">
                    <span>/{stage.id}</span>
                    <Icon
                      className={`w-4 h-4 ${
                        reached ? "text-emerald-400" : "text-white/40"
                      }`}
                    />
                  </div>
                  <p className="font-display text-sm font-semibold uppercase text-white">
                    {stage.label}
                  </p>
                  <p className="text-[11px] text-white/55">{stage.desc}</p>
                </div>
              );
            })}
          </div>
        </div>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-4">
          <Link
            href="/drops"
            className="font-mono w-full sm:w-auto text-center px-8 py-4 bg-white text-black text-xs font-bold uppercase tracking-[0.3em] hover:bg-neutral-200 transition-colors"
          >
            Explore More Drops
          </Link>
          <Link
            href="/custom-lab"
            className="font-mono w-full sm:w-auto text-center px-8 py-4 border border-white/20 text-xs font-bold uppercase tracking-[0.3em] text-white hover:border-white transition-colors"
          >
            Request Custom Part
          </Link>
        </div>
      </div>
    </main>
  );
}

export default function CheckoutSuccessPage() {
  return (
    <div className="bg-nox-black text-nox-white min-h-screen">
      <Navbar />
      <Suspense
        fallback={
          <div className="min-h-screen flex items-center justify-center font-mono text-xs uppercase tracking-[0.4em] text-white/50">
            Confirming_Order...
          </div>
        }
      >
        <CheckoutSuccessContent />
      </Suspense>
      <Footer />
    </div>
  );
}

"use client";

import React, { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import {
  Lock,
  RefreshCw,
  LogOut,
  Package,
  Cpu,
  CheckCircle2,
  ExternalLink,
  Save,
} from "lucide-react";
import Navbar from "@/app/_components/Navbar";
import Footer from "@/app/_components/Footer";
import type {
  OrderRecord,
  CommissionRecord,
  FulfillmentStatus,
  CommissionStatus,
} from "@/lib/store";

const SESSION_KEY = "noxio_admin_pass";

const FULFILLMENT_LABELS: Record<FulfillmentStatus, string> = {
  queued: "01 / Queued",
  printing: "02 / Printing",
  qc: "03 / Finishing & QC",
  dispatched: "04 / Dispatched",
};

const COMMISSION_LABELS: Record<CommissionStatus, string> = {
  new: "New Brief",
  quoted: "Quote Sent",
  in_production: "In Production",
  completed: "Completed",
};

export default function AdminPage() {
  const [passwordInput, setPasswordInput] = useState("");
  const [adminPassword, setAdminPassword] = useState<string | null>(null);
  const [authError, setAuthError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const [tab, setTab] = useState<"orders" | "commissions">("orders");
  const [orders, setOrders] = useState<OrderRecord[]>([]);
  const [commissions, setCommissions] = useState<CommissionRecord[]>([]);
  const [trackingDrafts, setTrackingDrafts] = useState<Record<string, string>>({});
  const [savedNotice, setSavedNotice] = useState<string | null>(null);

  const fetchData = useCallback(async (pass: string) => {
    setLoading(true);
    setAuthError(null);
    try {
      const res = await fetch("/api/admin/orders", {
        headers: { "x-admin-password": pass },
      });
      if (res.status === 401) {
        setAuthError("Invalid admin password.");
        setAdminPassword(null);
        sessionStorage.removeItem(SESSION_KEY);
        return false;
      }
      const data = await res.json();
      setOrders(data.orders ?? []);
      setCommissions(data.commissions ?? []);
      const drafts: Record<string, string> = {};
      for (const o of data.orders ?? []) {
        drafts[o.orderRef] = o.trackingNumber ?? "";
      }
      setTrackingDrafts(drafts);
      setAdminPassword(pass);
      sessionStorage.setItem(SESSION_KEY, pass);
      return true;
    } catch {
      setAuthError("Could not connect to admin API.");
      return false;
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    const saved = sessionStorage.getItem(SESSION_KEY);
    if (saved) {
      fetchData(saved);
    }
  }, [fetchData]);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    await fetchData(passwordInput);
  };

  const handleLogout = () => {
    sessionStorage.removeItem(SESSION_KEY);
    setAdminPassword(null);
    setPasswordInput("");
  };

  const handleUpdateOrder = async (
    orderRef: string,
    fulfillmentStatus: FulfillmentStatus,
    trackingNumber?: string
  ) => {
    if (!adminPassword) return;
    const res = await fetch("/api/admin/orders", {
      method: "PATCH",
      headers: {
        "Content-Type": "application/json",
        "x-admin-password": adminPassword,
      },
      body: JSON.stringify({
        type: "order",
        orderRef,
        fulfillmentStatus,
        trackingNumber,
      }),
    });
    if (res.ok) {
      const data = await res.json();
      setOrders((prev) =>
        prev.map((o) => (o.orderRef === orderRef ? data.order : o))
      );
      setSavedNotice(`Updated ${orderRef}`);
      setTimeout(() => setSavedNotice(null), 2000);
    }
  };

  const handleUpdateCommission = async (ref: string, status: CommissionStatus) => {
    if (!adminPassword) return;
    const res = await fetch("/api/admin/orders", {
      method: "PATCH",
      headers: {
        "Content-Type": "application/json",
        "x-admin-password": adminPassword,
      },
      body: JSON.stringify({ type: "commission", ref, status }),
    });
    if (res.ok) {
      const data = await res.json();
      setCommissions((prev) =>
        prev.map((c) => (c.ref === ref ? data.commission : c))
      );
      setSavedNotice(`Updated ${ref}`);
      setTimeout(() => setSavedNotice(null), 2000);
    }
  };

  const totalRevenue = orders
    .filter((o) => o.paymentStatus === "paid" || o.paymentStatus === "demo_paid")
    .reduce((sum, o) => sum + o.total, 0);

  const inProductionCount = orders.filter(
    (o) => o.fulfillmentStatus !== "dispatched"
  ).length;

  return (
    <div className="bg-nox-black text-nox-white min-h-screen">
      <Navbar />

      <main className="max-w-[1500px] mx-auto px-5 sm:px-6 md:px-12 pt-28 md:pt-36 pb-24">
        {!adminPassword ? (
          <div className="max-w-md mx-auto mt-12 border border-white/15 bg-[#060606] p-8 sm:p-10 space-y-6">
            <div className="space-y-2 text-center">
              <Lock className="w-8 h-8 text-white/60 mx-auto" />
              <span className="font-mono text-[10px] uppercase tracking-[0.45em] text-white/45 block">
                NOXIO / Operator_Console
              </span>
              <h1 className="font-display text-2xl font-semibold uppercase tracking-tight">
                Admin Access
              </h1>
              <p className="text-xs text-white/55">
                Enter your operator password to view orders and custom fabrication briefs.
              </p>
            </div>

            <form onSubmit={handleLogin} className="space-y-4">
              <input
                type="password"
                required
                value={passwordInput}
                onChange={(e) => setPasswordInput(e.target.value)}
                placeholder="Operator password"
                className="w-full bg-black border border-white/20 px-4 py-3.5 text-xs text-white placeholder:text-white/35 focus:outline-none focus:border-white"
              />
              {authError && (
                <p className="font-mono text-[11px] text-red-400">{authError}</p>
              )}
              <button
                type="submit"
                disabled={loading}
                className="font-mono w-full py-3.5 bg-white text-black text-xs font-bold uppercase tracking-[0.35em] hover:bg-neutral-200 transition-colors cursor-pointer"
              >
                {loading ? "Authenticating..." : "Unlock Console"}
              </button>
              <p className="font-mono text-[10px] text-center text-white/40">
                Local default: <code className="text-white/75">noxio2026</code> (override via{" "}
                <code className="text-white/75">ADMIN_PASSWORD</code> in .env.local)
              </p>
            </form>
          </div>
        ) : (
          <div className="space-y-10">
            {/* Header */}
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 pb-8 border-b border-white/10">
              <div className="space-y-2">
                <span className="font-mono text-[10px] uppercase tracking-[0.5em] text-white/45 block">
                  Operator_Console / Live_Queue
                </span>
                <h1 className="font-display text-3xl sm:text-5xl font-semibold uppercase tracking-tight">
                  Orders &amp;{" "}
                  <span className="serif-italic text-white/60 lowercase font-normal">
                    Fabrication
                  </span>
                </h1>
              </div>

              <div className="flex items-center gap-3">
                {savedNotice && (
                  <span className="font-mono text-[10px] uppercase tracking-widest text-emerald-400 flex items-center gap-1.5">
                    <CheckCircle2 className="w-3.5 h-3.5" /> {savedNotice}
                  </span>
                )}
                <button
                  type="button"
                  onClick={() => fetchData(adminPassword)}
                  className="font-mono px-4 py-2.5 border border-white/20 text-[10px] uppercase tracking-[0.25em] text-white/80 hover:border-white hover:text-white flex items-center gap-2 cursor-pointer"
                >
                  <RefreshCw className={`w-3.5 h-3.5 ${loading ? "animate-spin" : ""}`} />
                  Refresh
                </button>
                <button
                  type="button"
                  onClick={handleLogout}
                  className="font-mono px-4 py-2.5 border border-white/15 text-[10px] uppercase tracking-[0.25em] text-white/55 hover:text-white flex items-center gap-2 cursor-pointer"
                >
                  <LogOut className="w-3.5 h-3.5" />
                  Lock
                </button>
              </div>
            </div>

            {/* KPIs */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
              <div className="p-5 border border-white/10 bg-[#060606] space-y-1">
                <span className="font-mono text-[10px] uppercase tracking-widest text-white/45">
                  Confirmed Revenue
                </span>
                <p className="font-display text-3xl font-bold">€{totalRevenue.toFixed(0)}</p>
              </div>
              <div className="p-5 border border-white/10 bg-[#060606] space-y-1">
                <span className="font-mono text-[10px] uppercase tracking-widest text-white/45">
                  Total Orders
                </span>
                <p className="font-display text-3xl font-bold">{orders.length}</p>
              </div>
              <div className="p-5 border border-white/10 bg-[#060606] space-y-1">
                <span className="font-mono text-[10px] uppercase tracking-widest text-white/45">
                  In Production Queue
                </span>
                <p className="font-display text-3xl font-bold">{inProductionCount}</p>
              </div>
              <div className="p-5 border border-white/10 bg-[#060606] space-y-1">
                <span className="font-mono text-[10px] uppercase tracking-widest text-white/45">
                  Custom Lab Briefs
                </span>
                <p className="font-display text-3xl font-bold">{commissions.length}</p>
              </div>
            </div>

            {/* Tabs */}
            <div className="flex gap-3 border-b border-white/10 pb-4">
              <button
                type="button"
                onClick={() => setTab("orders")}
                className={`font-mono px-5 py-2.5 text-xs uppercase tracking-[0.25em] border flex items-center gap-2 cursor-pointer ${
                  tab === "orders"
                    ? "bg-white text-black border-white font-bold"
                    : "border-white/15 text-white/60 hover:text-white"
                }`}
              >
                <Package className="w-3.5 h-3.5" />
                Orders ({orders.length})
              </button>
              <button
                type="button"
                onClick={() => setTab("commissions")}
                className={`font-mono px-5 py-2.5 text-xs uppercase tracking-[0.25em] border flex items-center gap-2 cursor-pointer ${
                  tab === "commissions"
                    ? "bg-white text-black border-white font-bold"
                    : "border-white/15 text-white/60 hover:text-white"
                }`}
              >
                <Cpu className="w-3.5 h-3.5" />
                Custom Lab ({commissions.length})
              </button>
            </div>

            {/* ORDERS LIST */}
            {tab === "orders" ? (
              orders.length === 0 ? (
                <div className="py-20 text-center border border-white/10 bg-[#060606] space-y-3">
                  <p className="font-mono text-xs uppercase tracking-[0.3em] text-white/55">
                    No orders yet.
                  </p>
                  <p className="text-xs text-white/45">
                    Place a test order from{" "}
                    <Link href="/drops" className="text-white underline">
                      /drops
                    </Link>{" "}
                    → <code className="text-white/80">/checkout</code> to see it appear here
                    instantly.
                  </p>
                </div>
              ) : (
                <div className="space-y-4">
                  {orders.map((order) => (
                    <div
                      key={order.orderRef}
                      className="border border-white/12 bg-[#060606] p-6 space-y-5"
                    >
                      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-4 border-b border-white/10">
                        <div className="flex flex-wrap items-center gap-3">
                          <span className="font-display text-xl font-bold">
                            {order.orderRef}
                          </span>
                          <span
                            className={`font-mono text-[10px] uppercase tracking-widest px-2.5 py-1 border ${
                              order.paymentStatus === "paid"
                                ? "border-emerald-500/40 text-emerald-400 bg-emerald-500/10"
                                : order.paymentStatus === "demo_paid"
                                ? "border-blue-500/40 text-blue-300 bg-blue-500/10"
                                : order.paymentStatus === "failed"
                                ? "border-red-500/40 text-red-400 bg-red-500/10"
                                : "border-amber-500/40 text-amber-300 bg-amber-500/10"
                            }`}
                          >
                            {order.paymentStatus.replace("_", " ")}
                          </span>
                          <span className="font-mono text-[10px] text-white/45">
                            {new Date(order.createdAt).toLocaleString()}
                          </span>
                        </div>

                        <div className="flex items-center gap-4">
                          <span className="font-display text-2xl font-bold">
                            €{order.total.toFixed(2)}
                          </span>
                          <Link
                            href={`/checkout/success?order=${encodeURIComponent(order.orderRef)}`}
                            target="_blank"
                            className="font-mono text-[10px] uppercase tracking-widest text-white/55 hover:text-white flex items-center gap-1"
                          >
                            Tracker <ExternalLink className="w-3 h-3" />
                          </Link>
                        </div>
                      </div>

                      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
                        {/* Customer & Shipping */}
                        <div className="lg:col-span-4 space-y-1.5 text-xs">
                          <span className="font-mono text-[10px] uppercase tracking-widest text-white/45 block">
                            Customer &amp; Shipping ({order.shippingMethod})
                          </span>
                          <p className="font-bold text-white">{order.customer.fullName}</p>
                          <p className="text-white/70">{order.customer.email}</p>
                          <p className="text-white/55">
                            {order.customer.address}, {order.customer.postalCode}{" "}
                            {order.customer.city}, {order.customer.country}
                          </p>
                        </div>

                        {/* Items */}
                        <div className="lg:col-span-4 space-y-2">
                          <span className="font-mono text-[10px] uppercase tracking-widest text-white/45 block">
                            Items to Fabricate
                          </span>
                          <ul className="space-y-1.5 text-xs">
                            {order.items.map((item, idx) => (
                              <li key={idx} className="text-white/85">
                                <span className="font-mono text-white/50">
                                  {item.quantity}×
                                </span>{" "}
                                {item.name}{" "}
                                <span className="font-mono text-[10px] text-white/50 block">
                                  {item.material} · {item.colorway} (€{item.unitPrice})
                                </span>
                              </li>
                            ))}
                          </ul>
                        </div>

                        {/* Fulfillment Controls */}
                        <div className="lg:col-span-4 space-y-3">
                          <span className="font-mono text-[10px] uppercase tracking-widest text-white/45 block">
                            Production Stage &amp; Tracking
                          </span>
                          <select
                            value={order.fulfillmentStatus}
                            onChange={(e) =>
                              handleUpdateOrder(
                                order.orderRef,
                                e.target.value as FulfillmentStatus,
                                trackingDrafts[order.orderRef]
                              )
                            }
                            className="w-full bg-black border border-white/20 px-3 py-2.5 font-mono text-xs text-white focus:outline-none focus:border-white"
                          >
                            {(Object.keys(FULFILLMENT_LABELS) as FulfillmentStatus[]).map(
                              (st) => (
                                <option key={st} value={st}>
                                  {FULFILLMENT_LABELS[st]}
                                </option>
                              )
                            )}
                          </select>

                          <div className="flex gap-2">
                            <input
                              type="text"
                              value={trackingDrafts[order.orderRef] ?? ""}
                              onChange={(e) =>
                                setTrackingDrafts((prev) => ({
                                  ...prev,
                                  [order.orderRef]: e.target.value,
                                }))
                              }
                              placeholder="Courier tracking # (DHL / UPS)"
                              className="flex-1 bg-black border border-white/15 px-3 py-2 text-xs text-white placeholder:text-white/30 focus:outline-none focus:border-white"
                            />
                            <button
                              type="button"
                              onClick={() =>
                                handleUpdateOrder(
                                  order.orderRef,
                                  order.fulfillmentStatus,
                                  trackingDrafts[order.orderRef] ?? ""
                                )
                              }
                              className="font-mono px-3 py-2 bg-white text-black text-[10px] font-bold uppercase tracking-wider hover:bg-neutral-200 flex items-center gap-1 cursor-pointer"
                            >
                              <Save className="w-3 h-3" /> Save
                            </button>
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )
            ) : commissions.length === 0 ? (
              <div className="py-20 text-center border border-white/10 bg-[#060606] space-y-3">
                <p className="font-mono text-xs uppercase tracking-[0.3em] text-white/55">
                  No custom lab commissions yet.
                </p>
                <p className="text-xs text-white/45">
                  Submissions from{" "}
                  <Link href="/custom-lab" className="text-white underline">
                    /custom-lab
                  </Link>{" "}
                  will appear here automatically.
                </p>
              </div>
            ) : (
              <div className="space-y-4">
                {commissions.map((c) => (
                  <div
                    key={c.ref}
                    className="border border-white/12 bg-[#060606] p-6 space-y-4"
                  >
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-3 border-b border-white/10">
                      <div className="flex flex-wrap items-center gap-3">
                        <span className="font-display text-lg font-bold">{c.ref}</span>
                        <span className="font-mono text-[10px] uppercase tracking-widest px-2.5 py-1 border border-white/20 text-white/75">
                          Est. €{c.estimateLow} – €{c.estimateHigh}
                        </span>
                        <span className="font-mono text-[10px] text-white/45">
                          {new Date(c.createdAt).toLocaleString()}
                        </span>
                      </div>

                      <select
                        value={c.status}
                        onChange={(e) =>
                          handleUpdateCommission(c.ref, e.target.value as CommissionStatus)
                        }
                        className="bg-black border border-white/20 px-3 py-2 font-mono text-xs text-white focus:outline-none focus:border-white"
                      >
                        {(Object.keys(COMMISSION_LABELS) as CommissionStatus[]).map((st) => (
                          <option key={st} value={st}>
                            {COMMISSION_LABELS[st]}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-12 gap-4 text-xs">
                      <div className="md:col-span-4 space-y-1">
                        <p className="font-bold text-white">{c.email}</p>
                        <p className="font-mono text-[11px] text-white/60">
                          File: {c.fileName}
                        </p>
                        <p className="font-mono text-[10px] text-white/50">
                          {c.material} · {c.tolerance} · Qty {c.quantity}
                          {c.needsCad ? " · +Scratch CAD" : ""}
                        </p>
                      </div>
                      <div className="md:col-span-8 text-white/75 leading-relaxed">
                        {c.notes}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}
      </main>

      <Footer />
    </div>
  );
}

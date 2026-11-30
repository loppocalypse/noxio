"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { loadStripe } from "@stripe/stripe-js";
import {
  Elements,
  PaymentElement,
  useElements,
  useStripe,
} from "@stripe/react-stripe-js";
import {
  ArrowLeft,
  Lock,
  ShieldCheck,
  Truck,
  ShoppingBag,
  AlertCircle,
  Loader2,
} from "lucide-react";
import Navbar from "@/app/_components/Navbar";
import Footer from "@/app/_components/Footer";
import { useCart } from "@/app/_components/CartProvider";

const publishableKey = process.env.NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY ?? "";
const stripePromise =
  publishableKey && !publishableKey.includes("your_publishable_key_here")
    ? loadStripe(publishableKey)
    : null;

function StripePaymentForm({
  orderRef,
  total,
}: {
  orderRef: string;
  total: number;
}) {
  const stripe = useStripe();
  const elements = useElements();
  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const handleConfirm = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!stripe || !elements) return;

    setSubmitting(true);
    setErrorMsg(null);

    const { error } = await stripe.confirmPayment({
      elements,
      confirmParams: {
        return_url: `${window.location.origin}/checkout/success?order=${encodeURIComponent(
          orderRef
        )}&total=${total.toFixed(2)}`,
      },
    });

    if (error) {
      setErrorMsg(error.message ?? "Payment failed. Please verify your card details.");
      setSubmitting(false);
    }
  };

  return (
    <form onSubmit={handleConfirm} className="space-y-6">
      <div className="p-5 border border-white/15 bg-[#040404]">
        <PaymentElement options={{ layout: "tabs" }} />
      </div>

      {errorMsg && (
        <div className="p-4 border border-red-500/40 bg-red-500/10 flex items-center gap-2.5 text-xs text-red-300">
          <AlertCircle className="w-4 h-4 shrink-0" />
          <span>{errorMsg}</span>
        </div>
      )}

      <button
        type="submit"
        disabled={!stripe || submitting}
        className="font-mono w-full py-4 bg-white text-black text-xs font-bold uppercase tracking-[0.35em] hover:bg-neutral-200 transition-colors flex items-center justify-center gap-2 disabled:opacity-50 cursor-pointer"
      >
        {submitting ? (
          <>
            <Loader2 className="w-4 h-4 animate-spin" />
            Authorizing Payment...
          </>
        ) : (
          <>
            <Lock className="w-3.5 h-3.5" />
            Pay €{total.toFixed(2)}
          </>
        )}
      </button>
    </form>
  );
}

export default function CheckoutPage() {
  const router = useRouter();
  const { items, subtotal } = useCart();

  const [shippingMethod, setShippingMethod] = useState<"standard" | "express">("standard");
  const [email, setEmail] = useState("");
  const [fullName, setFullName] = useState("");
  const [address, setAddress] = useState("");
  const [city, setCity] = useState("");
  const [postalCode, setPostalCode] = useState("");
  const [country, setCountry] = useState("Germany");

  const [loadingIntent, setLoadingIntent] = useState(false);
  const [apiError, setApiError] = useState<string | null>(null);
  const [paymentSession, setPaymentSession] = useState<{
    mode: "stripe" | "demo";
    clientSecret?: string;
    orderRef: string;
    total: number;
  } | null>(null);

  const shippingCost = useMemo(() => {
    if (items.length === 0) return 0;
    if (shippingMethod === "express") return 28;
    return subtotal >= 120 ? 0 : 12;
  }, [items.length, shippingMethod, subtotal]);

  const estimatedTotal = subtotal + shippingCost;

  const handleInitPayment = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoadingIntent(true);
    setApiError(null);

    try {
      const res = await fetch("/api/checkout", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          items: items.map((i) => ({
            slug: i.slug,
            material: i.material,
            colorway: i.colorway,
            quantity: i.quantity,
          })),
          shippingMethod,
          customer: { email, fullName, address, city, postalCode, country },
        }),
      });

      const data = await res.json();
      if (!res.ok) {
        setApiError(data.error ?? "Failed to initialize checkout.");
        setLoadingIntent(false);
        return;
      }

      setPaymentSession({
        mode: data.mode,
        clientSecret: data.clientSecret,
        orderRef: data.orderRef,
        total: data.total,
      });
    } catch {
      setApiError("Network error while contacting payment server.");
    } finally {
      setLoadingIntent(false);
    }
  };

  const handleDemoComplete = () => {
    if (!paymentSession) return;
    router.push(
      `/checkout/success?order=${encodeURIComponent(
        paymentSession.orderRef
      )}&total=${paymentSession.total.toFixed(2)}&mode=demo`
    );
  };

  return (
    <div className="bg-nox-black text-nox-white min-h-screen">
      <Navbar />

      <main className="max-w-[1400px] mx-auto px-5 sm:px-6 md:px-12 pt-28 md:pt-36 pb-20 md:pb-28">
        <div className="mb-8 flex items-center justify-between">
          <Link
            href="/drops"
            className="font-mono inline-flex items-center gap-2 text-xs uppercase tracking-[0.25em] text-white/55 hover:text-white transition-colors"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            Back to Drops
          </Link>
          <span className="font-mono text-[10px] uppercase tracking-[0.35em] text-white/45 flex items-center gap-1.5">
            <Lock className="w-3 h-3" /> Encrypted Checkout
          </span>
        </div>

        <div className="pb-8 border-b border-white/10 space-y-2">
          <span className="font-mono text-[10px] sm:text-[11px] font-bold text-white/50 uppercase tracking-[0.5em] block">
            Checkout / Fabrication_Dispatch
          </span>
          <h1 className="font-display text-3xl sm:text-4xl md:text-5xl font-semibold tracking-tight uppercase">
            Complete <span className="serif-italic text-white/60 lowercase font-normal">Acquisition</span>
          </h1>
        </div>

        {items.length === 0 ? (
          <div className="py-24 text-center space-y-6">
            <ShoppingBag className="w-10 h-10 text-white/30 mx-auto" />
            <p className="font-mono text-xs uppercase tracking-[0.3em] text-white/60">
              Your acquisition bag is empty.
            </p>
            <Link
              href="/drops"
              className="font-mono inline-block px-7 py-3.5 bg-white text-black text-xs font-bold uppercase tracking-[0.3em] hover:bg-neutral-200 transition-colors"
            >
              Browse Drops
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 mt-10 items-start">
            {/* LEFT: Shipping + Payment */}
            <div className="lg:col-span-7 space-y-8">
              {/* Step 1: Shipping Details */}
              <form
                onSubmit={handleInitPayment}
                className="border border-white/10 bg-[#060606] p-6 sm:p-8 space-y-6"
              >
                <div className="flex items-center justify-between border-b border-white/10 pb-4">
                  <h2 className="font-mono text-xs font-bold uppercase tracking-[0.3em] text-white">
                    01 / Shipping &amp; Dispatch Details
                  </h2>
                  {paymentSession && (
                    <button
                      type="button"
                      onClick={() => setPaymentSession(null)}
                      className="font-mono text-[10px] uppercase tracking-widest text-white/50 hover:text-white underline cursor-pointer"
                    >
                      Edit Address
                    </button>
                  )}
                </div>

                <fieldset disabled={Boolean(paymentSession)} className="space-y-4 disabled:opacity-60">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-1.5">
                      <label className="font-mono text-[10px] uppercase tracking-[0.25em] text-white/55 block">
                        Email Address
                      </label>
                      <input
                        type="email"
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="you@domain.com"
                        className="w-full bg-black border border-white/15 px-4 py-3 text-xs text-white placeholder:text-white/30 focus:outline-none focus:border-white"
                      />
                    </div>
                    <div className="space-y-1.5">
                      <label className="font-mono text-[10px] uppercase tracking-[0.25em] text-white/55 block">
                        Full Name
                      </label>
                      <input
                        type="text"
                        required
                        value={fullName}
                        onChange={(e) => setFullName(e.target.value)}
                        placeholder="Alex Mercer"
                        className="w-full bg-black border border-white/15 px-4 py-3 text-xs text-white placeholder:text-white/30 focus:outline-none focus:border-white"
                      />
                    </div>
                  </div>

                  <div className="space-y-1.5">
                    <label className="font-mono text-[10px] uppercase tracking-[0.25em] text-white/55 block">
                      Street Address
                    </label>
                    <input
                      type="text"
                      required
                      value={address}
                      onChange={(e) => setAddress(e.target.value)}
                      placeholder="142 Industrial Way, Apt 4B"
                      className="w-full bg-black border border-white/15 px-4 py-3 text-xs text-white placeholder:text-white/30 focus:outline-none focus:border-white"
                    />
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                    <div className="space-y-1.5">
                      <label className="font-mono text-[10px] uppercase tracking-[0.25em] text-white/55 block">
                        City
                      </label>
                      <input
                        type="text"
                        required
                        value={city}
                        onChange={(e) => setCity(e.target.value)}
                        placeholder="Berlin"
                        className="w-full bg-black border border-white/15 px-4 py-3 text-xs text-white placeholder:text-white/30 focus:outline-none focus:border-white"
                      />
                    </div>
                    <div className="space-y-1.5">
                      <label className="font-mono text-[10px] uppercase tracking-[0.25em] text-white/55 block">
                        Postal Code
                      </label>
                      <input
                        type="text"
                        required
                        value={postalCode}
                        onChange={(e) => setPostalCode(e.target.value)}
                        placeholder="10115"
                        className="w-full bg-black border border-white/15 px-4 py-3 text-xs text-white placeholder:text-white/30 focus:outline-none focus:border-white"
                      />
                    </div>
                    <div className="space-y-1.5">
                      <label className="font-mono text-[10px] uppercase tracking-[0.25em] text-white/55 block">
                        Country
                      </label>
                      <input
                        type="text"
                        required
                        value={country}
                        onChange={(e) => setCountry(e.target.value)}
                        className="w-full bg-black border border-white/15 px-4 py-3 text-xs text-white focus:outline-none focus:border-white"
                      />
                    </div>
                  </div>

                  {/* Courier Selector */}
                  <div className="pt-3 space-y-2.5">
                    <span className="font-mono text-[10px] uppercase tracking-[0.25em] text-white/55 block">
                      Courier Speed
                    </span>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      <button
                        type="button"
                        onClick={() => setShippingMethod("standard")}
                        className={`p-4 border text-left transition-all cursor-pointer ${
                          shippingMethod === "standard"
                            ? "border-white bg-white/10"
                            : "border-white/15 bg-black hover:border-white/35"
                        }`}
                      >
                        <div className="flex items-center justify-between text-xs font-bold">
                          <span>Standard Tracked</span>
                          <span className="font-mono">
                            {subtotal >= 120 ? "FREE" : "€12"}
                          </span>
                        </div>
                        <span className="text-[11px] text-white/50 block mt-1">
                          EU 3–6 business days · Insured
                        </span>
                      </button>

                      <button
                        type="button"
                        onClick={() => setShippingMethod("express")}
                        className={`p-4 border text-left transition-all cursor-pointer ${
                          shippingMethod === "express"
                            ? "border-white bg-white/10"
                            : "border-white/15 bg-black hover:border-white/35"
                        }`}
                      >
                        <div className="flex items-center justify-between text-xs font-bold">
                          <span>DHL Express Air</span>
                          <span className="font-mono">€28</span>
                        </div>
                        <span className="text-[11px] text-white/50 block mt-1">
                          Worldwide 1–3 business days
                        </span>
                      </button>
                    </div>
                  </div>
                </fieldset>

                {apiError && (
                  <div className="p-4 border border-red-500/40 bg-red-500/10 flex items-center gap-2.5 text-xs text-red-300">
                    <AlertCircle className="w-4 h-4 shrink-0" />
                    <span>{apiError}</span>
                  </div>
                )}

                {!paymentSession && (
                  <button
                    type="submit"
                    disabled={loadingIntent}
                    className="font-mono w-full py-4 bg-white text-black text-xs font-bold uppercase tracking-[0.35em] hover:bg-neutral-200 transition-colors flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50"
                  >
                    {loadingIntent ? (
                      <>
                        <Loader2 className="w-4 h-4 animate-spin" />
                        Verifying Prices...
                      </>
                    ) : (
                      "Continue to Payment"
                    )}
                  </button>
                )}
              </form>

              {/* Step 2: Payment Element */}
              {paymentSession && (
                <div className="border border-white/15 bg-[#060606] p-6 sm:p-8 space-y-6">
                  <div className="flex items-center justify-between border-b border-white/10 pb-4">
                    <h2 className="font-mono text-xs font-bold uppercase tracking-[0.3em] text-white">
                      02 / Payment Authorization
                    </h2>
                    <span className="font-mono text-[10px] uppercase tracking-widest text-white/50">
                      Ref: {paymentSession.orderRef}
                    </span>
                  </div>

                  {paymentSession.mode === "stripe" &&
                  paymentSession.clientSecret &&
                  stripePromise ? (
                    <Elements
                      stripe={stripePromise}
                      options={{
                        clientSecret: paymentSession.clientSecret,
                        appearance: {
                          theme: "night",
                          variables: {
                            colorPrimary: "#ffffff",
                            colorBackground: "#060606",
                            colorText: "#f0f0f0",
                            colorDanger: "#ef4444",
                            borderRadius: "2px",
                            fontFamily: "Inter, system-ui, sans-serif",
                          },
                        },
                      }}
                    >
                      <StripePaymentForm
                        orderRef={paymentSession.orderRef}
                        total={paymentSession.total}
                      />
                    </Elements>
                  ) : (
                    <div className="space-y-5">
                      <div className="p-4 border border-blue-500/30 bg-blue-500/5 text-xs text-blue-200/85 leading-relaxed space-y-1">
                        <p className="font-mono text-[10px] uppercase tracking-[0.25em] text-blue-300 font-bold">
                          Stripe Test / Sandbox Mode (Keys Not Yet Configured)
                        </p>
                        <p>
                          Server-side price validation passed (€{paymentSession.total.toFixed(2)}).
                          Add <code className="text-white">NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY</code>{" "}
                          and <code className="text-white">STRIPE_SECRET_KEY</code> to{" "}
                          <code className="text-white">.env.local</code> to activate live Cards,
                          Apple Pay, and Google Pay here.
                        </p>
                      </div>

                      <button
                        type="button"
                        onClick={handleDemoComplete}
                        className="font-mono w-full py-4 bg-white text-black text-xs font-bold uppercase tracking-[0.35em] hover:bg-neutral-200 transition-colors flex items-center justify-center gap-2 cursor-pointer"
                      >
                        <Lock className="w-3.5 h-3.5" />
                        Simulate Order Confirmation — €{paymentSession.total.toFixed(2)}
                      </button>
                    </div>
                  )}
                </div>
              )}
            </div>

            {/* RIGHT: Sticky Order Summary */}
            <aside className="lg:col-span-5">
              <div className="border border-white/15 bg-[#060606] p-6 sm:p-8 space-y-6 lg:sticky lg:top-28">
                <h2 className="font-mono text-xs font-bold uppercase tracking-[0.3em] text-white border-b border-white/10 pb-4">
                  Order Summary ({items.reduce((s, i) => s + i.quantity, 0)})
                </h2>

                <ul className="space-y-4 max-h-[340px] overflow-y-auto pr-1">
                  {items.map((item) => (
                    <li
                      key={item.id}
                      className="flex items-start justify-between gap-4 pb-4 border-b border-white/5"
                    >
                      <div className="space-y-1">
                        <p className="font-display text-sm font-semibold uppercase tracking-tight text-white">
                          {item.name}
                        </p>
                        <p className="font-mono text-[10px] uppercase tracking-wider text-white/50">
                          {item.material} · {item.colorway}
                        </p>
                        <p className="font-mono text-[10px] text-white/40">
                          Qty {item.quantity} · {item.leadTime}
                        </p>
                      </div>
                      <span className="font-mono text-sm font-bold text-white shrink-0">
                        €{(item.price * item.quantity).toFixed(0)}
                      </span>
                    </li>
                  ))}
                </ul>

                <div className="space-y-2.5 text-xs pt-2">
                  <div className="flex justify-between text-white/60">
                    <span className="font-mono uppercase tracking-widest">Subtotal</span>
                    <span className="font-mono">€{subtotal.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between text-white/60">
                    <span className="font-mono uppercase tracking-widest">Courier</span>
                    <span className="font-mono">
                      {shippingCost === 0 ? "FREE" : `€${shippingCost.toFixed(2)}`}
                    </span>
                  </div>
                  <div className="flex justify-between text-base font-bold pt-3 border-t border-white/10">
                    <span className="font-mono uppercase tracking-[0.2em]">Total (EUR)</span>
                    <span className="font-display text-xl">€{estimatedTotal.toFixed(2)}</span>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-2 pt-3 border-t border-white/10 font-mono text-[10px] uppercase tracking-wider text-white/50">
                  <div className="flex items-center gap-2">
                    <ShieldCheck className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                    <span>PCI-DSS Stripe</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Truck className="w-3.5 h-3.5 text-white/60 shrink-0" />
                    <span>Insured Dispatch</span>
                  </div>
                </div>
              </div>
            </aside>
          </div>
        )}
      </main>

      <Footer />
    </div>
  );
}

import React from "react";
import Link from "next/link";
import Navbar from "@/app/_components/Navbar";
import Footer from "@/app/_components/Footer";

export const metadata = {
  title: "Legal, Shipping & Terms (CGV) — B-RAN",
  description:
    "Shipping & Returns, Terms of Sale (CGV), Mentions Légales, and GDPR Privacy Policy for B-RAN Hardware Lab.",
};

export default function LegalPage() {
  return (
    <div className="bg-nox-black text-nox-white min-h-screen">
      <Navbar />

      <main className="max-w-[1000px] mx-auto px-5 sm:px-6 md:px-12 pt-28 md:pt-36 pb-24 space-y-16">
        <header className="space-y-4 pb-10 border-b border-white/10">
          <span className="font-mono text-[11px] font-bold text-white/65 uppercase tracking-[0.5em] block">
            Compliance / France_EU_Framework
          </span>
          <h1 className="font-display text-3xl sm:text-5xl font-semibold tracking-tight uppercase">
            Policies &amp;{" "}
            <span className="serif-italic text-white/75 lowercase font-normal">
              Legal Terms
            </span>
          </h1>
          <nav
            aria-label="Legal sections"
            className="flex flex-wrap gap-2 pt-4 font-mono text-[11px] uppercase tracking-[0.2em]"
          >
            <a
              href="#shipping-returns"
              className="px-3.5 py-2 border border-white/20 text-white/80 hover:border-white hover:text-white transition-colors"
            >
              Shipping &amp; Returns
            </a>
            <a
              href="#cgv"
              className="px-3.5 py-2 border border-white/20 text-white/80 hover:border-white hover:text-white transition-colors"
            >
              Terms / CGV
            </a>
            <a
              href="#mentions-legales"
              className="px-3.5 py-2 border border-white/20 text-white/80 hover:border-white hover:text-white transition-colors"
            >
              Mentions Légales
            </a>
            <a
              href="#privacy"
              className="px-3.5 py-2 border border-white/20 text-white/80 hover:border-white hover:text-white transition-colors"
            >
              Privacy &amp; GDPR
            </a>
          </nav>
        </header>

        {/* 1. SHIPPING & RETURNS */}
        <section id="shipping-returns" className="scroll-mt-32 space-y-4 border border-white/10 bg-[#060606] p-6 sm:p-10">
          <span className="font-mono text-[11px] uppercase tracking-[0.35em] text-white/60 block">
            01 / Logistics &amp; EU Withdrawal Right
          </span>
          <h2 className="font-display text-2xl font-semibold uppercase tracking-tight">
            Shipping, Lead Times &amp; Returns
          </h2>
          <div className="space-y-3 text-sm text-white/75 leading-relaxed">
            <p>
              <strong>Dispatch &amp; Fabrication Windows:</strong> Ready-to-ship modules
              (<em>48h Dispatch</em>) ship within 2 business days from our Paris / EU studio.
              Made-to-order FDM polymers, 12K SLA resin kits, and studio hand-painted collector
              editions ship within the lead-time window stated on each product page (4–24 days).
            </p>
            <p>
              <strong>Tracked Courier Rates:</strong> Standard EU/UK Insured Tracked Courier is €12
              (complimentary on orders of €120+). DHL Express Worldwide Air is €28.
            </p>
            <p>
              <strong>14-Day EU Right of Withdrawal (Droit de Rétractation):</strong> Under EU
              Directive 2011/83/EU, standard non-customized items may be returned unused in original
              packaging within 14 days of delivery for a full refund. Per Article L221-28 of the
              French Consumer Code (<em>Code de la consommation</em>), bespoke Custom Lab
              commissions, custom-painted pieces, and personalized CAD prints fabricated to client
              specifications are exempt from standard withdrawal unless defective or damaged in
              transit.
            </p>
          </div>
        </section>

        {/* 2. TERMS / CGV */}
        <section id="cgv" className="scroll-mt-32 space-y-4 border border-white/10 bg-[#060606] p-6 sm:p-10">
          <span className="font-mono text-[11px] uppercase tracking-[0.35em] text-white/60 block">
            02 / Conditions Générales de Vente
          </span>
          <h2 className="font-display text-2xl font-semibold uppercase tracking-tight">
            Terms of Sale (CGV)
          </h2>
          <div className="space-y-3 text-sm text-white/75 leading-relaxed">
            <p>
              <strong>Pricing &amp; Payment:</strong> All prices are listed in Euros (€ EUR).
              Payments are processed securely via Stripe (PCI-DSS Level 1 certified) supporting
              Cards, Apple Pay, and Google Pay. B-RAN never stores raw payment card numbers.
            </p>
            <p>
              <strong>Additive Manufacturing Tolerances:</strong> Parts are fabricated on calibrated
              Core-XY FDM (0.08mm–0.12mm) and 12K SLA photopolymer (0.025mm) systems. Minor surface
              micro-textures inherent to additive fabrication are normal and inspected against our
              dimensional QC standards prior to dispatch.
            </p>
            <p>
              <strong>Airsoft &amp; Replica Compliance:</strong> Tactical polymer accessories are
              non-ballistic cosmetic parts intended strictly for recreational Airsoft sport use and
              are incompatible with real firearms.
            </p>
          </div>
        </section>

        {/* 3. MENTIONS LEGALES */}
        <section id="mentions-legales" className="scroll-mt-32 space-y-4 border border-white/10 bg-[#060606] p-6 sm:p-10">
          <span className="font-mono text-[11px] uppercase tracking-[0.35em] text-white/60 block">
            03 / Publisher Identification (LCEN)
          </span>
          <h2 className="font-display text-2xl font-semibold uppercase tracking-tight">
            Mentions Légales
          </h2>
          <div className="space-y-2 text-sm text-white/75 leading-relaxed">
            <p>
              <strong>Studio / Brand:</strong> B-RAN Design &amp; Hardware Lab — Paris, France
            </p>
            <p>
              <strong>Contact &amp; B2B Commissions:</strong> Submit inquiries via our{" "}
              <Link href="/custom-lab" className="text-white underline">
                Custom Fabrication Lab
              </Link>{" "}
              or official Instagram (<code>@noxiospace</code>).
            </p>
            <p>
              <em>
                Note before live launch: Replace with your registered French SIRET / RCS number,
                registered studio address, and hosting provider (e.g., Vercel Inc.) as required by
                French Law n° 2004-575 (LCEN).
              </em>
            </p>
          </div>
        </section>

        {/* 4. PRIVACY & GDPR */}
        <section id="privacy" className="scroll-mt-32 space-y-4 border border-white/10 bg-[#060606] p-6 sm:p-10">
          <span className="font-mono text-[11px] uppercase tracking-[0.35em] text-white/60 block">
            04 / RGPD &amp; Data Protection
          </span>
          <h2 className="font-display text-2xl font-semibold uppercase tracking-tight">
            Privacy Policy &amp; GDPR
          </h2>
          <div className="space-y-3 text-sm text-white/75 leading-relaxed">
            <p>
              <strong>Minimal Data Collection:</strong> We collect only the contact details,
              shipping address, and uploaded 3D CAD files strictly necessary to fabricate, quote,
              and deliver your order.
            </p>
            <p>
              <strong>CAD File Confidentiality:</strong> Client <code>.STL</code>,{" "}
              <code>.STEP</code>, and <code>.3MF</code> files uploaded to the Custom Lab remain the
              exclusive intellectual property of the client and are never shared or resold.
            </p>
            <p>
              <strong>Your GDPR Rights:</strong> Under EU Regulation 2016/679 (GDPR / RGPD), you may
              request access, correction, or deletion of your personal data and uploaded CAD briefs
              at any time.
            </p>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}


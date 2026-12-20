"use client";

import React from "react";
import Link from "next/link";
import { CardSpotlight } from "@/components/ui/card-spotlight";

export default function Footer() {
  return (
    <footer className="w-full bg-nox-black relative z-20 border-t border-white/10">
      <CardSpotlight className="w-full rounded-none border-none py-16 md:py-24 px-5 sm:px-8">
        <div className="flex flex-col md:flex-row justify-between items-start gap-10 md:gap-12 max-w-[1500px] mx-auto relative z-50">
          <div className="space-y-4 sm:space-y-5">
            <Link
              href="/"
              className="font-display text-2xl font-bold tracking-[0.35em] uppercase text-white block"
            >
              B-RAN
            </Link>
            <p className="max-w-xs text-xs leading-relaxed text-white/55">
              The Future of Physical Fabrication, where digital geometry and tactile function
              converge. 2026.
            </p>
          </div>

          <div className="grid grid-cols-2 sm:flex sm:flex-wrap gap-10 sm:gap-16 md:gap-24 relative z-50 w-full sm:w-auto">
            <div className="flex flex-col gap-3.5 text-[11px] font-bold uppercase tracking-widest text-white">
              <span className="text-white/40 mb-1">Marketplace</span>
              <Link href="/drops" className="text-white/80 hover:text-white transition-colors">
                Active Drops
              </Link>
              <Link href="/archive" className="text-white/80 hover:text-white transition-colors">
                Archive
              </Link>
              <Link href="/materials" className="text-white/80 hover:text-white transition-colors">
                Materials Lab
              </Link>
              <Link href="/custom-lab" className="text-white/80 hover:text-white transition-colors">
                Custom Lab
              </Link>
            </div>

            <div className="flex flex-col gap-3.5 text-[11px] font-bold uppercase tracking-widest text-white">
              <span className="text-white/40 mb-1">Legal</span>
              <Link href="/legal#shipping-returns" className="text-white/80 hover:text-white transition-colors">
                Shipping &amp; Returns
              </Link>
              <Link href="/legal#cgv" className="text-white/80 hover:text-white transition-colors">
                Terms / CGV
              </Link>
              <Link href="/legal#mentions-legales" className="text-white/80 hover:text-white transition-colors">
                Mentions Légales
              </Link>
              <Link href="/legal#privacy" className="text-white/80 hover:text-white transition-colors">
                Privacy &amp; GDPR
              </Link>
            </div>

            <div className="flex flex-col gap-3.5 text-[11px] font-bold uppercase tracking-widest text-white">
              <span className="text-white/40 mb-1">Social</span>
              <a
                href="https://www.instagram.com/noxiospace?igsh=MW5tNmE4bHd2dDJmcw=="
                target="_blank"
                rel="noopener noreferrer"
                className="text-white/80 hover:text-white transition-colors"
              >
                Instagram
              </a>
              <Link href="/custom-lab" className="text-white/80 hover:text-white transition-colors">
                B2B Commissions
              </Link>
            </div>
          </div>
        </div>

        <div className="mt-24 pt-8 border-t border-white/10 flex flex-col sm:flex-row justify-between items-center gap-4 text-[10px] font-bold tracking-[0.4em] uppercase text-white/40 max-w-[1500px] mx-auto relative z-50">
          <span>Paris / France</span>
          <span>B-RAN © 2026 All Rights Reserved</span>
        </div>
      </CardSpotlight>
    </footer>
  );
}

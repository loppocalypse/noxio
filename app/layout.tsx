import type { Metadata } from "next";
import { Syne, Inter, IBM_Plex_Mono, Instrument_Serif } from "next/font/google";
import "./globals.css";
import { CartProvider } from "@/app/_components/CartProvider";
import CartDrawer from "@/app/_components/CartDrawer";

const syne = Syne({
  subsets: ["latin"],
  variable: "--font-syne",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const ibmPlexMono = IBM_Plex_Mono({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-ibm-mono",
  display: "swap",
});

const instrumentSerif = Instrument_Serif({
  weight: "400",
  style: "italic",
  subsets: ["latin"],
  variable: "--font-instrument-serif",
  display: "swap",
});

export const metadata: Metadata = {
  title: "NOXIO — Cyber-Industrial 3D Printed Hardware Lab & Marketplace",
  description:
    "Bespoke PC Architecture, Automotive Trim, Wearable Artifacts & On-Demand Additive Manufacturing Lab.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${syne.variable} ${inter.variable} ${ibmPlexMono.variable} ${instrumentSerif.variable} dark`}
    >
      <body className="bg-nox-black text-nox-white antialiased min-h-screen">
        <CartProvider>
          {children}
          <CartDrawer />
        </CartProvider>
      </body>
    </html>
  );
}

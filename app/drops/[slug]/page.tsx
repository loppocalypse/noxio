import React from "react";
import { notFound } from "next/navigation";
import Navbar from "@/app/_components/Navbar";
import Footer from "@/app/_components/Footer";
import { PRODUCTS, getProductBySlug } from "@/lib/catalog";
import ProductDetailClient from "./ProductDetailClient";

export function generateStaticParams() {
  return PRODUCTS.map((p) => ({ slug: p.slug }));
}

export default async function ProductPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const product = getProductBySlug(slug);

  if (!product) {
    notFound();
  }

  return (
    <div className="bg-nox-black text-nox-white min-h-screen">
      <Navbar />
      <ProductDetailClient product={product} />
      <Footer />
    </div>
  );
}

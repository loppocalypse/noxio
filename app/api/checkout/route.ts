import { NextRequest, NextResponse } from "next/server";
import Stripe from "stripe";
import { getProductBySlug } from "@/lib/catalog";
import { createOrder, type OrderItemRecord } from "@/lib/store";

interface CheckoutItemInput {
  slug: string;
  material: string;
  colorway: string;
  quantity: number;
}

interface CheckoutRequestBody {
  items: CheckoutItemInput[];
  shippingMethod: "standard" | "express";
  customer?: {
    email?: string;
    fullName?: string;
    address?: string;
    city?: string;
    postalCode?: string;
    country?: string;
  };
}

function resolveAuthoritativeItem(
  slug: string,
  materialLabel: string
): { name: string; unitPrice: number } | null {
  const product = getProductBySlug(slug);
  if (!product || product.status === "sold-out") return null;

  const [matCodeRaw, tierNameRaw] = materialLabel.split("·").map((s) => s.trim());

  const mat =
    product.materials.find((m) => m.code === matCodeRaw || m.name === matCodeRaw) ??
    product.materials[0];

  const tier =
    tierNameRaw && product.finishTiers
      ? product.finishTiers.find((t) => t.name === tierNameRaw)
      : undefined;

  return {
    name: product.name,
    unitPrice: product.basePrice + (mat?.priceDelta ?? 0) + (tier?.priceDelta ?? 0),
  };
}

export async function POST(req: NextRequest) {
  try {
    const body = (await req.json()) as CheckoutRequestBody;

    if (!Array.isArray(body.items) || body.items.length === 0) {
      return NextResponse.json({ error: "Your bag is empty." }, { status: 400 });
    }

    let subtotal = 0;
    const verifiedItems: OrderItemRecord[] = [];
    const verifiedSummary: string[] = [];

    for (const item of body.items) {
      const qty = Math.max(1, Math.min(50, Math.floor(Number(item.quantity) || 1)));
      const resolved = resolveAuthoritativeItem(item.slug, item.material);
      if (!resolved) {
        return NextResponse.json(
          { error: `Item unavailable: ${item.slug}` },
          { status: 400 }
        );
      }
      subtotal += resolved.unitPrice * qty;
      verifiedItems.push({
        slug: item.slug,
        name: resolved.name,
        material: item.material,
        colorway: item.colorway,
        quantity: qty,
        unitPrice: resolved.unitPrice,
      });
      verifiedSummary.push(`${qty}x ${item.slug} (${item.material})`);
    }

    const shippingMethod = body.shippingMethod === "express" ? "express" : "standard";
    const shipping =
      shippingMethod === "express" ? 28 : subtotal >= 120 ? 0 : 12;
    const total = subtotal + shipping;
    const amountInCents = Math.round(total * 100);
    const orderRef = `NX-${Math.floor(100000 + Math.random() * 900000)}`;

    const customer = {
      email: body.customer?.email?.trim() || "unknown@customer.com",
      fullName: body.customer?.fullName?.trim() || "Guest Buyer",
      address: body.customer?.address?.trim() || "",
      city: body.customer?.city?.trim() || "",
      postalCode: body.customer?.postalCode?.trim() || "",
      country: body.customer?.country?.trim() || "",
    };

    const secretKey = process.env.STRIPE_SECRET_KEY;

    // Demo mode when Stripe keys aren't configured yet — still saves order to /admin!
    if (!secretKey || secretKey.includes("your_secret_key_here")) {
      createOrder({
        orderRef,
        createdAt: new Date().toISOString(),
        paymentStatus: "demo_paid",
        fulfillmentStatus: "queued",
        shippingMethod,
        subtotal,
        shipping,
        total,
        currency: "eur",
        customer,
        items: verifiedItems,
      });

      return NextResponse.json({
        mode: "demo",
        orderRef,
        subtotal,
        shipping,
        total,
        currency: "eur",
      });
    }

    const stripe = new Stripe(secretKey);

    const paymentIntent = await stripe.paymentIntents.create({
      amount: amountInCents,
      currency: "eur",
      automatic_payment_methods: { enabled: true },
      receipt_email: customer.email || undefined,
      description: `NOXIO Order ${orderRef}`,
      metadata: {
        orderRef,
        shippingMethod,
        customerName: customer.fullName,
        shippingCity: customer.city,
        shippingCountry: customer.country,
        items: verifiedSummary.join(" | ").slice(0, 480),
      },
    });

    createOrder({
      orderRef,
      createdAt: new Date().toISOString(),
      paymentStatus: "pending",
      fulfillmentStatus: "queued",
      shippingMethod,
      subtotal,
      shipping,
      total,
      currency: "eur",
      stripePaymentIntentId: paymentIntent.id,
      customer,
      items: verifiedItems,
    });

    return NextResponse.json({
      mode: "stripe",
      clientSecret: paymentIntent.client_secret,
      orderRef,
      subtotal,
      shipping,
      total,
      currency: "eur",
    });
  } catch (err) {
    console.error("[NOXIO /api/checkout] Error:", err);
    return NextResponse.json(
      { error: "Unable to initialize payment session. Please try again." },
      { status: 500 }
    );
  }
}

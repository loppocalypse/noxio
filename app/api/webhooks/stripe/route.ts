import { NextRequest, NextResponse } from "next/server";
import Stripe from "stripe";
import { markOrderPaidByPaymentIntent } from "@/lib/store";

export async function POST(req: NextRequest) {
  const secretKey = process.env.STRIPE_SECRET_KEY;
  const webhookSecret = process.env.STRIPE_WEBHOOK_SECRET;

  if (!secretKey || !webhookSecret) {
    return NextResponse.json(
      { error: "Stripe webhook secrets are not configured." },
      { status: 500 }
    );
  }

  const signature = req.headers.get("stripe-signature");
  if (!signature) {
    return NextResponse.json({ error: "Missing stripe-signature header." }, { status: 400 });
  }

  const rawBody = await req.text();
  const stripe = new Stripe(secretKey);

  let event: Stripe.Event;
  try {
    event = stripe.webhooks.constructEvent(rawBody, signature, webhookSecret);
  } catch (err) {
    console.error("[NOXIO Stripe Webhook] Signature verification failed:", err);
    return NextResponse.json({ error: "Invalid signature." }, { status: 400 });
  }

  switch (event.type) {
    case "payment_intent.succeeded": {
      const pi = event.data.object as Stripe.PaymentIntent;
      markOrderPaidByPaymentIntent(pi.id, "paid");
      console.log(
        `[NOXIO Order Paid] ${pi.metadata.orderRef ?? pi.id} — €${(pi.amount / 100).toFixed(2)}`
      );
      break;
    }
    case "payment_intent.payment_failed": {
      const pi = event.data.object as Stripe.PaymentIntent;
      markOrderPaidByPaymentIntent(pi.id, "failed");
      console.warn(
        `[NOXIO Payment Failed] ${pi.metadata.orderRef ?? pi.id}: ${pi.last_payment_error?.message}`
      );
      break;
    }
    default:
      break;
  }

  return NextResponse.json({ received: true });
}

import { NextResponse } from "next/server";
import { getOrderByRef } from "@/lib/store";

export async function GET(
  _req: Request,
  context: { params: Promise<{ ref: string }> }
) {
  const { ref } = await context.params;
  const order = getOrderByRef(ref);

  if (!order) {
    return NextResponse.json({ error: "Order not found" }, { status: 404 });
  }

  // Return non-sensitive status fields for the customer order tracker
  return NextResponse.json({
    orderRef: order.orderRef,
    paymentStatus: order.paymentStatus,
    fulfillmentStatus: order.fulfillmentStatus,
    trackingNumber: order.trackingNumber ?? "",
    total: order.total,
    createdAt: order.createdAt,
  });
}

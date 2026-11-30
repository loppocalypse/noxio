import { NextRequest, NextResponse } from "next/server";
import {
  listOrders,
  listCommissions,
  updateOrder,
  updateCommissionStatus,
  type FulfillmentStatus,
  type PaymentStatus,
  type CommissionStatus,
} from "@/lib/store";

function isAuthorized(req: NextRequest): boolean {
  const expected = process.env.ADMIN_PASSWORD || "noxio2026";
  const provided = req.headers.get("x-admin-password") || "";
  return provided === expected;
}

export async function GET(req: NextRequest) {
  if (!isAuthorized(req)) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  return NextResponse.json({
    orders: listOrders(),
    commissions: listCommissions(),
  });
}

export async function PATCH(req: NextRequest) {
  if (!isAuthorized(req)) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const body = await req.json();

    if (body.type === "order" && body.orderRef) {
      const updated = updateOrder(String(body.orderRef), {
        fulfillmentStatus: body.fulfillmentStatus as FulfillmentStatus | undefined,
        paymentStatus: body.paymentStatus as PaymentStatus | undefined,
        trackingNumber:
          typeof body.trackingNumber === "string" ? body.trackingNumber : undefined,
      });
      if (!updated) {
        return NextResponse.json({ error: "Order not found" }, { status: 404 });
      }
      return NextResponse.json({ ok: true, order: updated });
    }

    if (body.type === "commission" && body.ref && body.status) {
      const updated = updateCommissionStatus(
        String(body.ref),
        body.status as CommissionStatus
      );
      if (!updated) {
        return NextResponse.json({ error: "Commission not found" }, { status: 404 });
      }
      return NextResponse.json({ ok: true, commission: updated });
    }

    return NextResponse.json({ error: "Invalid update payload" }, { status: 400 });
  } catch (err) {
    console.error("[NOXIO /api/admin/orders] Error:", err);
    return NextResponse.json({ error: "Update failed" }, { status: 500 });
  }
}

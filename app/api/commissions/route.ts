import { NextRequest, NextResponse } from "next/server";
import { createCommission } from "@/lib/store";

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const email = String(body.email ?? "").trim();
    const notes = String(body.notes ?? "").trim();

    if (!email || !notes) {
      return NextResponse.json(
        { error: "Email and project specifications are required." },
        { status: 400 }
      );
    }

    const ref = `LAB-${Math.floor(10000 + Math.random() * 90000)}`;
    const record = createCommission({
      ref,
      createdAt: new Date().toISOString(),
      status: "new",
      email,
      fileName: String(body.fileName ?? "No file attached"),
      material: String(body.material ?? "PETG-CF"),
      tolerance: String(body.tolerance ?? "0.12mm Standard"),
      quantity: Math.max(1, Math.min(500, Number(body.quantity) || 1)),
      needsCad: Boolean(body.needsCad),
      notes,
      estimateLow: Number(body.estimateLow) || 0,
      estimateHigh: Number(body.estimateHigh) || 0,
    });

    return NextResponse.json({ ok: true, ref: record.ref });
  } catch (err) {
    console.error("[NOXIO /api/commissions] Error:", err);
    return NextResponse.json(
      { error: "Could not save commission brief." },
      { status: 500 }
    );
  }
}

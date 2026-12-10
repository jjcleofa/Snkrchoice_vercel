import { NextRequest, NextResponse } from "next/server";
import { getPayment } from "@/lib/mollie";

// Mollie calls this URL with the payment id whenever a payment changes status.
// The id alone proves nothing, so the status is always fetched from Mollie itself.
export async function POST(req: NextRequest) {
  const form = await req.formData().catch(() => null);
  const id = form?.get("id");
  if (typeof id !== "string" || !id.startsWith("tr_")) return new NextResponse(null, { status: 200 });
  try {
    const p = await getPayment(id);
    // Shows in Vercel → Project → Logs. Connect email/stock updates here later.
    console.log(`[order] ${p.metadata?.ref ?? id} → ${p.status}`, JSON.stringify(p.metadata));
  } catch (err) {
    console.error("Webhook lookup failed", err);
    return new NextResponse(null, { status: 500 });
  }
  return new NextResponse(null, { status: 200 });
}

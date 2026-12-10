import { NextRequest, NextResponse } from "next/server";
import { getProduct, productName } from "@/lib/products";
import { checkoutCurrency, deliveryFeeXcg, toChargeValue } from "@/lib/money";
import { createPayment } from "@/lib/mollie";

type Item = { slug: string; size: string; qty: number };
type Customer = { name: string; email: string; phone: string; address: string; district: string; notes?: string };

const clip = (s: unknown, n: number) => String(s ?? "").trim().slice(0, n);

export async function POST(req: NextRequest) {
  if (!process.env.MOLLIE_API_KEY) {
    return NextResponse.json({ error: "Online payment is not set up yet." }, { status: 503 });
  }

  let body: { items?: Item[]; customer?: Customer };
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "Invalid request." }, { status: 400 });
  }

  const items = Array.isArray(body.items) ? body.items.slice(0, 20) : [];
  const c = body.customer;
  if (!items.length) return NextResponse.json({ error: "Your bag is empty." }, { status: 400 });
  if (!c || !c.name || !/^\S+@\S+\.\S+$/.test(c.email || "") || !c.phone || !c.address || !c.district) {
    return NextResponse.json({ error: "Fill in your name, email, phone and delivery address." }, { status: 400 });
  }

  // Prices and stock are checked here on the server, never taken from the browser.
  let subtotal = 0;
  const lines: string[] = [];
  for (const it of items) {
    const p = getProduct(String(it.slug));
    const qty = Math.max(1, Math.min(5, Math.floor(Number(it.qty) || 1)));
    const size = p?.sizes.find((s) => s.us === String(it.size));
    if (!p || p.placeholder || !size) return NextResponse.json({ error: "One of the items in your bag is no longer available." }, { status: 400 });
    if (!size.inStock) return NextResponse.json({ error: `${productName(p)} US ${size.us} is sold out. Remove it from your bag.` }, { status: 409 });
    subtotal += p.price * qty;
    lines.push(`${qty}x ${productName(p)} ${p.colour} US ${size.us}`);
  }
  const totalXcg = subtotal + deliveryFeeXcg();
  const currency = checkoutCurrency();
  const value = currency === "XCG" ? totalXcg.toFixed(2) : toChargeValue(totalXcg);

  const origin = process.env.SITE_URL || req.nextUrl.origin;
  const ref = `SC-${Date.now().toString(36).toUpperCase()}`;
  const isPublic = origin.startsWith("https://") && !origin.includes("localhost");

  try {
    const payment = await createPayment({
      amount: { currency, value },
      description: `Snkrchoice order ${ref}`,
      redirectUrl: `${origin}/order/complete?ref=${ref}`,
      ...(isPublic ? { webhookUrl: `${origin}/api/mollie-webhook` } : {}),
      // Mollie keeps up to 1 KB of metadata: the order details live here (see the Mollie dashboard).
      metadata: {
        ref,
        totalXcg: totalXcg.toFixed(2),
        items: clip(lines.join("; "), 420),
        name: clip(c.name, 80),
        email: clip(c.email, 120),
        phone: clip(c.phone, 40),
        address: clip(`${c.address}, ${c.district}`, 160),
        notes: clip(c.notes, 120),
      },
    });
    const url = payment._links.checkout?.href;
    if (!url) throw new Error("No checkout link returned");
    const res = NextResponse.json({ checkoutUrl: url });
    res.cookies.set("snkr_payment", payment.id, { httpOnly: true, sameSite: "lax", secure: isPublic, path: "/", maxAge: 60 * 60 * 24 });
    return res;
  } catch (err) {
    console.error("Mollie create payment failed", err);
    return NextResponse.json({ error: "We could not open the payment page. Try again in a moment." }, { status: 502 });
  }
}

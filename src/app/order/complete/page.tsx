import type { Metadata } from "next";
import Link from "next/link";
import { cookies } from "next/headers";
import { getPayment } from "@/lib/mollie";
import { ClearBag } from "./ClearBag";

export const metadata: Metadata = { title: "Order status", robots: { index: false } };
export const dynamic = "force-dynamic";

export default async function OrderComplete({ searchParams }: { searchParams: Promise<{ ref?: string }> }) {
  const { ref } = await searchParams;
  const id = (await cookies()).get("snkr_payment")?.value;
  let status: string | null = null;
  if (id && process.env.MOLLIE_API_KEY) {
    try {
      status = (await getPayment(id)).status;
    } catch {
      status = null;
    }
  }

  const paid = status === "paid" || status === "authorized";
  const waiting = status === "open" || status === "pending";

  return (
    <div className="wrap">
      <div className="order-box">
        {paid ? (
          <>
            <ClearBag />
            <h1 className="display">Thanks, your order is in</h1>
            <p>Payment received{ref ? ` for order ${ref}` : ""}. We will contact you by phone or email to plan delivery.</p>
          </>
        ) : waiting ? (
          <>
            <h1 className="display">Waiting for your payment</h1>
            <p>Mollie has not confirmed the payment yet{ref ? ` for order ${ref}` : ""}. Refresh this page in a minute.</p>
          </>
        ) : status ? (
          <>
            <h1 className="display">Payment didn&apos;t go through</h1>
            <p>Nothing was charged. Your bag is still saved, so you can try again.</p>
          </>
        ) : (
          <>
            <h1 className="display">Order status</h1>
            <p>We could not find a recent payment in this browser. If you paid, check your email for Mollie&apos;s receipt.</p>
          </>
        )}
        <div className="hero-actions">
          {!paid && (
            <Link href="/bag" className="btn btn--primary">
              Back to your bag
            </Link>
          )}
          <Link href="/shop" className="btn btn--ghost">
            Keep shopping
          </Link>
        </div>
      </div>
    </div>
  );
}

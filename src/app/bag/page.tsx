import type { Metadata } from "next";
import { BagClient } from "./BagClient";
import { checkoutCurrency, deliveryFeeXcg, xcgPerUnit } from "@/lib/money";

export const metadata: Metadata = { title: "Your bag", robots: { index: false } };

export default function BagPage() {
  return (
    <div className="wrap">
      <div className="page-head">
        <h1 className="display">Your bag</h1>
      </div>
      <BagClient currency={checkoutCurrency()} rate={xcgPerUnit()} deliveryFee={deliveryFeeXcg()} enabled={!!process.env.MOLLIE_API_KEY} />
    </div>
  );
}

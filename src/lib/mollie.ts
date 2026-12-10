// Minimal Mollie Payments API client (REST v2), server-side only.
// Docs: https://docs.mollie.com/reference/create-payment

const API = "https://api.mollie.com/v2";

export type MolliePayment = {
  id: string;
  status: "open" | "canceled" | "pending" | "authorized" | "expired" | "failed" | "paid";
  amount: { currency: string; value: string };
  description: string;
  metadata?: Record<string, unknown> | null;
  _links: { checkout?: { href: string } };
};

function key() {
  const k = process.env.MOLLIE_API_KEY;
  if (!k) throw new Error("MOLLIE_API_KEY is not set");
  return k;
}

export async function createPayment(body: Record<string, unknown>): Promise<MolliePayment> {
  const res = await fetch(`${API}/payments`, {
    method: "POST",
    headers: { Authorization: `Bearer ${key()}`, "Content-Type": "application/json" },
    body: JSON.stringify(body),
    cache: "no-store",
  });
  const data = await res.json();
  if (!res.ok) throw new Error(data?.detail || `Mollie error ${res.status}`);
  return data;
}

export async function getPayment(id: string): Promise<MolliePayment> {
  const res = await fetch(`${API}/payments/${encodeURIComponent(id)}`, {
    headers: { Authorization: `Bearer ${key()}` },
    cache: "no-store",
  });
  const data = await res.json();
  if (!res.ok) throw new Error(data?.detail || `Mollie error ${res.status}`);
  return data;
}

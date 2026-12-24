"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { useCart } from "@/components/CartProvider";
import { Doodle } from "@/components/Doodle";
import { getProduct, productName } from "@/lib/products";
import { xcg } from "@/lib/money";

type Props = { currency: string; rate: number; deliveryFee: number; enabled: boolean };
type Fields = { name: string; email: string; phone: string; address: string; district: string; notes: string };
const empty: Fields = { name: "", email: "", phone: "", address: "", district: "", notes: "" };

export function BagClient({ currency, rate, deliveryFee, enabled }: Props) {
  const { lines, remove, setQty, ready } = useCart();
  const [f, setF] = useState<Fields>(empty);
  const [errors, setErrors] = useState<Partial<Record<keyof Fields, string>>>({});
  const [formError, setFormError] = useState("");
  const [busy, setBusy] = useState(false);

  if (!ready) return <div className="empty" />;

  const rows = lines.map((l) => ({ ...l, p: getProduct(l.slug) })).filter((r) => r.p && !r.p.placeholder);
  if (rows.length === 0)
    return (
      <div className="empty">
        <Doodle name="box" />
        <p>Your bag is empty.</p>
        <Link href="/shop" className="btn">
          Shop sneakers
        </Link>
      </div>
    );

  const subtotal = rows.reduce((n, r) => n + r.p!.price * r.qty, 0);
  const total = subtotal + deliveryFee;
  const charged = (total / rate).toFixed(2);

  const validate = () => {
    const e: typeof errors = {};
    if (f.name.trim().length < 2) e.name = "Enter your name.";
    if (!/^\S+@\S+\.\S+$/.test(f.email)) e.email = "Enter a valid email address.";
    if (f.phone.replace(/\D/g, "").length < 7) e.phone = "Enter a phone number we can reach you on.";
    if (f.address.trim().length < 3) e.address = "Enter the street for delivery.";
    if (f.district.trim().length < 2) e.district = "Enter your neighbourhood or district.";
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const submit = async (ev: React.FormEvent) => {
    ev.preventDefault();
    setFormError("");
    if (!validate()) return;
    setBusy(true);
    try {
      const res = await fetch("/api/checkout", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ items: rows.map(({ slug, size, qty }) => ({ slug, size, qty })), customer: f }),
      });
      const data = await res.json();
      if (!res.ok || !data.checkoutUrl) throw new Error(data.error || "Checkout failed");
      window.location.href = data.checkoutUrl;
    } catch (err) {
      setFormError(err instanceof Error ? err.message : "Checkout failed. Try again.");
      setBusy(false);
    }
  };

  const field = (k: keyof Fields, label: string, type = "text", auto?: string) => (
    <div className="field" data-error={errors[k] ? "" : undefined}>
      <label htmlFor={k}>{label}</label>
      <input
        id={k}
        name={k}
        type={type}
        autoComplete={auto}
        value={f[k]}
        aria-invalid={!!errors[k]}
        aria-describedby={errors[k] ? `${k}-err` : undefined}
        onChange={(e) => setF({ ...f, [k]: e.target.value })}
      />
      {errors[k] && (
        <p id={`${k}-err`} className="field-error">
          {errors[k]}
        </p>
      )}
    </div>
  );

  return (
    <div className="bag grid">
      <div className="bag-lines">
        {rows.map(({ slug, size, qty, p }) => (
          <div className="bag-line" key={`${slug}-${size}`}>
            <Link href={`/product/${slug}`} className="card-media">
              <Image src={p!.studio!} alt={`${productName(p!)} in ${p!.colour}`} fill sizes="150px" />
            </Link>
            <div>
              <h2>{productName(p!)}</h2>
              <p>
                {p!.colour}, US {size}
              </p>
              <div className="meta">
                <label className="visually-hidden" htmlFor={`q-${slug}-${size}`}>
                  Quantity
                </label>
                <select id={`q-${slug}-${size}`} value={qty} onChange={(e) => setQty(slug, size, Number(e.target.value))}>
                  {[1, 2, 3, 4, 5].map((n) => (
                    <option key={n} value={n}>
                      {n}
                    </option>
                  ))}
                </select>
                <button type="button" className="link" onClick={() => remove(slug, size)}>
                  Remove
                </button>
              </div>
            </div>
            <span className="bag-sum">{xcg(p!.price * qty)}</span>
          </div>
        ))}
      </div>

      <form className="summary" onSubmit={submit} noValidate>
        <h2>Checkout</h2>
        <div className="sum-row">
          <span>Subtotal</span>
          <span>{xcg(subtotal)}</span>
        </div>
        <div className="sum-row">
          <span>Delivery on Curaçao</span>
          <span>{deliveryFee ? xcg(deliveryFee) : "Free"}</span>
        </div>
        <div className="sum-row sum-row--total">
          <span>Total</span>
          <span>{xcg(total)}</span>
        </div>
        {currency !== "XCG" && (
          <p className="note">
            You pay {currency} {charged} at checkout ({rate} XCG = 1 {currency}).
          </p>
        )}
        <div className="form">
          {field("name", "Full name", "text", "name")}
          {field("email", "Email", "email", "email")}
          {field("phone", "Phone", "tel", "tel")}
          {field("address", "Street for delivery", "text", "address-line1")}
          {field("district", "Neighbourhood / district", "text", "address-level2")}
          <div className="field">
            <label htmlFor="notes">Notes (optional)</label>
            <textarea id="notes" name="notes" rows={2} value={f.notes} onChange={(e) => setF({ ...f, notes: e.target.value })} />
          </div>
        </div>
        {formError && (
          <p className="form-error" role="alert">
            {formError}
          </p>
        )}
        {!enabled && <p className="note">Online payment is being set up. Checkout opens once the Mollie key is added.</p>}
        <button className="btn btn--wide" type="submit" disabled={busy || !enabled}>
          {busy ? "Opening secure payment…" : "Pay securely"}
        </button>
      </form>
    </div>
  );
}

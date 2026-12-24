"use client";

import Link from "next/link";
import { useState } from "react";
import { useCart } from "./CartProvider";
import type { Size } from "@/lib/products";

export function AddToBag({ slug, sizes }: { slug: string; sizes: Size[] }) {
  const { add } = useCart();
  const [size, setSize] = useState<string | null>(null);
  const [added, setAdded] = useState(false);
  const [error, setError] = useState(false);

  return (
    <div className="buy">
      <fieldset className="sizes">
        <legend>Choose your size (US)</legend>
        <div className="size-grid">
          {sizes.map((s) => (
            <label key={s.us} className={`size ${!s.inStock ? "size--out" : ""} ${size === s.us ? "size--on" : ""}`}>
              <input
                type="radio"
                name="size"
                value={s.us}
                disabled={!s.inStock}
                checked={size === s.us}
                onChange={() => {
                  setSize(s.us);
                  setError(false);
                  setAdded(false);
                }}
              />
              <span>{s.us}</span>
              {!s.inStock && <span className="visually-hidden"> (sold out)</span>}
            </label>
          ))}
        </div>
        {error && (
          <p className="field-error" role="alert">
            Pick a size first.
          </p>
        )}
      </fieldset>
      <button
        type="button"
        className="btn btn--wide"
        onClick={() => {
          if (!size) return setError(true);
          add(slug, size);
          setAdded(true);
        }}
      >
        Add to bag
      </button>
      {added && (
        <p className="added" role="status">
          Added US {size} to your bag. <Link href="/bag">Go to checkout</Link>
        </p>
      )}
    </div>
  );
}

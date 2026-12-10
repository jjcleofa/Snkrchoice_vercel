"use client";

import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";

export type CartLine = { slug: string; size: string; qty: number };

type Cart = {
  lines: CartLine[];
  count: number;
  add: (slug: string, size: string) => void;
  remove: (slug: string, size: string) => void;
  setQty: (slug: string, size: string, qty: number) => void;
  clear: () => void;
  ready: boolean;
};

const CartContext = createContext<Cart | null>(null);
const KEY = "snkrchoice-bag";

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [lines, setLines] = useState<CartLine[]>([]);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(KEY);
      if (raw) setLines(JSON.parse(raw));
    } catch {}
    setReady(true);
  }, []);

  useEffect(() => {
    if (!ready) return;
    try {
      localStorage.setItem(KEY, JSON.stringify(lines));
    } catch {}
  }, [lines, ready]);

  const add = useCallback((slug: string, size: string) => {
    setLines((ls) => {
      const hit = ls.find((l) => l.slug === slug && l.size === size);
      if (hit) return ls.map((l) => (l === hit ? { ...l, qty: Math.min(l.qty + 1, 5) } : l));
      return [...ls, { slug, size, qty: 1 }];
    });
  }, []);
  const remove = useCallback((slug: string, size: string) => setLines((ls) => ls.filter((l) => !(l.slug === slug && l.size === size))), []);
  const setQty = useCallback(
    (slug: string, size: string, qty: number) =>
      setLines((ls) => ls.map((l) => (l.slug === slug && l.size === size ? { ...l, qty: Math.max(1, Math.min(qty, 5)) } : l))),
    [],
  );
  const clear = useCallback(() => setLines([]), []);

  const value = useMemo(
    () => ({ lines, count: lines.reduce((n, l) => n + l.qty, 0), add, remove, setQty, clear, ready }),
    [lines, add, remove, setQty, clear, ready],
  );
  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const c = useContext(CartContext);
  if (!c) throw new Error("useCart must be used inside CartProvider");
  return c;
}

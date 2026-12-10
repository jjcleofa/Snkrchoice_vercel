"use client";

import { useEffect } from "react";
import { useCart } from "@/components/CartProvider";

export function ClearBag() {
  const { clear, ready } = useCart();
  useEffect(() => {
    if (ready) clear();
  }, [ready, clear]);
  return null;
}

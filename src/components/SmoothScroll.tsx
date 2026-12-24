"use client";

import Lenis from "lenis";
import { usePathname } from "next/navigation";
import { useEffect, useRef } from "react";

// Inertia scrolling for mouse wheels. Touch keeps the phone's own scrolling, and reduced motion turns it off.
export function SmoothScroll() {
  const lenis = useRef<Lenis | null>(null);
  const path = usePathname();

  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const l = new Lenis({ autoRaf: true, lerp: 0.1 });
    lenis.current = l;
    return () => {
      l.destroy();
      lenis.current = null;
    };
  }, []);

  // Stop leftover momentum when a new page opens.
  useEffect(() => {
    lenis.current?.scrollTo(window.scrollY, { immediate: true, force: true });
  }, [path]);

  return null;
}

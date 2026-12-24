"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { useCart } from "./CartProvider";
import { Doodle } from "./Doodle";
import { Wordmark } from "./Wordmark";
import { brands, brandSlug } from "@/lib/products";

const nav = [{ href: "/shop", label: "Shop all" }, ...brands.map((b) => ({ href: `/shop?brand=${brandSlug(b)}`, label: b }))];
const info = { href: "/info", label: "Delivery & payment" };

export function Header() {
  const { count, ready } = useCart();
  const [open, setOpen] = useState(false);
  const path = usePathname();
  useEffect(() => setOpen(false), [path]);
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    if (!open) return;
    const esc = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    addEventListener("keydown", esc);
    return () => removeEventListener("keydown", esc);
  }, [open]);

  return (
    <>
      <header className="site-header">
        <button type="button" className="menu-btn" aria-expanded={open} onClick={() => setOpen(!open)}>
          {open ? "Close" : "Menu"}
        </button>
        <nav className="main-nav" aria-label="Main">
          {nav.map((n) => (
            <Link key={n.href} href={n.href}>
              {n.label}
            </Link>
          ))}
        </nav>
        <Link href="/" aria-label="Snkrchoice home" onClick={() => setOpen(false)}>
          <Wordmark />
        </Link>
        <div className="side-nav">
          <Link href={info.href} className="nav-info">
            {info.label}
          </Link>
          <Link href="/bag" className="bag-btn" aria-label={`Bag, ${count} items`} onClick={() => setOpen(false)}>
            Bag{ready && count > 0 && ` (${count})`}
          </Link>
        </div>
      </header>
      {open && (
        <nav className="mobile-menu" aria-label="Menu" data-lenis-prevent>
          {[...nav, info].map((n) => (
            <Link key={n.href} href={n.href} onClick={() => setOpen(false)}>
              {n.label}
            </Link>
          ))}
          <Doodle name="sneaker" />
        </nav>
      )}
    </>
  );
}

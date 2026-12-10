"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { useCart } from "./CartProvider";
import { BagIcon, CloseIcon, MenuIcon } from "./Icons";
import { brands, brandSlug } from "@/lib/products";

const nav = [
  { href: "/shop", label: "Shop all" },
  ...brands.map((b) => ({ href: `/shop?brand=${brandSlug(b)}`, label: b })),
  { href: "/info", label: "Delivery & payment" },
];

export function Header() {
  const { count, ready } = useCart();
  const [open, setOpen] = useState(false);
  const path = usePathname();
  useEffect(() => setOpen(false), [path]);
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
  }, [open]);

  return (
    <>
      <div className="announce">
        <p>Every pair is in stock on Curaçao and ready for delivery.</p>
      </div>
      <header className="site-header">
        <div className="wrap header-bar">
          <button className="icon-btn menu-btn" aria-label={open ? "Close menu" : "Open menu"} aria-expanded={open} onClick={() => setOpen(!open)}>
            {open ? <CloseIcon /> : <MenuIcon />}
          </button>
          <Link href="/" className="logo" aria-label="Snkrchoice home">
            SNKR<span>CHOICE</span>
          </Link>
          <nav className="main-nav" aria-label="Main">
            {nav.map((n) => (
              <Link key={n.href} href={n.href} className="nav-link">
                {n.label}
              </Link>
            ))}
          </nav>
          <Link href="/bag" className="icon-btn bag-btn" aria-label={`Bag, ${count} items`}>
            <BagIcon />
            {ready && count > 0 && <span className="bag-count">{count}</span>}
          </Link>
        </div>
      </header>
      {open && (
        <div className="mobile-menu" role="dialog" aria-label="Menu">
          {nav.map((n) => (
            <Link key={n.href} href={n.href} onClick={() => setOpen(false)}>
              {n.label}
            </Link>
          ))}
        </div>
      )}
    </>
  );
}

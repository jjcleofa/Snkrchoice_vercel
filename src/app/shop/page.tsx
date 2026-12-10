import type { Metadata } from "next";
import Link from "next/link";
import { ProductCard } from "@/components/ProductCard";
import { brands, brandSlug, forSale } from "@/lib/products";

export const metadata: Metadata = { title: "Shop all sneakers", description: "All sneakers in stock at Snkrchoice on Curaçao, with prices in XCG and US sizes." };

export default async function Shop({ searchParams }: { searchParams: Promise<{ brand?: string }> }) {
  const { brand } = await searchParams;
  const active = brands.find((b) => brandSlug(b) === brand);
  const list = active ? forSale.filter((p) => p.brand === active) : forSale;

  return (
    <div className="wrap">
      <div className="page-head">
        <h1 className="display">{active ?? "All sneakers"}</h1>
        <p>
          {list.length} {list.length === 1 ? "style" : "styles"} in stock on Curaçao. Prices in XCG.
        </p>
      </div>
      <nav className="filters" aria-label="Filter by brand">
        <Link href="/shop" className={`chip ${!active ? "chip--on" : ""}`} aria-current={!active ? "page" : undefined}>
          All
        </Link>
        {brands.map((b) => (
          <Link key={b} href={`/shop?brand=${brandSlug(b)}`} className={`chip ${active === b ? "chip--on" : ""}`} aria-current={active === b ? "page" : undefined}>
            {b}
          </Link>
        ))}
      </nav>
      <div className="grid" style={{ paddingBottom: 96 }}>
        {list.map((p, i) => (
          <ProductCard key={p.slug} p={p} priority={i < 4} />
        ))}
      </div>
    </div>
  );
}

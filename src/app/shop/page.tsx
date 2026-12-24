import type { Metadata } from "next";
import Link from "next/link";
import { Doodle } from "@/components/Doodle";
import { ProductCard } from "@/components/ProductCard";
import { allSizes, brands, brandSlug, forSale, hasSize } from "@/lib/products";

export const metadata: Metadata = { title: "Shop all sneakers", description: "All sneakers in stock at Snkrchoice on Curaçao, with prices in XCG and US sizes." };

const url = (brand?: string, size?: string) => {
  const q = new URLSearchParams();
  if (brand) q.set("brand", brandSlug(brand));
  if (size) q.set("size", size);
  return q.size ? `/shop?${q}` : "/shop";
};

export default async function Shop({ searchParams }: { searchParams: Promise<{ brand?: string; size?: string }> }) {
  const params = await searchParams;
  const brand = brands.find((b) => brandSlug(b) === params.brand);
  const size = allSizes.find((s) => s === params.size);
  const list = forSale.filter((p) => (!brand || p.brand === brand) && (!size || hasSize(p, size)));

  const option = (label: string, href: string, on: boolean) => (
    <Link key={label} href={href} scroll={false} className={`btn btn--quiet ${on ? "btn--on" : ""}`} aria-current={on ? "true" : undefined}>
      {label}
    </Link>
  );

  return (
    <>
      <div className="head page-head grid">
        <h1>{brand ?? "All sneakers"}</h1>
        <p>
          {list.length} {list.length === 1 ? "style" : "styles"} in stock on Curaçao{size && ` in US ${size}`}. Prices in XCG.
        </p>
      </div>
      <div className="filters">
        <nav className="filter" aria-label="Filter by brand">
          <span className="label">Brand</span>
          {option("All", url(undefined, size), !brand)}
          {brands.map((b) => option(b, url(b, size), brand === b))}
        </nav>
        <nav className="filter" aria-label="Filter by US size">
          <span className="label">US size</span>
          {option("All", url(brand), !size)}
          {allSizes.map((s) => option(s, url(brand, s), size === s))}
        </nav>
      </div>
      {list.length ? (
        <div className="wall grid">
          {list.map((p, i) => (
            <ProductCard key={p.slug} p={p} priority={i < 8} />
          ))}
        </div>
      ) : (
        <div className="none">
          <Doodle name="sock" />
          <p>
            No {brand} pairs in US {size} right now.
          </p>
          <Link href={url(undefined, size)} className="btn">
            See every brand in US {size}
          </Link>
        </div>
      )}
    </>
  );
}

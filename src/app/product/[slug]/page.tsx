import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { AddToBag } from "@/components/AddToBag";
import { ProductCard } from "@/components/ProductCard";
import { brandSlug, forSale, getProduct, productName } from "@/lib/products";
import { xcg } from "@/lib/money";

export function generateStaticParams() {
  return forSale.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const p = getProduct((await params).slug);
  if (!p || p.placeholder) return {};
  return {
    title: `${productName(p)} ${p.colour}`,
    description: `${productName(p)} in ${p.colour}, ${xcg(p.price)}. In stock on Curaçao.`,
    openGraph: { images: [p.image!] },
  };
}

export default async function ProductPage({ params }: { params: Promise<{ slug: string }> }) {
  const p = getProduct((await params).slug);
  if (!p || p.placeholder) notFound();
  const more = forSale.filter((x) => x.brand === p.brand && x.slug !== p.slug).slice(0, 4);

  return (
    <>
      <div className="wrap">
        <nav className="breadcrumb" aria-label="Breadcrumb">
          <Link href="/shop">Shop</Link> / <Link href={`/shop?brand=${brandSlug(p.brand)}`}>{p.brand}</Link> / {p.model}
        </nav>
        <div className="pdp">
          <div className="pdp-photo">
            <Image src={p.image!} alt={`${productName(p)} in ${p.colour}, side view`} fill priority sizes="(max-width: 1024px) 100vw, 60vw" />
          </div>
          <div className="pdp-info">
            <div>
              <p className="eyebrow">{p.brand}</p>
              <h1 className="display">{p.model}</h1>
              <p className="muted">{p.colour}</p>
            </div>
            <p className="pdp-price">
              <strong>{xcg(p.price)}</strong>
              {p.was && (
                <s>
                  <span className="sr-only">was </span>
                  {xcg(p.was)}
                </s>
              )}
            </p>
            <AddToBag slug={p.slug} sizes={p.sizes} />
            <ul className="pdp-facts">
              <li>In stock on Curaçao, delivered after payment</li>
              <li>Sizes are US</li>
              <li>Secure checkout through Mollie</li>
            </ul>
          </div>
        </div>
      </div>
      {more.length > 0 && (
        <section className="section section--tint" aria-labelledby="more-title">
          <div className="wrap">
            <div className="section-head">
              <h2 id="more-title" className="display">More from {p.brand}</h2>
            </div>
            <div className="grid">
              {more.map((x) => (
                <ProductCard key={x.slug} p={x} />
              ))}
            </div>
          </div>
        </section>
      )}
    </>
  );
}

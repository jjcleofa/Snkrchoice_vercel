import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { AddToBag } from "@/components/AddToBag";
import { ModelName } from "@/components/ModelName";
import { ProductCard } from "@/components/ProductCard";
import { brandSlug, forSale, getProduct, productName } from "@/lib/products";
import { Price } from "@/components/Price";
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
  const more = forSale.filter((x) => x.brand === p.brand && x.slug !== p.slug).slice(0, 8);

  return (
    <>
      <div className="grid">
        <div className="pdp-photos">
          <Image src={p.studio!} alt={`${productName(p)} in ${p.colour}, side view`} width={1000} height={1400} priority sizes="(max-width: 640px) 78vw, (max-width: 1199px) 50vw, 38vw" />
          <Image src={p.detail!} alt={`Close-up of the toe and laces`} width={1000} height={1400} sizes="(max-width: 640px) 78vw, (max-width: 1199px) 50vw, 38vw" />
          <Image src={p.image!} alt={`${productName(p)} on concrete`} width={1200} height={800} sizes="(max-width: 640px) 78vw, (max-width: 1199px) 50vw, 75vw" />
        </div>
        <div className="pdp-info">
          <div>
            <nav className="breadcrumb" aria-label="Breadcrumb">
              <Link href="/shop">Shop</Link> / <Link href={`/shop?brand=${brandSlug(p.brand)}`}>{p.brand}</Link>
            </nav>
            <h1>
              <ModelName>{productName(p)}</ModelName>
            </h1>
            <p>{p.colour}</p>
            <Price p={p} />
          </div>
          <AddToBag slug={p.slug} sizes={p.sizes} />
          <ul className="pdp-facts">
            <li>In stock on Curaçao, delivered after payment</li>
            <li>Sizes are US</li>
            <li>Secure checkout through Mollie</li>
          </ul>
        </div>
      </div>
      {more.length > 0 && (
        <section className="section" aria-labelledby="more-title">
          <div className="head grid">
            <h2 id="more-title">More from {p.brand}</h2>
          </div>
          <div className="wall grid">
            {more.map((x) => (
              <ProductCard key={x.slug} p={x} />
            ))}
          </div>
        </section>
      )}
    </>
  );
}

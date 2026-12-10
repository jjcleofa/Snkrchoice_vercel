import Image from "next/image";
import Link from "next/link";
import { ProductCard } from "@/components/ProductCard";
import { Statement } from "@/components/Statement";
import { ArrowIcon, LockIcon, RulerIcon, TruckIcon } from "@/components/Icons";
import { brandSlug, comingSoon, forSale, getProduct, lowestPrice, pairsInStock } from "@/lib/products";
import { xcg } from "@/lib/money";

const pick = (slugs: string[]) => slugs.map((s) => getProduct(s)!).filter(Boolean);

const onSale = pick([
  "new-balance-9060-pink",
  "asics-gel-kayano-14-white-blue",
  "adidas-campus-00s-grey",
  "asics-gel-nyc-grey-silver",
  "nike-air-force-1-07-white",
  "asics-gel-1130-white-teal",
  "new-balance-9060-grey",
  "platform-canvas-low-black",
]);
const kayano = forSale.filter((p) => p.model === "Gel-Kayano 14");
const newBalance = forSale.filter((p) => p.brand === "New Balance");

const brandTiles = [
  { brand: "ASICS", img: "/products/asics-gel-kayano-14-black-silver.webp" },
  { brand: "New Balance", img: "/products/new-balance-9060-grey.webp" },
  { brand: "Nike", img: "/products/nike-air-force-1-07-white.webp" },
  { brand: "adidas", img: "/products/adidas-campus-00s-grey.webp" },
];

export default function Home() {
  return (
    <>
      {/* Hero: one screen, text band over a full-width product photo */}
      <section className="hero" aria-labelledby="hero-title">
        <div className="wrap hero-text" data-enter>
          <h1 id="hero-title" className="display">
            Sneakers in stock on <em>Curaçao</em>, ready to deliver
          </h1>
          <div className="hero-side">
            <p className="hero-fact">
              <strong>{pairsInStock} styles on sale now</strong>, from {xcg(lowestPrice)}. ASICS, New Balance, Nike and adidas, sized in US.
            </p>
            <div className="hero-actions">
              <Link href="/shop" className="btn btn--primary">
                Shop the sale <ArrowIcon />
              </Link>
              <Link href="/info#delivery" className="btn btn--ghost">
                See delivery
              </Link>
            </div>
          </div>
        </div>
        <div className="hero-photo">
          <Image src="/campaign/hero-new-balance-1000.webp" alt="New Balance 1000 in blue on a concrete floor" fill priority sizes="100vw" />
        </div>
      </section>

      {/* On sale now */}
      <section className="section" aria-labelledby="sale-title">
        <div className="wrap">
          <div className="section-head">
            <div>
              <h2 id="sale-title" className="display">On sale now</h2>
              <p>Old price crossed out, new price in orange. Each card shows how many sizes are left.</p>
            </div>
            <Link href="/shop" className="link">
              Shop all {pairsInStock} styles <ArrowIcon />
            </Link>
          </div>
          <div className="grid">
            {onSale.map((p, i) => (
              <ProductCard key={p.slug} p={p} priority={i < 4} />
            ))}
          </div>
        </div>
      </section>

      {/* Shop by brand */}
      <section className="section section--tint" aria-labelledby="brand-title">
        <div className="wrap">
          <div className="section-head">
            <h2 id="brand-title" className="display">Shop by brand</h2>
          </div>
          <div className="brand-tiles">
            {brandTiles.map((t) => {
              const n = forSale.filter((p) => p.brand === t.brand).length;
              return (
                <Link key={t.brand} href={`/shop?brand=${brandSlug(t.brand)}`} className="brand-tile">
                  <Image src={t.img} alt={`${t.brand} sneakers`} fill sizes="(max-width: 1024px) 50vw, 25vw" />
                  <small>{n} {n === 1 ? "style" : "styles"}</small>
                  <span>{t.brand}</span>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* Gel-Kayano 14 edit */}
      <section className="section" aria-labelledby="kayano-title">
        <div className="wrap split">
          <div className="split-text">
            <p className="eyebrow">ASICS</p>
            <h2 id="kayano-title" className="display">The Gel-Kayano 14 edit</h2>
            <p>Four colourways of the 2008 runner, from black and pure silver to white and light blue. All four from {xcg(Math.min(...kayano.map((p) => p.price)))}.</p>
            <Link href="/shop?brand=asics" className="link">
              Shop all ASICS <ArrowIcon />
            </Link>
          </div>
          <div className="grid grid--2">
            {kayano.map((p) => (
              <ProductCard key={p.slug} p={p} />
            ))}
          </div>
        </div>
      </section>

      <Statement words={["Real", "pairs.", "Real", "stock.", "Right", "here."]} accent={4} />

      {/* New Balance */}
      <section className="section section--tint" aria-labelledby="nb-title">
        <div className="wrap">
          <div className="section-head">
            <div>
              <h2 id="nb-title" className="display">New Balance 1000 & 9060</h2>
              <p>Chunky soles in blue, black, grey and pink.</p>
            </div>
            <Link href="/shop?brand=new-balance" className="link">
              Shop New Balance <ArrowIcon />
            </Link>
          </div>
          <div className="grid">
            {newBalance.map((p) => (
              <ProductCard key={p.slug} p={p} />
            ))}
          </div>
        </div>
      </section>

      {/* Coming soon (placeholders: replace in src/lib/products.ts) */}
      <section className="section section--band" aria-labelledby="soon-title">
        <div className="wrap">
          <div className="section-head">
            <div>
              <h2 id="soon-title" className="display">Landing next</h2>
              <p>New pairs arrive here first, with photos, prices and sizes.</p>
            </div>
          </div>
          <div className="grid">
            {comingSoon.map((p) => (
              <ProductCard key={p.slug} p={p} />
            ))}
          </div>
        </div>
      </section>

      {/* Service row */}
      <section className="section" aria-labelledby="usp-title">
        <div className="wrap">
          <div className="section-head">
            <h2 id="usp-title" className="display">How buying works</h2>
          </div>
          <div className="usps">
            <div className="usp">
              <TruckIcon />
              <div>
                <h3>Delivered on Curaçao</h3>
                <p>Every pair on the site is here on the island. After payment we contact you to plan delivery.</p>
              </div>
            </div>
            <div className="usp">
              <LockIcon />
              <div>
                <h3>Secure checkout</h3>
                <p>Payment runs through Mollie. Prices are in XCG; your bank statement shows the converted amount.</p>
              </div>
            </div>
            <div className="usp">
              <RulerIcon />
              <div>
                <h3>US sizes, listed per pair</h3>
                <p>Every product page shows the sizes in stock. Sold-out sizes are crossed out.</p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

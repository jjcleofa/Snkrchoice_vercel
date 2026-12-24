import Link from "next/link";
import { Doodle, type DoodleName } from "@/components/Doodle";
import { Film } from "@/components/Film";
import { ModelName } from "@/components/ModelName";
import { Price } from "@/components/Price";
import { ProductCard, SoonCard } from "@/components/ProductCard";
import { Statement } from "@/components/Statement";
import { allSizes, brands, brandSlug, comingSoon, forSale, getProduct, lowestPrice, pairsInStock, productName } from "@/lib/products";
import { xcg } from "@/lib/money";

const onSale = [
  "new-balance-1000-blue",
  "new-balance-1000-black-grey",
  "new-balance-9060-grey",
  "new-balance-9060-pink",
  "nike-air-force-1-07-white",
  "adidas-campus-00s-grey",
  "platform-canvas-low-black",
  "asics-gel-1130-black",
]
  .map(getProduct)
  .filter((p) => !!p);
const asics = forSale.filter((p) => p.brand === "ASICS" && !onSale.includes(p)).slice(0, 8);
const kayano = forSale.filter((p) => p.model === "Gel-Kayano 14");
const soonDrawings: DoodleName[] = ["sneaker", "box", "sock", "sun"];

// Names and links the pair shown in a film.
function FilmPair({ slug }: { slug: string }) {
  const p = getProduct(slug)!;
  return (
    <Link href={`/product/${slug}`} className="film-pair">
      <span className="label">{productName(p)}</span>
      <br />
      {p.colour}
      <Price p={p} />
    </Link>
  );
}

export default function Home() {
  return (
    <>
      <Film name="new-balance-1000" labelledBy="hero-title" first aside={<FilmPair slug="new-balance-1000-blue" />}>
        <h1 id="hero-title">Sneakers in stock on Curaçao</h1>
        <div className="actions">
          <Link href="/shop" className="btn btn--invert">
            Shop all
          </Link>
          <Link href="/shop?brand=new-balance" className="btn btn--invert">
            Shop New Balance
          </Link>
        </div>
      </Film>

      <section className="section" aria-labelledby="sale-title">
        <div className="head grid">
          <h2 id="sale-title">On sale now</h2>
          <p>
            {pairsInStock} styles, from {xcg(lowestPrice)}.
          </p>
          <Link href="/shop" className="link">
            Shop all
          </Link>
        </div>
        <div className="wall grid">
          {onSale.map((p) => (
            <ProductCard key={p.slug} p={p} />
          ))}
        </div>
      </section>

      <Statement draw="tree">Real pairs. Real stock. Right here.</Statement>

      <Film name="gel-kayano-14" labelledBy="kayano-title" aside={<FilmPair slug="asics-gel-kayano-14-grey-silver" />}>
        <h2 id="kayano-title">
          <ModelName>The Gel-Kayano 14 edit</ModelName>
        </h2>
        <p>Four colourways of the 2008 runner, from {xcg(Math.min(...kayano.map((p) => p.price)))}.</p>
        <div className="actions">
          <Link href="/shop?brand=asics" className="btn btn--invert">
            Shop ASICS
          </Link>
        </div>
      </Film>

      <section className="section" aria-labelledby="asics-title">
        <div className="head grid">
          <h2 id="asics-title">ASICS</h2>
          <p>Gel-Kayano 14, Gel-NYC and Gel-1130.</p>
          <Link href="/shop?brand=asics" className="link">
            Shop ASICS
          </Link>
        </div>
        <div className="wall grid">
          {asics.map((p) => (
            <ProductCard key={p.slug} p={p} />
          ))}
        </div>
      </section>

      <section className="section index grid" aria-label="Shop by size or brand">
        <div className="index-group">
          <h2 className="label">Your US size</h2>
          <div className="index-links">
            {allSizes.map((us) => (
              <Link key={us} href={`/shop?size=${us}`}>
                {us}
              </Link>
            ))}
          </div>
        </div>
        <div className="index-group">
          <h2 className="label">Brand</h2>
          <div className="index-links">
            {brands.map((b) => (
              <Link key={b} href={`/shop?brand=${brandSlug(b)}`}>
                {b}
              </Link>
            ))}
          </div>
        </div>
      </section>

      <Film name="campus-00s" labelledBy="campus-title" aside={<FilmPair slug="adidas-campus-00s-grey" />}>
        <h2 id="campus-title">adidas Campus 00s</h2>
        <div className="actions">
          <Link href="/product/adidas-campus-00s-grey" className="btn btn--invert">
            View pair
          </Link>
        </div>
      </Film>

      {/* Coming soon (placeholders: replace in src/lib/products.ts) */}
      {comingSoon.length > 0 && (
        <section className="section" aria-labelledby="soon-title">
          <div className="head grid">
            <h2 id="soon-title">Landing next</h2>
            <p>New pairs arrive here first, with photos, prices and sizes.</p>
          </div>
          <div className="wall grid soon">
            {comingSoon.map((p, i) => (
              <SoonCard key={p.slug} p={p} draw={soonDrawings[i % soonDrawings.length]} />
            ))}
          </div>
        </section>
      )}

      <section className="section how grid" aria-labelledby="how-title">
        <h2 id="how-title">How buying works</h2>
        <div className="how-item">
          <Doodle name="scooter" />
          <h3 className="label">Delivered on Curaçao</h3>
          <p>Every pair on the site is here on the island. After payment we contact you to plan delivery.</p>
        </div>
        <div className="how-item">
          <Doodle name="box" />
          <h3 className="label">Secure checkout</h3>
          <p>Payment runs through Mollie. Prices are in XCG; your bank statement shows the converted amount.</p>
        </div>
        <div className="how-item">
          <Doodle name="ruler" />
          <h3 className="label">US sizes, listed per pair</h3>
          <p>Every product page shows the sizes in stock. Sold-out sizes are crossed out.</p>
        </div>
      </section>
    </>
  );
}

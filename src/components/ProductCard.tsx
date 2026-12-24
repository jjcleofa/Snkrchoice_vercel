import Image from "next/image";
import Link from "next/link";
import { isSoldOut, productName, type Product } from "@/lib/products";
import { Doodle, type DoodleName } from "./Doodle";
import { Price } from "./Price";

const sizes = "(max-width: 640px) 50vw, (max-width: 1199px) 25vw, 12.5vw";

export function ProductCard({ p, priority = false }: { p: Product; priority?: boolean }) {
  const out = isSoldOut(p);
  return (
    <Link href={`/product/${p.slug}`} className="card">
      <span className="card-media">
        <Image src={p.studio!} alt={`${productName(p)} in ${p.colour}`} fill sizes={sizes} priority={priority} />
        <Image src={p.detail!} alt="" fill sizes={sizes} className="card-detail" />
      </span>
      <span className="card-info">
        <span className={`card-name ${out ? "card-name--out" : ""}`}>{productName(p)}</span>
        <span>{p.colour}</span>
        <Price p={p} />
        <span>{out ? "Sold out" : `US ${p.sizes.filter((s) => s.inStock).map((s) => s.us).join(", ")}`}</span>
      </span>
    </Link>
  );
}

// A pair without a photo yet: a drawing holds its place.
export function SoonCard({ p, draw }: { p: Product; draw: DoodleName }) {
  return (
    <div className="card">
      <span className="card-media card-draw">
        <Doodle name={draw} />
      </span>
      <div className="card-info">
        <h3 className="card-name">{p.brand}</h3>
        <p>{p.model}</p>
        <p>{p.colour}</p>
      </div>
    </div>
  );
}

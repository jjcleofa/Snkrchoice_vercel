import Image from "next/image";
import Link from "next/link";
import { Product, productName } from "@/lib/products";
import { xcg } from "@/lib/money";

export function ProductCard({ p, priority = false }: { p: Product; priority?: boolean }) {
  if (p.placeholder) {
    return (
      <div className="card card--soon">
        <div className="card-media card-media--soon">
          <span>Coming soon</span>
        </div>
        <div className="card-info">
          <span className="card-brand">{p.brand}</span>
          <span className="card-name">{p.model}</span>
          <span className="card-price muted">{p.colour}</span>
        </div>
      </div>
    );
  }
  const inStock = p.sizes.filter((s) => s.inStock).length;
  return (
    <Link href={`/product/${p.slug}`} className="card">
      <div className="card-media">
        <Image src={p.image!} alt={`${productName(p)} in ${p.colour}`} fill sizes="(max-width: 600px) 50vw, (max-width: 1024px) 33vw, 25vw" priority={priority} />
        {p.was && <span className="tag">Sale</span>}
      </div>
      <div className="card-info">
        <span className="card-brand">{p.brand}</span>
        <span className="card-name">
          {p.model} <span className="muted">· {p.colour}</span>
        </span>
        <span className="card-price">
          <strong>{xcg(p.price)}</strong>
          {p.was && <s>{xcg(p.was)}</s>}
        </span>
        <span className="card-sizes">{inStock === 1 ? "1 size left" : `${inStock} sizes in stock`}</span>
      </div>
    </Link>
  );
}

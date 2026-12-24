import type { Product } from "@/lib/products";
import { xcg } from "@/lib/money";

export function Price({ p }: { p: Product }) {
  return (
    <span className="price">
      <span>{xcg(p.price)}</span>
      {p.was && (
        <s>
          <span className="visually-hidden">was </span>
          {xcg(p.was)}
        </s>
      )}
    </span>
  );
}

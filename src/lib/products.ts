// Snkrchoice catalogue.
// Source: the "Back 2 School 2026" stock flyers (prices in XCG, US sizes).
// Model names and colourways were read from the photos: check them before launch.
// Placeholder products (placeholder: true) have no photo or price yet and cannot be bought.

export type Size = { us: string; inStock: boolean };

export type Product = {
  slug: string;
  brand: "ASICS" | "New Balance" | "Nike" | "adidas" | "Snkrchoice";
  model: string;
  colour: string;
  price: number; // XCG, what the customer pays
  was?: number; // XCG, crossed-out price
  sizes: Size[];
  image?: string; // photo on concrete, used for link previews
  studio?: string; // 5:7 studio shot, used on the site
  detail?: string; // 5:7 close-up, shown on hover
  placeholder?: boolean;
};

const s = (inStock: string[], soldOut: string[] = []): Size[] =>
  [...inStock.map((us) => ({ us, inStock: true })), ...soldOut.map((us) => ({ us, inStock: false }))].sort(
    (a, b) => parseFloat(a.us) - parseFloat(b.us),
  );

export const products: Product[] = [
  { slug: "asics-gel-kayano-14-black-silver", brand: "ASICS", model: "Gel-Kayano 14", colour: "Black / Pure Silver", price: 299.99, was: 335, sizes: s(["8", "8.5", "9.5"], ["10", "11"]) },
  { slug: "asics-gel-kayano-14-white-blue", brand: "ASICS", model: "Gel-Kayano 14", colour: "White / Light Blue", price: 299.99, was: 350, sizes: s(["6", "7.5", "8.5", "9.5", "10"]) },
  { slug: "asics-gel-kayano-14-grey-silver", brand: "ASICS", model: "Gel-Kayano 14", colour: "Grey / Silver", price: 299.99, was: 350, sizes: s(["7", "7.5", "8.5", "9.5", "10"]) },
  { slug: "asics-gel-kayano-14-white-silver", brand: "ASICS", model: "Gel-Kayano 14", colour: "White / Silver / Navy", price: 285, was: 335, sizes: s(["7", "7.5", "8.5", "10"], ["9.5"]) },
  { slug: "asics-gel-nyc-steel-blue", brand: "ASICS", model: "Gel-NYC", colour: "Steel Blue / Black", price: 285, was: 335, sizes: s(["8.5", "10"]) },
  { slug: "asics-gel-nyc-grey-silver", brand: "ASICS", model: "Gel-NYC", colour: "Grey / Silver", price: 249.99, was: 325, sizes: s(["7", "8.5", "10"], ["7.5", "9.5"]) },
  { slug: "asics-gel-1130-white-teal", brand: "ASICS", model: "Gel-1130", colour: "White / Teal", price: 274.99, was: 325, sizes: s(["6.5", "7.5", "8"]) },
  { slug: "asics-gel-1130-white-silver", brand: "ASICS", model: "Gel-1130", colour: "White / Pure Silver", price: 274.99, was: 325, sizes: s(["10", "11"]) },
  { slug: "asics-gel-1130-black", brand: "ASICS", model: "Gel-1130", colour: "Black / Graphite", price: 285, was: 335, sizes: s(["7", "7.5", "8.5", "9.5"]) },
  { slug: "new-balance-1000-blue", brand: "New Balance", model: "1000", colour: "Blue", price: 349.99, was: 450, sizes: s(["7", "7.5", "8.5"]) },
  { slug: "new-balance-1000-black-grey", brand: "New Balance", model: "1000", colour: "Black / Grey", price: 349.99, was: 450, sizes: s(["7", "7.5", "8.5"]) },
  { slug: "new-balance-9060-grey", brand: "New Balance", model: "9060", colour: "Grey", price: 245, was: 325, sizes: s(["8", "8.5", "9.5", "10"]) },
  { slug: "new-balance-9060-pink", brand: "New Balance", model: "9060", colour: "Pink", price: 234.99, was: 335, sizes: s(["8.5", "10", "10.5"], ["7", "7.5"]) },
  { slug: "nike-air-force-1-07-white", brand: "Nike", model: "Air Force 1 '07", colour: "Triple White", price: 249.99, was: 275, sizes: s(["8", "9", "9.5", "10", "11"]) },
  { slug: "adidas-campus-00s-grey", brand: "adidas", model: "Campus 00s", colour: "Grey / White", price: 234.99, was: 325, sizes: s(["6", "7", "8.5", "9.5", "10"]) },
  { slug: "platform-canvas-low-black", brand: "Snkrchoice", model: "Platform Canvas Low", colour: "Black / Cream", price: 99.99, was: 200, sizes: s(["7", "7.5", "8.5", "9.5", "10"]) },
  // Placeholders: replace with real stock (photo in /public/products, price, sizes) and remove `placeholder`.
  { slug: "coming-soon-1", brand: "Nike", model: "Next drop", colour: "Photo and price to follow", price: 0, sizes: [], placeholder: true },
  { slug: "coming-soon-2", brand: "New Balance", model: "Next drop", colour: "Photo and price to follow", price: 0, sizes: [], placeholder: true },
  { slug: "coming-soon-3", brand: "adidas", model: "Next drop", colour: "Photo and price to follow", price: 0, sizes: [], placeholder: true },
  { slug: "coming-soon-4", brand: "ASICS", model: "Next drop", colour: "Photo and price to follow", price: 0, sizes: [], placeholder: true },
];

for (const p of products)
  if (!p.placeholder) {
    p.image = `/products/${p.slug}.webp`;
    p.studio = `/studio/${p.slug}.webp`;
    p.detail = `/studio/${p.slug}-detail.webp`;
  }

export const forSale = products.filter((p) => !p.placeholder);
export const comingSoon = products.filter((p) => p.placeholder);
export const brands = ["ASICS", "New Balance", "Nike", "adidas"] as const;

export const productName = (p: Product) => (p.brand === "Snkrchoice" ? p.model : `${p.brand} ${p.model}`);
export const getProduct = (slug: string) => products.find((p) => p.slug === slug);
export const brandSlug = (b: string) => b.toLowerCase().replace(/\s+/g, "-");
export const lowestPrice = Math.min(...forSale.map((p) => p.price));
export const pairsInStock = forSale.length;

// Every US size in the catalogue, small to large.
export const allSizes = [...new Set(forSale.flatMap((p) => p.sizes.map((x) => x.us)))].sort((a, b) => parseFloat(a) - parseFloat(b));
export const hasSize = (p: Product, us: string) => p.sizes.some((x) => x.us === us && x.inStock);
export const isSoldOut = (p: Product) => !p.placeholder && !p.sizes.some((x) => x.inStock);

export const SITE = {
  name: "Export - Clothing",
  tagline: "Premium Men's Wear | Export Quality",
  bio: "Honesty is our identity",
  faith: "Allah is the Best Provider",
  facebook: "https://www.facebook.com/profile.php?id=61577239742593",
  phoneDisplay: "01974-377369",
  phoneIntl: "8801974377369",
  email: "exportclothing@gmail.com",
  tiktok: "expclothing01",
  address: "M Saifur Rahman Road (Central Road), Moulvi Bazar, Sylhet",
  addressShort: "Moulvi Bazar, Sylhet",
  hours: "Always open",
  followers: "65K",
  deliveryFee: 150,
  offerPrice: 1299,
};

export type Product = {
  slug: string;
  name: string;
  category: string;
  colour: string;
  colourHex: string;
  price: number; // DEMO price in BDT — Majed approved demo prices; must be replaced with real prices before pitching
  image: string;
  hiRes: boolean;
  featured?: boolean;
  collection: string;
};

export const PRODUCTS: Product[] = [
  { slug: "v-neck-sweater-vest-cream", name: "V-Neck Sweater Vest", category: "Sweater", colour: "Cream White", colourHex: "#EFE6D0", price: 650, image: "/images/939722196_122224529300907991_8538695433892087266_n.jpg", hiRes: false, collection: "V-Neck Sweater Vest Collection 2026" },
  { slug: "v-neck-sweater-vest-black", name: "V-Neck Sweater Vest", category: "Sweater", colour: "Classic Black", colourHex: "#1A1A1A", price: 650, image: "/images/939722089_122224529390907991_5801240967804652950_n.jpg", hiRes: false, collection: "V-Neck Sweater Vest Collection 2026" },
  { slug: "graphic-tee-lens-57", name: "Graphic Full-Sleeve Tee — LENS 57", category: "Graphic Tee", colour: "Premium Off-White", colourHex: "#F2EFE6", price: 550, image: "/images/939584131_122224533116907991_9161477616572872227_n.jpg", hiRes: false, collection: "Graphic Full Sleeve T-Shirt Collection 2026" },
  { slug: "graphic-tee-spider", name: "Graphic Full-Sleeve Tee — Spider", category: "Graphic Tee", colour: "Classic Black", colourHex: "#1A1A1A", price: 550, image: "/images/939705861_122224533428907991_1164754475690073804_n.jpg", hiRes: false, collection: "Graphic Full Sleeve T-Shirt Collection 2026" },
  { slug: "knitwear-sweater-band", name: "Knitwear Sweater", category: "Sweater", colour: "Black & White", colourHex: "#2B2B2B", price: 950, image: "/images/939767649_122224537400907991_6460285608866691490_n.jpg", hiRes: false, collection: "Knitwear Sweater Collection 2026" },
  { slug: "premium-hoodie-beige", name: "Premium Hoodie", category: "Hoodie", colour: "Beige", colourHex: "#D8CBB0", price: 850, image: "/images/939739587_122224538564907991_7932758946357143815_n.jpg", hiRes: false, collection: "Graphic Hoodie Collection 2026" },
  { slug: "cropped-jacket-cream-check", name: "Cropped Jacket — Check Collar", category: "Jacket", colour: "Cream White", colourHex: "#EFE6D0", price: 1150, image: "/images/939722206_122224540406907991_4599655661794692181_n.jpg", hiRes: false, collection: "Cropped Jacket Collection 2026" },
  { slug: "cropped-jacket-mocha", name: "Cropped Jacket", category: "Jacket", colour: "Mocha Brown", colourHex: "#7A5230", price: 1150, image: "/images/939705629_122224540586907991_6331013012038742456_n.jpg", hiRes: false, collection: "Cropped Jacket Collection 2026" },
  { slug: "henley-wine-maroon", name: "Textured Henley Sweatshirt", category: "Henley", colour: "Wine Maroon", colourHex: "#7A1E2B", price: 750, image: "/images/939584093_122224541522907991_7550712134740341454_n__1.jpg", hiRes: true, featured: true, collection: "Textured Henley Sweatshirt Collection 2026" },
  { slug: "henley-charcoal", name: "Textured Henley Sweatshirt", category: "Henley", colour: "Charcoal Grey", colourHex: "#3A3A3A", price: 750, image: "/images/939721233_122224541462907991_1675006539728072469_n.jpg", hiRes: true, featured: true, collection: "Textured Henley Sweatshirt Collection 2026" },
  { slug: "henley-mauve", name: "Textured Henley Sweatshirt", category: "Henley", colour: "Mauve Brown", colourHex: "#8A6B6B", price: 750, image: "/images/939741032_122224541564907991_2791542453010498432_n.jpg", hiRes: true, featured: true, collection: "Textured Henley Sweatshirt Collection 2026" },
  { slug: "henley-black", name: "Textured Henley Sweatshirt", category: "Henley", colour: "Classic Black", colourHex: "#1A1A1A", price: 750, image: "/images/939738805_122224541540907991_2682814462589422266_n.jpg", hiRes: true, featured: true, collection: "Textured Henley Sweatshirt Collection 2026" },
];

export const CATEGORIES = ["All", "Henley", "Sweater", "Hoodie", "Jacket", "Graphic Tee"];
export const SIZES = ["S", "M", "L", "XL", "XXL", "XXXL"];

export const BUNDLE = {
  slug: "offer-bundle-4",
  name: "Winter Mega Offer — Any 4 Items",
  tagline: "Buy 3 Get 1 Free",
  price: 1299,
  image: "/images/939584093_122224541522907991_7550712134740341454_n__1.jpg",
};

export const fmt = (n: number) => `৳${n.toLocaleString("en-IN")}`;

export type CartItem = { slug: string; size: string; qty: number; bundleNames?: string[] };

export function productBySlug(slug: string): Product | undefined {
  return PRODUCTS.find((p) => p.slug === slug);
}

export function itemPrice(item: CartItem): number {
  if (item.slug === BUNDLE.slug) return BUNDLE.price;
  return productBySlug(item.slug)?.price ?? 0;
}

export function itemName(item: CartItem): string {
  if (item.slug === BUNDLE.slug) return `${BUNDLE.name} (${item.bundleNames?.join(", ") ?? ""})`;
  const p = productBySlug(item.slug);
  return p ? `${p.name} — ${p.colour}` : item.slug;
}

export function itemImage(item: CartItem): string {
  if (item.slug === BUNDLE.slug) return BUNDLE.image;
  return productBySlug(item.slug)?.image ?? "/images/logo.jpg";
}

export function bundleOffer(items: CartItem[]): { eligible: boolean; groups: number; discount: number; freeItems: string[] } {
  // Buy 3 get 1 free: expand regular items into units, sort price desc,
  // every group of 4 gives the cheapest unit in that group free.
  const units: { price: number; name: string }[] = [];
  for (const it of items) {
    if (it.slug === BUNDLE.slug) continue;
    const p = productBySlug(it.slug);
    if (!p) continue;
    for (let i = 0; i < it.qty; i++) units.push({ price: p.price, name: `${p.name} — ${p.colour}` });
  }
  units.sort((a, b) => b.price - a.price);
  const groups = Math.floor(units.length / 4);
  let discount = 0;
  const freeItems: string[] = [];
  for (let g = 0; g < groups; g++) {
    const group = units.slice(g * 4, g * 4 + 4);
    const cheapest = group[group.length - 1];
    discount += cheapest.price;
    freeItems.push(cheapest.name);
  }
  return { eligible: groups > 0, groups, discount, freeItems };
}

export type Order = {
  id: string;
  items: { slug: string; name: string; size: string; qty: number; price: number; image: string }[];
  subtotal: number;
  discount: number;
  delivery: number;
  total: number;
  customer: { name: string; phone: string; address: string; district: string; note: string };
  date: string;
  via: "onsite";
};

const CART_KEY = "exportclothing-cart";
const ORDERS_KEY = "exportclothing-orders";

export function loadCart(): CartItem[] {
  if (typeof window === "undefined") return [];
  try { return JSON.parse(localStorage.getItem(CART_KEY) || "[]"); } catch { return []; }
}
export function saveCart(items: CartItem[]) {
  try { localStorage.setItem(CART_KEY, JSON.stringify(items)); } catch { /* ignore */ }
}
export function loadOrders(): Order[] {
  if (typeof window === "undefined") return [];
  try { return JSON.parse(localStorage.getItem(ORDERS_KEY) || "[]"); } catch { return []; }
}
export function saveOrder(order: Order) {
  const all = loadOrders();
  all.unshift(order);
  try { localStorage.setItem(ORDERS_KEY, JSON.stringify(all.slice(0, 20))); } catch { /* ignore */ }
}
export function newOrderId(): string {
  return `EC-2026-${String(Math.floor(1000 + Math.random() * 9000))}`;
}

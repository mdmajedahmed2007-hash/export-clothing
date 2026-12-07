import { notFound } from "next/navigation";
import { PRODUCTS, productBySlug } from "@/lib/site";
import ProductDetail from "@/components/ProductDetail";

export function generateStaticParams() {
  return PRODUCTS.map((p) => ({ slug: p.slug }));
}

export function generateMetadata({ params }: { params: { slug: string } }) {
  const p = productBySlug(params.slug);
  if (!p) return { title: "পণ্য পাওয়া যায়নি" };
  return { title: `${p.name} — ${p.colour} | Export - Clothing`, description: `${p.nameBn} (${p.colour}) — ${p.collection}। ডেমো মূল্য ৳${p.price}। সাইজ S–XXXL। Moulvi Bazar, Sylhet।` };
}

export default function ProductPage({ params }: { params: { slug: string } }) {
  const p = productBySlug(params.slug);
  if (!p) notFound();
  const related = PRODUCTS.filter((x) => x.slug !== p.slug && x.category === p.category).slice(0, 4);
  const more = related.length ? related : PRODUCTS.filter((x) => x.slug !== p.slug).slice(0, 4);
  return <ProductDetail p={p} related={more} />;
}

import Link from "next/link";
import { fmt, type Product } from "@/lib/site";

export default function ProductCard({ p }: { p: Product }) {
  return (
    <article className="card-lift group flex flex-col overflow-hidden rounded-2xl border border-plum-100 bg-white shadow-sm transition-all duration-300">
      <Link href={`/product/${p.slug}`} className="block bg-plum-50">
        <img
          src={p.image}
          alt={`${p.name} — ${p.colour}`}
          width={360}
          height={360}
          loading="lazy"
          className="mx-auto aspect-square w-full max-w-[360px] object-cover transition-transform duration-700 ease-out group-hover:scale-110"
        />
      </Link>
      <div className="flex flex-1 flex-col p-4">
        <p className="text-[11px] font-bold uppercase tracking-widest text-gold-600">{p.category} &middot; {p.colour}</p>
        <h3 className="mt-1 font-display text-base font-bold leading-snug text-plum-900">
          <Link href={`/product/${p.slug}`} className="transition-colors group-hover:text-plum-700">{p.name}</Link>
        </h3>
        <div className="mt-3 flex items-end justify-between gap-2">
          <p className="leading-none">
            <span className="block font-display text-xl font-bold text-plum-900">{fmt(p.price)}</span>
            <span className="mt-1 inline-block rounded-full bg-gold-300/40 px-2 py-0.5 text-[11px] font-bold text-plum-900">Demo Price</span>
          </p>
          <span className="rounded-full bg-plum-900 px-3 py-1.5 text-xs font-bold text-white">Limited Stock</span>
        </div>
        <Link href={`/product/${p.slug}`} className="btn-shine mt-4 rounded-full border-2 border-plum-900 py-2.5 text-center text-sm font-bold text-plum-900 transition-all duration-300 hover:bg-plum-900 hover:text-white active:scale-[0.98]">View Details</Link>
      </div>
    </article>
  );
}

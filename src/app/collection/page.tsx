"use client";
import { useMemo, useState } from "react";
import ProductCard from "@/components/ProductCard";
import { CATEGORIES, PRODUCTS, fmt } from "@/lib/site";

type Sort = "featured" | "low" | "high" | "name";

export default function CollectionPage() {
  const [cat, setCat] = useState("সব");
  const [sort, setSort] = useState<Sort>("featured");

  const list = useMemo(() => {
    let l = cat === "সব" ? [...PRODUCTS] : PRODUCTS.filter((p) => p.category === cat);
    if (sort === "low") l.sort((a, b) => a.price - b.price);
    if (sort === "high") l.sort((a, b) => b.price - a.price);
    if (sort === "name") l.sort((a, b) => a.name.localeCompare(b.name));
    return l;
  }, [cat, sort]);

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6">
      <p className="text-xs font-bold uppercase tracking-[0.3em] text-gold-600">WINTER COLLECTION 2026</p>
      <h1 className="mt-2 font-display text-4xl font-black text-plum-900 sm:text-5xl">সব কালেকশন</h1>
      <p className="mt-3 max-w-2xl text-ink-muted">১২টি প্রিমিয়াম শীতের পোশাক। ক্যাটাগরি বেছে নিন, দাম অনুযায়ী সাজান। সব দাম ডেমো মূল্য।</p>

      <div className="mt-8 flex flex-wrap items-center gap-3">
        <div className="flex flex-wrap gap-2" role="group" aria-label="ক্যাটাগরি">
          {CATEGORIES.map((c) => (
            <button key={c} type="button" onClick={() => setCat(c)} aria-pressed={cat === c} className={`rounded-full px-4 py-2 text-sm font-bold transition-colors ${cat === c ? "bg-plum-900 text-white" : "border border-plum-100 bg-white text-plum-900 hover:border-plum-900"}`}>{c}</button>
          ))}
        </div>
        <label className="ml-auto flex items-center gap-2 text-sm font-semibold text-ink-soft">
          সাজান:
          <select value={sort} onChange={(e) => setSort(e.target.value as Sort)} className="rounded-full border border-plum-100 bg-white px-4 py-2 text-sm font-bold text-plum-900">
            <option value="featured">ফিচার করা</option>
            <option value="low">দাম: কম থেকে বেশি</option>
            <option value="high">দাম: বেশি থেকে কম</option>
            <option value="name">নাম অনুযায়ী</option>
          </select>
        </label>
      </div>

      <p className="mt-6 text-sm text-ink-muted" aria-live="polite">{list.length}টি পণ্য দেখাচ্ছি</p>
      <div className="mt-4 grid grid-cols-2 gap-4 sm:gap-6 lg:grid-cols-4">
        {list.map((p) => <ProductCard key={p.slug} p={p} />)}
      </div>

      <div className="mt-12 rounded-3xl bg-plum-900 p-8 text-center text-white">
        <h2 className="font-display text-2xl font-bold sm:text-3xl">৩ কিনলে ১ ফ্রি — যেকোনো ৪টি মাত্র {fmt(1299)}</h2>
        <p className="mx-auto mt-2 max-w-xl text-white/75">এই কালেকশনের যেকোনো ৪টি পোশাক মিলিয়ে অফারটি নিতে পারেন। ডেলিভারি চার্জ ৳১৫০।</p>
        <a href="/offer" className="mt-6 inline-block rounded-full bg-gold-400 px-7 py-3.5 font-bold text-plum-950 transition-transform hover:scale-105">অফারটি দেখুন →</a>
      </div>
    </div>
  );
}

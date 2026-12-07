"use client";
import Link from "next/link";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { useCart } from "@/components/CartProvider";
import ProductCard from "@/components/ProductCard";
import { SIZES, SITE, fmt, waLink, type Product } from "@/lib/site";

export default function ProductDetail({ p, related }: { p: Product; related: Product[] }) {
  const { add } = useCart();
  const router = useRouter();
  const [size, setSize] = useState<string>("");
  const [qty, setQty] = useState(1);
  const [added, setAdded] = useState(false);
  const [error, setError] = useState("");

  const handleAdd = () => {
    if (!size) { setError("দয়া করে একটি সাইজ বেছে নিন।"); return; }
    setError("");
    add({ slug: p.slug, size, qty });
    setAdded(true);
    window.setTimeout(() => setAdded(false), 2500);
  };
  const buyNow = () => {
    if (!size) { setError("দয়া করে একটি সাইজ বেছে নিন।"); return; }
    add({ slug: p.slug, size, qty });
    router.push("/checkout");
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6">
      <nav aria-label="ব্রেডক্রাম্ব" className="text-sm text-ink-muted">
        <Link href="/" className="hover:text-plum-900">হোম</Link> &nbsp;/&nbsp; <Link href="/collection" className="hover:text-plum-900">কালেকশন</Link> &nbsp;/&nbsp; <span className="font-semibold text-plum-900">{p.name}</span>
      </nav>

      <div className="mt-6 grid gap-10 lg:grid-cols-2">
        <div>
          <div className="overflow-hidden rounded-[2rem] border border-plum-100 bg-plum-50 shadow-sm">
            <img src={p.image} alt={`${p.name} — ${p.colour}`} width={p.hiRes ? 675 : 360} height={p.hiRes ? 900 : 360} className={`mx-auto w-full object-cover ${p.hiRes ? "aspect-[3/4] max-w-[540px]" : "aspect-square max-w-[420px]"}`} />
          </div>
          <p className="mt-3 text-center text-xs text-ink-muted">ছবি: দোকানের আসল পণ্যের ছবি</p>
        </div>

        <div>
          <p className="text-xs font-bold uppercase tracking-[0.3em] text-gold-600">{p.collection}</p>
          <h1 className="mt-2 font-display text-4xl font-black leading-tight text-plum-900 sm:text-5xl">{p.name}</h1>
          <p className="mt-2 text-lg text-ink-muted">{p.nameBn} — {p.colour}</p>

          <div className="mt-5 flex items-end gap-3">
            <p className="font-display text-4xl font-black text-plum-900">{fmt(p.price)}</p>
            <span className="mb-1 rounded-full bg-gold-300/40 px-3 py-1 text-xs font-bold text-plum-900">ডেমো মূল্য</span>
          </div>
          <p className="mt-2 text-sm text-ink-muted">এই দামটি ডেমো — আসল দাম পিচের আগে দোকানের মালিকের কাছ থেকে নিশ্চিত করে বসাতে হবে।</p>

          <div className="mt-6 rounded-2xl border-2 border-gold-400/70 bg-gold-300/10 p-4">
            <p className="font-bold text-plum-900">🎁 বান্ডেল অফার: ৩ কিনলে ১ ফ্রি</p>
            <p className="mt-1 text-sm text-ink-soft">যেকোনো ৪টি পোশাক মাত্র ৳১,২৯৯ — এই পণ্যটিসহ আরও ৩টি বেছে নিন। <Link href="/offer" className="font-bold text-plum-900 underline">অফারটি দেখুন →</Link></p>
          </div>

          <div className="mt-7">
            <div className="flex items-center justify-between">
              <label id="size-label" className="text-sm font-bold text-plum-900">সাইজ বেছে নিন <span className="text-red-600">*</span></label>
              <span className="text-xs text-ink-muted">সাইজ: S – XXXL</span>
            </div>
            <div className="mt-3 flex flex-wrap gap-2" role="group" aria-labelledby="size-label">
              {SIZES.map((s) => (
                <button key={s} type="button" onClick={() => { setSize(s); setError(""); }} aria-pressed={size === s} className={`h-12 min-w-12 rounded-xl border-2 px-4 text-base font-bold transition-colors ${size === s ? "border-plum-900 bg-plum-900 text-white" : "border-plum-100 bg-white text-plum-900 hover:border-plum-900"}`}>{s}</button>
              ))}
            </div>
            {error && <p role="alert" className="mt-2 text-sm font-bold text-red-600">{error}</p>}
            <details className="mt-3 text-sm text-ink-muted">
              <summary className="cursor-pointer font-semibold text-plum-900">সাইজ গাইড দেখুন</summary>
              <table className="mt-3 w-full border-collapse text-left text-sm">
                <thead><tr className="border-b-2 border-plum-100"><th className="py-2 pr-2">সাইজ</th><th className="py-2 pr-2">বুক (ইঞ্চি)</th><th className="py-2">লম্বা (ইঞ্চি)</th></tr></thead>
                <tbody>
                  {[["S", "৩৮", "২৬"], ["M", "৪০", "২৭"], ["L", "৪২", "২৮"], ["XL", "৪৪", "২৯"], ["XXL", "৪৬", "৩০"], ["XXXL", "৪৮", "৩১"]].map(([a, b, c]) => (
                    <tr key={a} className="border-b border-plum-50"><td className="py-2 pr-2 font-bold">{a}</td><td className="py-2 pr-2">{b}</td><td className="py-2">{c}</td></tr>
                  ))}
                </tbody>
              </table>
              <p className="mt-2 text-xs">সাইজ মাপটি সাধারণ ধারণা — আসল মাপ দোকান থেকে নিশ্চিত করে নিন।</p>
            </details>
          </div>

          <div className="mt-7 flex items-center gap-3">
            <label htmlFor="qty" className="text-sm font-bold text-plum-900">সংখ্যা</label>
            <div className="flex items-center rounded-full border-2 border-plum-100">
              <button type="button" aria-label="সংখ্যা কমান" onClick={() => setQty(Math.max(1, qty - 1))} className="h-12 w-12 text-xl font-bold text-plum-900">−</button>
              <input id="qty" type="text" inputMode="numeric" value={qty} readOnly className="w-10 text-center text-base font-bold" aria-label="সংখ্যা" />
              <button type="button" aria-label="সংখ্যা বাড়ান" onClick={() => setQty(Math.min(10, qty + 1))} className="h-12 w-12 text-xl font-bold text-plum-900">+</button>
            </div>
            <p className="text-sm text-ink-muted">মোট: <strong className="text-plum-900">{fmt(p.price * qty)}</strong> (ডেমো মূল্য)</p>
          </div>

          <div className="mt-7 flex flex-col gap-3 sm:flex-row">
            <button type="button" onClick={handleAdd} className="flex-1 rounded-full border-2 border-plum-900 py-4 text-base font-bold text-plum-900 transition-colors hover:bg-plum-900 hover:text-white">
              {added ? "✓ কার্টে যোগ হয়েছে" : "কার্টে যোগ করুন"}
            </button>
            <button type="button" onClick={buyNow} className="flex-1 rounded-full bg-gold-400 py-4 text-base font-bold text-plum-950 shadow-lg transition-transform hover:scale-[1.02]">এখনই কিনুন →</button>
          </div>
          <a
            href={waLink(`আসসালামু আলাইকুম, Export - Clothing থেকে অর্ডার করতে চাই।\nপণ্য: ${p.name} — ${p.colour}\nসাইজ: ${size || "জানাবো"}\nসংখ্যা: ${qty}\nডেমো মূল্য: ${fmt(p.price * qty)}`)}
            target="_blank" rel="noopener noreferrer"
            className="mt-3 flex items-center justify-center gap-2 rounded-full bg-[#25D366] py-4 text-base font-bold text-white shadow-lg transition-transform hover:scale-[1.01]"
          >
            WhatsApp-এ সরাসরি অর্ডার করুন — {SITE.phoneDisplay}
          </a>
          <p className="mt-2 text-center text-xs text-ink-muted">সাইজ না বেছে থাকলে WhatsApp-এ সাইজ জানিয়ে দিন।</p>
          {added && <p className="mt-3 text-sm font-bold text-green-700" role="status">পণ্যটি কার্টে যোগ হয়েছে। <Link href="/cart" className="underline">কার্ট দেখুন →</Link></p>}

          <ul className="mt-8 space-y-3 border-t border-plum-100 pt-6 text-sm text-ink-soft">
            <li>✓ <strong className="text-plum-900">সীমিত স্টক</strong> — দোকানের পোস্টে যেমন বলা আছে।</li>
            <li>✓ <strong className="text-plum-900">সারা দেশে হোম ডেলিভারি</strong> — ডেলিভারি চার্জ ৳১৫০।</li>
            <li>✓ <strong className="text-plum-900">WhatsApp-এ অর্ডার</strong> — {SITE.phoneDisplay}। অর্ডার নম্বরসহ মেসেজ পাঠালেই দোকান কনফার্ম করবে।</li>
            <li>✓ <strong className="text-plum-900">দোকান:</strong> {SITE.address} — সবসময় খোলা।</li>
          </ul>
        </div>
      </div>

      <section className="mt-16">
        <h2 className="font-display text-3xl font-black text-plum-900">একই ধরনের আরও পণ্য</h2>
        <div className="mt-6 grid grid-cols-2 gap-4 sm:gap-6 lg:grid-cols-4">
          {related.map((r) => <ProductCard key={r.slug} p={r} />)}
        </div>
      </section>
    </div>
  );
}

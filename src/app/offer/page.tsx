"use client";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useMemo, useState } from "react";
import { useCart } from "@/components/CartProvider";
import { BUNDLE, PRODUCTS, SITE, fmt } from "@/lib/site";

export default function OfferPage() {
  const { add } = useCart();
  const router = useRouter();
  const [picked, setPicked] = useState<string[]>([]);
  const [size, setSize] = useState("M");
  const [added, setAdded] = useState(false);

  const pickedProducts = useMemo(() => picked.map((s) => PRODUCTS.find((p) => p.slug === s)!).filter(Boolean), [picked]);
  const singleTotal = pickedProducts.reduce((a, p) => a + p.price, 0);
  const savings = picked.length === 4 ? singleTotal - BUNDLE.price : 0;

  const toggle = (slug: string) => {
    setPicked((prev) => prev.includes(slug) ? prev.filter((s) => s !== slug) : prev.length >= 4 ? prev : [...prev, slug]);
  };

  const addBundle = () => {
    if (picked.length !== 4) return;
    add({ slug: BUNDLE.slug, size: `বান্ডেল (${size})`, qty: 1, bundleNames: pickedProducts.map((p) => `${p.name} — ${p.colour}`) });
    setAdded(true);
    window.setTimeout(() => router.push("/cart"), 900);
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6">
      <div className="overflow-hidden rounded-[2rem] bg-gradient-to-br from-plum-900 via-plum-800 to-plum-950 px-6 py-12 text-white sm:px-12">
        <p className="inline-block rounded-full bg-gold-400 px-4 py-1.5 text-xs font-bold tracking-widest text-plum-950">সীমিত সময়ের অফার · LIMITED STOCK</p>
        <h1 className="mt-4 font-display text-4xl font-black leading-tight sm:text-6xl">৩ কিনলে ১ ফ্রি<span className="text-gold-400">।</span></h1>
        <p className="mt-4 max-w-2xl text-lg text-white/80">
          যেকোনো <strong className="text-white">৪টি</strong> প্রিমিয়াম পোশাক মাত্র <strong className="font-display text-2xl text-gold-400">৳১,২৯৯</strong>।
          একই ডিজাইন নিতে হবে না — নিজের পছন্দমতো যেকোনো ৪টি বেছে নিন। সাইজ S থেকে XXXL।
        </p>
        <div className="mt-6 flex flex-wrap gap-6 text-sm text-white/75">
          <p>🚚 সারা দেশে হোম ডেলিভারি</p><p>💰 ডেলিভারি চার্জ ৳১৫০</p><p>📱 অর্ডার: WhatsApp {SITE.phoneDisplay}</p>
        </div>
      </div>

      <h2 className="mt-12 font-display text-3xl font-black text-plum-900">আপনার ৪টি বেছে নিন <span className="text-gold-600">({picked.length}/৪)</span></h2>
      <p className="mt-2 text-ink-muted">৪টি বাছাই করলেই বান্ডেল কার্টে যোগ হবে — একক ডেমো দামের বদলে পুরো বান্ডেল ৳১,২৯৯।</p>

      <div className="mt-6">
        <label htmlFor="bundle-size" className="text-sm font-bold text-plum-900">সবার জন্য একই সাইজ (প্রয়োজনে WhatsApp-এ আলাদা সাইজ জানাবেন)</label>
        <select id="bundle-size" value={size} onChange={(e) => setSize(e.target.value)} className="mt-2 rounded-full border-2 border-plum-100 bg-white px-5 py-3 font-bold text-plum-900">
          {["S", "M", "L", "XL", "XXL", "XXXL"].map((s) => <option key={s} value={s}>{s}</option>)}
        </select>
      </div>

      <div className="mt-6 grid grid-cols-2 gap-4 sm:gap-6 lg:grid-cols-4">
        {PRODUCTS.map((p) => {
          const on = picked.includes(p.slug);
          const disabled = !on && picked.length >= 4;
          return (
            <button key={p.slug} type="button" onClick={() => toggle(p.slug)} disabled={disabled} aria-pressed={on} className={`card-lift relative overflow-hidden rounded-2xl border-2 bg-white text-left shadow-sm transition-all ${on ? "border-gold-400 ring-4 ring-gold-400/30" : "border-plum-100"} ${disabled ? "opacity-50" : ""}`}>
              <img src={p.image} alt={`${p.name} — ${p.colour}`} width={360} height={360} loading="lazy" className="aspect-square w-full max-w-[360px] object-cover" />
              {on && <span className="absolute right-3 top-3 flex h-9 w-9 items-center justify-center rounded-full bg-gold-400 text-lg font-black text-plum-950">✓</span>}
              <span className="absolute left-3 top-3 rounded-full bg-plum-900/85 px-3 py-1 text-xs font-bold text-white">#{picked.indexOf(p.slug) + 1 || "—"}</span>
              <span className="block p-4">
                <span className="block text-[11px] font-bold uppercase tracking-widest text-gold-600">{p.category} · {p.colour}</span>
                <span className="mt-1 block font-display text-base font-bold leading-snug text-plum-900">{p.name}</span>
                <span className="mt-1 block text-sm text-ink-muted">{fmt(p.price)} <span className="text-xs">(ডেমো মূল্য)</span></span>
              </span>
            </button>
          );
        })}
      </div>

      <div className="sticky bottom-20 z-30 mt-10 rounded-2xl border-2 border-gold-400 bg-white p-6 shadow-2xl md:bottom-6">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <p className="text-sm text-ink-muted">
              {picked.length < 4 ? <>আরও <strong className="text-plum-900">{4 - picked.length}টি</strong> বেছে নিলেই বান্ডেল হবে</> : <>৪টি বাছাই সম্পূর্ণ — একক দামে মোট {fmt(singleTotal)}, বান্ডেলে <strong className="text-plum-900">{fmt(BUNDLE.price)}</strong> (সাশ্রয় {fmt(savings)})</>}
            </p>
            <p className="mt-1 font-display text-2xl font-black text-plum-900">বান্ডেল: {fmt(BUNDLE.price)} <span className="text-sm font-normal text-ink-muted">+ ডেলিভারি ৳১৫০ = {fmt(BUNDLE.price + SITE.deliveryFee)}</span></p>
          </div>
          <button type="button" onClick={addBundle} disabled={picked.length !== 4} className="rounded-full bg-gold-400 px-8 py-4 text-base font-bold text-plum-950 shadow-lg transition-transform hover:scale-105 disabled:cursor-not-allowed disabled:opacity-40">
            {added ? "✓ কার্টে যোগ হয়েছে…" : "বান্ডেল কার্টে যোগ করুন →"}
          </button>
        </div>
        <p className="mt-3 text-xs text-ink-muted">অফারের নিয়ম দোকানের ফেসবুক পোস্ট (৪ ডিসেম্বর ২০২৬) থেকে নেওয়া। ডেমো মূল্য — আসল দাম পিচের আগে বসাতে হবে।</p>
      </div>

      <div className="mt-10 text-center">
        <Link href="/collection" className="font-bold text-plum-900 underline">সব কালেকশন দেখুন →</Link>
      </div>
    </div>
  );
}

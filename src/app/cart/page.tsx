"use client";
import Link from "next/link";
import { useCart } from "@/components/CartProvider";
import { BUNDLE, SITE, fmt, itemImage, itemName, itemPrice } from "@/lib/site";

export default function CartPage() {
  const { items, subtotal, setQty, remove, clear } = useCart();
  const delivery = items.length ? SITE.deliveryFee : 0;
  const regularUnits = items.filter((i) => i.slug !== BUNDLE.slug).reduce((a, i) => a + i.qty, 0);
  const needMore = Math.max(0, 4 - regularUnits);

  if (items.length === 0) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-20 text-center sm:px-6">
        <p className="text-6xl" aria-hidden>🛒</p>
        <h1 className="mt-4 font-display text-4xl font-black text-plum-900">কার্ট খালি</h1>
        <p className="mt-3 text-ink-muted">এখনো কিছু যোগ করেননি। শীতের কালেকশন থেকে পছন্দের পোশাক বেছে নিন।</p>
        <Link href="/collection" className="mt-8 inline-block rounded-full bg-plum-900 px-8 py-3.5 font-bold text-white">কালেকশন দেখুন →</Link>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-5xl px-4 py-10 sm:px-6">
      <h1 className="font-display text-4xl font-black text-plum-900">আপনার কার্ট</h1>
      <p className="mt-2 text-ink-muted">{items.reduce((a, i) => a + i.qty, 0)}টি পণ্য — সব দাম ডেমো মূল্য।</p>

      {/* Bundle progress */}
      <div className="mt-6 rounded-2xl border-2 border-gold-400/70 bg-gold-300/10 p-5">
        {needMore > 0 ? (
          <>
            <p className="font-bold text-plum-900">🎁 আরও {needMore}টা নিলেই ৪টা {fmt(BUNDLE.price)}!</p>
            <p className="mt-1 text-sm text-ink-soft">৩ কিনলে ১ ফ্রি — যেকোনো ৪টি পোশাক মাত্র ৳১,২৯৯। চেকআউটে সবচেয়ে কম দামেরটা ফ্রি হবে।</p>
            <div className="mt-3 h-3 overflow-hidden rounded-full bg-white" role="progressbar" aria-valuenow={regularUnits} aria-valuemin={0} aria-valuemax={4} aria-label="বান্ডেলের অগ্রগতি">
              <div className="h-full rounded-full bg-gold-400 transition-all" style={{ width: `${(regularUnits / 4) * 100}%` }} />
            </div>
            <p className="mt-2 text-xs font-bold text-plum-900">{regularUnits}/৪টি বাছাই হয়েছে</p>
            <Link href="/offer" className="mt-3 inline-block font-bold text-plum-900 underline">অফার পেজ থেকে ৪টি বেছে নিন →</Link>
          </>
        ) : (
          <>
            <p className="font-bold text-plum-900">🎉 অভিনন্দন! আপনার কার্টে ৪টি+ পোশাক আছে।</p>
            <p className="mt-1 text-sm text-ink-soft">চেকআউটে <strong>৩+১ বান্ডেল অফার</strong> প্রয়োগ করুন — প্রতি ৪টির মধ্যে সবচেয়ে কম দামেরটা ফ্রি হবে।</p>
            <Link href="/checkout" className="mt-3 inline-block rounded-full bg-gold-400 px-6 py-2.5 text-sm font-bold text-plum-950">চেকআউটে অফার নিন →</Link>
          </>
        )}
      </div>

      <ul className="mt-8 space-y-4">
        {items.map((item) => (
          <li key={`${item.slug}|${item.size}`} className="flex gap-4 rounded-2xl border border-plum-100 bg-white p-4 shadow-sm">
            <img src={itemImage(item)} alt={itemName(item)} width={96} height={96} className="h-24 w-24 shrink-0 rounded-xl object-cover" />
            <div className="min-w-0 flex-1">
              <p className="font-display text-base font-bold leading-snug text-plum-900">{itemName(item)}</p>
              <p className="mt-0.5 text-sm text-ink-muted">সাইজ: {item.size} · একক: {fmt(itemPrice(item))} <span className="text-xs">(ডেমো মূল্য)</span></p>
              {item.bundleNames && <p className="mt-0.5 text-xs text-ink-muted">বান্ডেলের ৪টি: {item.bundleNames.join(" · ")}</p>}
              <div className="mt-3 flex flex-wrap items-center gap-3">
                <div className="flex items-center rounded-full border border-plum-100">
                  <button type="button" aria-label="সংখ্যা কমান" onClick={() => setQty(item.slug, item.size, item.qty - 1)} className="h-9 w-9 text-lg font-bold text-plum-900">−</button>
                  <span className="w-8 text-center text-sm font-bold">{item.qty}</span>
                  <button type="button" aria-label="সংখ্যা বাড়ান" onClick={() => setQty(item.slug, item.size, item.qty + 1)} className="h-9 w-9 text-lg font-bold text-plum-900">+</button>
                </div>
                <button type="button" onClick={() => remove(item.slug, item.size)} className="text-sm font-bold text-red-600 underline">সরান</button>
                <p className="ml-auto font-display text-lg font-bold text-plum-900">{fmt(itemPrice(item) * item.qty)}</p>
              </div>
            </div>
          </li>
        ))}
      </ul>

      <div className="mt-8 rounded-2xl border border-plum-100 bg-white p-6 shadow-sm">
        <dl className="space-y-2 text-ink-soft">
          <div className="flex justify-between"><dt>পণ্যের মোট</dt><dd className="font-bold text-plum-900">{fmt(subtotal)}</dd></div>
          <div className="flex justify-between"><dt>ডেলিভারি চার্জ</dt><dd className="font-bold text-plum-900">{fmt(delivery)}</dd></div>
          <div className="flex justify-between border-t border-plum-100 pt-3 text-lg"><dt className="font-bold text-plum-900">সর্বমোট</dt><dd className="font-display font-black text-plum-900">{fmt(subtotal + delivery)}</dd></div>
        </dl>
        <p className="mt-2 text-xs text-ink-muted">সব দাম ডেমো মূল্য — আসল দাম পিচের আগে বসাতে হবে।</p>
        <div className="mt-6 flex flex-col gap-3 sm:flex-row">
          <Link href="/checkout" className="flex-1 rounded-full bg-gold-400 py-4 text-center text-base font-bold text-plum-950 shadow-lg transition-transform hover:scale-[1.02]">চেকআউট করুন →</Link>
          <Link href="/collection" className="flex-1 rounded-full border-2 border-plum-900 py-4 text-center text-base font-bold text-plum-900">আরও কিনুন</Link>
        </div>
        <button type="button" onClick={clear} className="mt-4 w-full text-sm font-bold text-red-600 underline">কার্ট খালি করুন</button>
      </div>
    </div>
  );
}

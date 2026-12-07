"use client";
import Link from "next/link";
import { Suspense, useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import { SITE, fmt, loadOrders, type Order } from "@/lib/site";

function TrackInner() {
  const params = useSearchParams();
  const [ref, setRef] = useState(params.get("ref") ?? "");
  const [order, setOrder] = useState<Order | null>(null);
  const [searched, setSearched] = useState(false);

  useEffect(() => {
    const r = params.get("ref");
    if (r) { setRef(r); setOrder(loadOrders().find((o) => o.id === r) ?? null); setSearched(true); }
  }, [params]);

  const search = (e: React.FormEvent) => {
    e.preventDefault();
    const r = ref.trim().toUpperCase();
    setOrder(loadOrders().find((o) => o.id === r) ?? null);
    setSearched(true);
  };

  return (
    <div className="mx-auto max-w-3xl px-4 py-10 sm:px-6">
      <h1 className="font-display text-4xl font-black text-plum-900">অর্ডার ট্র্যাক করুন</h1>
      <p className="mt-2 text-ink-muted">অর্ডার নম্বর দিন (যেমন: EC-2026-1234)। অর্ডারটি এই ব্রাউজারে সংরক্ষিত থাকে।</p>

      <form onSubmit={search} className="mt-8 flex flex-col gap-3 rounded-2xl border border-plum-100 bg-white p-6 shadow-sm sm:flex-row">
        <label htmlFor="ref" className="sr-only">অর্ডার নম্বর</label>
        <input id="ref" value={ref} onChange={(e) => setRef(e.target.value)} placeholder="EC-2026-XXXX" className="flex-1 rounded-xl border-2 border-plum-100 px-4 py-3.5 font-bold tracking-wide" />
        <button type="submit" className="rounded-full bg-plum-900 px-8 py-3.5 font-bold text-white">খুঁজুন</button>
      </form>

      {searched && !order && (
        <div role="alert" className="mt-6 rounded-2xl bg-red-50 p-6 text-red-700">
          <p className="font-bold">অর্ডারটি পাওয়া যায়নি।</p>
          <p className="mt-1 text-sm">অর্ডার নম্বরটি ঠিক আছে কি না দেখুন। অর্ডার শুধু সেই ব্রাউজারেই থাকে, যেখান থেকে অর্ডার করা হয়েছিল। দোকান থেকে কনফার্মেশন পেতে WhatsApp-এ মেসেজ করুন: {SITE.phoneDisplay}</p>
        </div>
      )}

      {order && (
        <div className="mt-6 rounded-2xl border border-plum-100 bg-white p-6 shadow-sm sm:p-8">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <h2 className="font-display text-2xl font-bold text-plum-900">{order.id}</h2>
            <span className="rounded-full bg-gold-300/40 px-4 py-1.5 text-sm font-bold text-plum-900">ডেমো অর্ডার — ব্রাউজারে সংরক্ষিত</span>
          </div>
          <p className="mt-2 text-sm text-ink-muted">অর্ডারের তারিখ: {new Date(order.date).toLocaleString("bn-BD", { dateStyle: "medium", timeStyle: "short" })}</p>

          <ol className="mt-6 space-y-0">
            {["অর্ডার তৈরি হয়েছে", "WhatsApp-এ মেসেজ পাঠানো হয়েছে কি?", "দোকান কনফার্ম করেছে কি?"].map((step, i) => (
              <li key={step} className="relative flex gap-4 pb-6 last:pb-0">
                <span className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full font-bold ${i === 0 ? "bg-plum-900 text-white" : "border-2 border-plum-100 bg-ivory text-plum-900"}`}>{i + 1}</span>
                <div>
                  <p className="font-bold text-plum-900">{step}</p>
                  <p className="text-sm text-ink-muted">
                    {i === 0 && "আপনার অর্ডারটি তৈরি হয়েছে।"}
                    {i === 1 && "WhatsApp-এ অর্ডারের মেসেজ না পাঠালে দোকান অর্ডারটি পাবে না — মেসেজটি পাঠিয়েছেন কি না দেখুন।"}
                    {i === 2 && "দোকান WhatsApp-এ কনফার্ম করলে তবেই অর্ডার চূড়ান্ত হবে।"}
                  </p>
                </div>
              </li>
            ))}
          </ol>

          <div className="mt-6 rounded-2xl bg-ivory-deep p-5">
            <h3 className="font-bold text-plum-900">অর্ডারের পণ্য</h3>
            <ul className="mt-3 space-y-2 text-sm text-ink-soft">
              {order.items.map((it, i) => (
                <li key={i} className="flex justify-between gap-3"><span>{it.name} ({it.size}) × {it.qty}</span><span className="font-bold text-plum-900">{fmt(it.price * it.qty)}</span></li>
              ))}
            </ul>
            <p className="mt-3 flex justify-between border-t border-plum-100 pt-3 font-bold text-plum-900"><span>সর্বমোট (ডেমো মূল্য)</span><span>{fmt(order.total)}</span></p>
            <p className="mt-2 text-sm text-ink-muted">নাম: {order.customer.name} · ফোন: {order.customer.phone} · {order.customer.address}, {order.customer.district}</p>
          </div>
          <Link href="/collection" className="mt-6 inline-block rounded-full bg-plum-900 px-7 py-3 font-bold text-white">আরও কিনুন →</Link>
        </div>
      )}
    </div>
  );
}

export default function TrackPage() {
  return (
    <Suspense fallback={<div className="mx-auto max-w-3xl px-4 py-20 text-center text-ink-muted">লোড হচ্ছে…</div>}>
      <TrackInner />
    </Suspense>
  );
}

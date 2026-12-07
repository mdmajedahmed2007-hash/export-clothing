"use client";
import Link from "next/link";
import { Suspense, useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import { SITE, fmt, loadOrders, type Order } from "@/lib/site";

function SuccessInner() {
  const params = useSearchParams();
  const ref = params.get("ref") ?? "";
  const [order, setOrder] = useState<Order | null>(null);

  useEffect(() => {
    if (ref) setOrder(loadOrders().find((o) => o.id === ref) ?? null);
  }, [ref]);

  return (
    <div className="mx-auto max-w-3xl px-4 py-14 sm:px-6">
      <div className="rounded-[2rem] border border-plum-100 bg-white p-8 text-center shadow-sm sm:p-12">
        <p className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-green-100 text-4xl" aria-hidden>✓</p>
        <h1 className="mt-6 font-display text-4xl font-black text-plum-900">অর্ডার তৈরি হয়েছে!</h1>
        <p className="mt-3 text-lg text-ink-muted">
          আপনার অর্ডার নম্বর: <span className="font-display text-2xl font-black text-plum-900">{ref || "—"}</span>
        </p>

        <div className="mt-8 rounded-2xl border-2 border-[#25D366]/50 bg-green-50 p-6 text-left">
          <h2 className="font-display text-xl font-bold text-plum-900">⚠️ একটা জরুরি ধাপ বাকি আছে</h2>
          <p className="mt-2 leading-relaxed text-ink-soft">
            অর্ডারটি এখনো দোকানে পৌঁছায়নি। চেকআউটে WhatsApp খুলেছিল — সেখানে
            <strong className="text-plum-900"> অর্ডারের মেসেজটি পাঠালেই </strong>
            দোকান আপনার অর্ডার পাবে ও কনফার্ম করবে। মেসেজ না পাঠালে অর্ডারটি শুধু আপনার ব্রাউজারেই থাকবে।
          </p>
          {order && (
            <a
              href={`https://wa.me/${SITE.phoneIntl}?text=${encodeURIComponent(`আসসালামু আলাইকুম, আমার অর্ডার নম্বর ${order.id} — দয়া করে কনফার্ম করুন।`)}`}
              target="_blank" rel="noopener noreferrer"
              className="mt-5 inline-block rounded-full bg-[#25D366] px-7 py-3.5 font-bold text-white shadow-lg transition-transform hover:scale-105"
            >
              WhatsApp-এ মেসেজ পাঠান →
            </a>
          )}
        </div>

        {order && (
          <div className="mt-8 rounded-2xl bg-ivory-deep p-6 text-left">
            <h2 className="font-display text-lg font-bold text-plum-900">অর্ডারের সারাংশ</h2>
            <ul className="mt-3 space-y-2 text-sm text-ink-soft">
              {order.items.map((it, i) => (
                <li key={i} className="flex justify-between gap-3">
                  <span>{it.name} ({it.size}) × {it.qty}</span>
                  <span className="font-bold text-plum-900">{fmt(it.price * it.qty)}</span>
                </li>
              ))}
            </ul>
            <dl className="mt-4 space-y-1 border-t border-plum-100 pt-3 text-sm">
              <div className="flex justify-between"><dt>পণ্যের মোট</dt><dd className="font-bold">{fmt(order.subtotal)}</dd></div>
              {order.discount > 0 && <div className="flex justify-between text-green-700"><dt>বান্ডেল ছাড়</dt><dd className="font-bold">−{fmt(order.discount)}</dd></div>}
              {order.delivery > 0 && <div className="flex justify-between"><dt>ডেলিভারি চার্জ</dt><dd className="font-bold">{fmt(order.delivery)}</dd></div>}
              <div className="flex justify-between text-base"><dt className="font-bold text-plum-900">সর্বমোট</dt><dd className="font-display font-black text-plum-900">{fmt(order.total)}</dd></div>
            </dl>
            <p className="mt-3 text-xs text-ink-muted">সব দাম ডেমো মূল্য — আসল দাম পিচের আগে বসাতে হবে। নাম: {order.customer.name} · ফোন: {order.customer.phone}</p>
          </div>
        )}

        <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:justify-center">
          <Link href={`/track?ref=${encodeURIComponent(ref)}`} className="rounded-full bg-plum-900 px-7 py-3.5 font-bold text-white">অর্ডার ট্র্যাক করুন</Link>
          <Link href="/collection" className="rounded-full border-2 border-plum-900 px-7 py-3.5 font-bold text-plum-900">আরও কিনুন</Link>
        </div>
      </div>
    </div>
  );
}

export default function SuccessPage() {
  return (
    <Suspense fallback={<div className="mx-auto max-w-3xl px-4 py-20 text-center text-ink-muted">লোড হচ্ছে…</div>}>
      <SuccessInner />
    </Suspense>
  );
}

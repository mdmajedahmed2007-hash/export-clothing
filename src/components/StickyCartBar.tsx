"use client";
import Link from "next/link";
import { useCart } from "@/components/CartProvider";
import { fmt, SITE } from "@/lib/site";

export default function StickyCartBar() {
  const { count, subtotal } = useCart();
  if (count === 0) return null;
  return (
    <div className="fixed inset-x-0 bottom-0 z-40 border-t-2 border-gold-400 bg-plum-950 px-4 py-3 text-white shadow-2xl md:hidden">
      <div className="flex items-center justify-between gap-3">
        <div className="leading-tight">
          <p className="text-sm font-bold">{count}টি পণ্য কার্টে</p>
          <p className="text-xs text-gold-300">মোট {fmt(subtotal)} <span className="text-white/60">(ডেমো মূল্য)</span></p>
        </div>
        <div className="flex gap-2">
          <Link href="/cart" className="rounded-full bg-white px-4 py-2.5 text-sm font-bold text-plum-950">কার্ট দেখুন</Link>
          <a href={SITE.whatsapp} target="_blank" rel="noopener noreferrer" className="rounded-full bg-[#25D366] px-4 py-2.5 text-sm font-bold text-white">WhatsApp</a>
        </div>
      </div>
    </div>
  );
}

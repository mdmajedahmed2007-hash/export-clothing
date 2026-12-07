"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { useCart } from "@/components/CartProvider";
import { SITE, fmt } from "@/lib/site";

const LINKS = [
  { href: "/", label: "হোম" },
  { href: "/collection", label: "কালেকশন" },
  { href: "/offer", label: "অফার ৩+১" },
  { href: "/about", label: "আমাদের সম্পর্কে" },
  { href: "/contact", label: "যোগাযোগ" },
];

export default function Navbar() {
  const { count } = useCart();
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  return (
    <header className="sticky top-0 z-50 border-b border-plum-100 bg-ivory/95 backdrop-blur">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-3 px-4 py-3 sm:px-6">
        <Link href="/" className="flex items-center gap-3">
          <img src="/images/logo.jpg" alt="Export - Clothing লোগো" width={44} height={44} className="h-11 w-11 rounded-full border-2 border-gold-400 object-cover" />
          <span className="leading-tight">
            <span className="block font-display text-lg font-bold tracking-wide text-plum-900 sm:text-xl">EXPORT CLOTHING</span>
            <span className="block text-[11px] font-medium tracking-widest text-gold-600">PREMIUM MEN&rsquo;S WEAR &middot; SYLHET</span>
          </span>
        </Link>
        <nav className="hidden items-center gap-6 lg:flex" aria-label="প্রধান মেনু">
          {LINKS.map((l) => (
            <Link key={l.href} href={l.href} className={`text-sm font-semibold transition-colors ${pathname === l.href ? "text-plum-700 underline decoration-gold-400 decoration-2 underline-offset-8" : "text-ink-soft hover:text-plum-700"}`}>{l.label}</Link>
          ))}
        </nav>
        <div className="flex items-center gap-2">
          <a href={SITE.whatsapp} target="_blank" rel="noopener noreferrer" className="hidden rounded-full bg-[#25D366] px-4 py-2 text-sm font-bold text-white shadow transition-transform hover:scale-105 sm:block">WhatsApp</a>
          <Link href="/cart" aria-label={`কার্ট, ${count}টি পণ্য`} className="relative flex h-11 items-center gap-2 rounded-full border border-plum-100 bg-white px-4 text-sm font-bold text-plum-900 shadow-sm">
            <span aria-hidden>🛒</span><span className="hidden sm:inline">কার্ট</span>
            {count > 0 && <span className="absolute -right-1.5 -top-1.5 flex h-6 w-6 items-center justify-center rounded-full bg-gold-400 text-xs font-bold text-plum-950">{count}</span>}
          </Link>
          <button type="button" onClick={() => setOpen(!open)} aria-label="মেনু খুলুন" aria-expanded={open} className="flex h-11 w-11 items-center justify-center rounded-full border border-plum-100 bg-white text-xl text-plum-900 lg:hidden">☰</button>
        </div>
      </div>
      {open && (
        <nav className="border-t border-plum-100 bg-ivory px-4 py-3 lg:hidden" aria-label="মোবাইল মেনু">
          <ul className="space-y-1">
            {LINKS.map((l) => (
              <li key={l.href}><Link href={l.href} onClick={() => setOpen(false)} className="block rounded-lg px-3 py-2.5 text-base font-semibold text-plum-900 hover:bg-plum-50">{l.label}</Link></li>
            ))}
            <li><a href={SITE.whatsapp} target="_blank" rel="noopener noreferrer" className="block rounded-lg bg-[#25D366] px-3 py-2.5 text-base font-bold text-white">WhatsApp-এ অর্ডার করুন</a></li>
          </ul>
        </nav>
      )}
    </header>
  );
}

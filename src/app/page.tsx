import Link from "next/link";
import Marquee from "@/components/Marquee";
import ProductCard from "@/components/ProductCard";
import { PRODUCTS, SITE, fmt } from "@/lib/site";

const HENLEYS = PRODUCTS.filter((p) => p.featured);

export default function Home() {
  return (
    <div>
      {/* Offer ribbon */}
      <div className="bg-gold-400 px-4 py-2 text-center">
        <Link href="/offer" className="text-sm font-bold text-plum-950 sm:text-base">
          শীতের ধামাকা অফার — ৩ কিনলে ১ ফ্রি &nbsp;·&nbsp; যেকোনো ৪টি মাত্র ৳১,২৯৯ &nbsp;→
        </Link>
      </div>

      {/* HERO — editorial */}
      <section className="relative overflow-hidden bg-plum-950 text-white">
        <p className="pointer-events-none absolute -right-6 top-2 select-none font-display text-[26vw] font-black leading-none text-white/[0.04]">EC</p>
        <div className="relative mx-auto grid max-w-7xl gap-10 px-4 pb-14 pt-12 sm:px-6 lg:grid-cols-12 lg:pb-20 lg:pt-16">
          <div className="lg:col-span-7">
            <p className="rise rise-1 inline-flex items-center gap-2 rounded-full border border-gold-400/60 px-4 py-1.5 text-xs font-bold tracking-widest text-gold-300">
              ✦ WINTER COLLECTION 2026 &middot; SYLHET
            </p>
            <h1 className="rise rise-2 mt-6 font-display text-5xl font-black leading-[0.95] sm:text-7xl lg:text-8xl">
              শীতের<br />
              <span className="text-gradient-anim">প্রিমিয়াম</span><br />
              উষ্ণতা<span className="text-gold-400">।</span>
            </h1>
            <p className="rise rise-3 mt-6 max-w-xl text-lg leading-relaxed text-white/75">
              Export - Clothing — পুরুষদের প্রিমিয়াম শীতের পোশাক, এক্সপোর্ট কোয়ালিটি।
              হেনলি, সোয়েটার, হুডি আর জ্যাকেট — মৌলভীবাজার থেকে সারা দেশে হোম ডেলিভারি।
            </p>
            <div className="rise rise-4 mt-8 flex flex-wrap gap-3">
              <Link href="/collection" className="btn-arrow rounded-full bg-gold-400 px-7 py-3.5 text-base font-bold text-plum-950 shadow-lg transition-transform hover:scale-105">
                কালেকশন দেখুন →
              </Link>
              <Link href="/offer" className="rounded-full border-2 border-white/40 px-7 py-3.5 text-base font-bold text-white transition-colors hover:border-gold-400 hover:text-gold-300">
                ৩+১ অফার — ৳১,২৯৯
              </Link>
            </div>
            <div className="rise rise-5 mt-10 flex flex-wrap gap-x-8 gap-y-3 text-sm text-white/70">
              <p><span className="font-display text-2xl font-bold text-white">{SITE.followers}</span><br />ফেসবুক ফলোয়ার</p>
              <p><span className="font-display text-2xl font-bold text-white">১২টি</span><br />প্রিমিয়াম প্রোডাক্ট</p>
              <p><span className="font-display text-2xl font-bold text-white">৳১৫০</span><br />ডেলিভারি চার্জ</p>
              <p><span className="font-display text-2xl font-bold text-white">S–XXXL</span><br />সব সাইজ</p>
            </div>
          </div>
          <div className="relative lg:col-span-5">
            <div className="floaty relative mx-auto max-w-sm overflow-hidden rounded-[2rem] border-4 border-gold-400/70 shadow-2xl">
              <img src="/images/939584093_122224541522907991_7550712134740341454_n__1.jpg" alt="টেক্সচার্ড হেনলি সোয়েটশার্ট — ওয়াইন মেরুন" width={675} height={900} className="aspect-[3/4] w-full object-cover" />
              <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-plum-950/90 to-transparent p-5 pt-16">
                <p className="text-xs font-bold tracking-widest text-gold-300">সবচেয়ে জনপ্রিয়</p>
                <p className="font-display text-xl font-bold">টেক্সচার্ড হেনলি — ওয়াইন মেরুন</p>
                <p className="mt-1 text-sm text-white/80">{fmt(750)} <span className="rounded-full bg-white/20 px-2 py-0.5 text-[11px] font-bold">ডেমো মূল্য</span></p>
              </div>
            </div>
            <div className="absolute -left-2 top-6 rotate-[-6deg] rounded-xl bg-white px-4 py-2 text-sm font-bold text-plum-900 shadow-xl sm:-left-6">
              ✦ LIMITED STOCK
            </div>
          </div>
        </div>
      </section>

      <Marquee items={["PREMIUM MEN'S WEAR", "EXPORT QUALITY", "সততাই আমাদের পরিচয়", "STYLE • QUALITY • TRUST", "সারা দেশে হোম ডেলিভারি", "৩ কিনলে ১ ফ্রি"]} />

      {/* HENLEY FEATURE — big hi-res images */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6">
        <div className="reveal flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.3em] text-gold-600">০১ — ফিচার কালেকশন</p>
            <h2 className="mt-2 font-display text-4xl font-black text-plum-900 sm:text-5xl">টেক্সচার্ড হেনলি<span className="text-gold-500">।</span></h2>
            <p className="mt-3 max-w-lg text-ink-muted">শীতের সবচেয়ে চাহিদার কালেকশন — নরম টেক্সচার, চারটি রঙ। ছবিতে যা দেখছেন, ঠিক তাই পাবেন।</p>
          </div>
          <Link href="/collection" className="btn-arrow rounded-full border-2 border-plum-900 px-6 py-3 text-sm font-bold text-plum-900 hover:bg-plum-900 hover:text-white">সব হেনলি দেখুন →</Link>
        </div>
        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {HENLEYS.map((p, i) => (
            <Link key={p.slug} href={`/product/${p.slug}`} className="reveal card-lift group relative block overflow-hidden rounded-3xl shadow-md">
              <img src={p.image} alt={`${p.name} — ${p.colour}`} width={540} height={720} loading="lazy" className={`aspect-[3/4] w-full object-cover transition-transform duration-500 group-hover:scale-105 ${i % 2 === 1 ? "lg:mt-10" : ""}`} />
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-plum-950/95 via-plum-950/40 to-transparent p-5 pt-20 text-white">
                <p className="text-xs font-bold tracking-widest text-gold-300">{p.colour.toUpperCase()}</p>
                <p className="font-display text-lg font-bold leading-tight">{p.name}</p>
                <p className="mt-1 text-sm">{fmt(p.price)} <span className="text-white/70 text-xs">· ডেমো মূল্য</span></p>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* STATS BAND */}
      <section className="bg-plum-900 text-white">
        <div className="mx-auto grid max-w-7xl grid-cols-2 gap-8 px-4 py-12 text-center sm:px-6 lg:grid-cols-4">
          <div><p className="font-display text-5xl font-black text-gold-400">৬৫K</p><p className="mt-2 text-sm text-white/70">ফেসবুক ফলোয়ার</p></div>
          <div><p className="font-display text-5xl font-black text-gold-400">১২</p><p className="mt-2 text-sm text-white/70">প্রিমিয়াম প্রোডাক্ট</p></div>
          <div><p className="font-display text-5xl font-black text-gold-400">৳১৫০</p><p className="mt-2 text-sm text-white/70">ডেলিভারি চার্জ</p></div>
          <div><p className="font-display text-5xl font-black text-gold-400">S–XXXL</p><p className="mt-2 text-sm text-white/70">সব সাইজ পাওয়া যায়</p></div>
        </div>
      </section>

      {/* ALL PRODUCTS */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6">
        <div className="reveal flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.3em] text-gold-600">০২ — পুরো কালেকশন</p>
            <h2 className="mt-2 font-display text-4xl font-black text-plum-900 sm:text-5xl">শীতের সবকিছু<span className="text-gold-500">।</span></h2>
            <p className="mt-3 max-w-lg text-ink-muted">সোয়েটার, হুডি, জ্যাকেট, গ্রাফিক টি-শার্ট — এক জায়গায়। দামে ট্যাপ করলেই বিস্তারিত।</p>
          </div>
          <Link href="/collection" className="btn-arrow rounded-full border-2 border-plum-900 px-6 py-3 text-sm font-bold text-plum-900 hover:bg-plum-900 hover:text-white">সব দেখুন →</Link>
        </div>
        <div className="mt-10 grid grid-cols-2 gap-4 sm:gap-6 lg:grid-cols-4">
          {PRODUCTS.map((p) => <ProductCard key={p.slug} p={p} />)}
        </div>
        <p className="mt-6 text-center text-sm text-ink-muted">সাইটের সব দাম <span className="font-bold text-plum-900">ডেমো মূল্য</span> — আসল দাম দোকানের মালিকের কাছ থেকে নিশ্চিত করে বসাতে হবে।</p>
      </section>

      {/* OFFER BANNER */}
      <section className="mx-auto max-w-7xl px-4 pb-16 sm:px-6">
        <div className="reveal relative overflow-hidden rounded-[2rem] bg-gradient-to-br from-plum-900 via-plum-800 to-plum-950 px-6 py-12 text-white sm:px-12">
          <p className="pointer-events-none absolute -bottom-10 right-4 select-none font-display text-[10rem] font-black leading-none text-white/[0.05]">3+1</p>
          <div className="relative max-w-2xl">
            <p className="inline-block rounded-full bg-gold-400 px-4 py-1.5 text-xs font-bold tracking-widest text-plum-950">সীমিত সময়ের অফার</p>
            <h2 className="mt-4 font-display text-4xl font-black leading-tight sm:text-5xl">৩ কিনলে ১ ফ্রি —<br />যেকোনো ৪টি মাত্র <span className="text-gold-400">৳১,২৯৯</span></h2>
            <p className="mt-4 text-white/75">একই ডিজাইন নিতে হবে না — যেকোনো ৪টি পোশাক নিজের পছন্দমতো বেছে নিন। সাইজ S থেকে XXXL। ডেলিভারি চার্জ ৳১৫০, সারা দেশে হোম ডেলিভারি।</p>
            <div className="mt-7 flex flex-wrap gap-3">
              <Link href="/offer" className="rounded-full bg-gold-400 px-7 py-3.5 text-base font-bold text-plum-950 shadow-lg transition-transform hover:scale-105">অফারটি নিন →</Link>
              <a href={SITE.whatsapp} target="_blank" rel="noopener noreferrer" className="rounded-full border-2 border-white/40 px-7 py-3.5 text-base font-bold text-white hover:border-gold-400 hover:text-gold-300">WhatsApp-এ অর্ডার করুন</a>
            </div>
          </div>
        </div>
      </section>

      {/* QUOTE + TRUST */}
      <section className="mx-auto grid max-w-7xl gap-6 px-4 pb-16 sm:px-6 lg:grid-cols-2">
        <blockquote className="reveal flex flex-col justify-center rounded-[2rem] border-2 border-gold-400/60 bg-white p-8 shadow-sm sm:p-10">
          <p className="font-display text-6xl leading-none text-gold-400">&ldquo;</p>
          <p className="font-display text-3xl font-bold leading-snug text-plum-900">সততাই আমাদের পরিচয়।</p>
          <p className="mt-4 text-lg text-ink-muted">Allah is the Best Provider — এই বিশ্বাস নিয়েই আমরা প্রতিটি পোশাক বেছে দিই।</p>
          <footer className="mt-6 text-sm font-bold text-gold-600">— Export - Clothing, Moulvi Bazar</footer>
        </blockquote>
        <div className="reveal rounded-[2rem] bg-ivory-deep p-8 sm:p-10">
          <h3 className="font-display text-2xl font-bold text-plum-900">কেন আমাদের থেকে কিনবেন?</h3>
          <ul className="mt-6 space-y-4 text-ink-soft">
            <li className="flex gap-3"><span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-plum-900 text-sm text-gold-300">✓</span><span><strong className="text-plum-900">যাচাই করা ঠিকানা ও ফোন</strong> — M Saifur Rahman Road, Moulvi Bazar, Sylhet। ফোন {SITE.phoneDisplay}।</span></li>
            <li className="flex gap-3"><span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-plum-900 text-sm text-gold-300">✓</span><span><strong className="text-plum-900">সারা দেশে হোম ডেলিভারি</strong> — ডেলিভারি চার্জ ৳১৫০।</span></li>
            <li className="flex gap-3"><span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-plum-900 text-sm text-gold-300">✓</span><span><strong className="text-plum-900">WhatsApp-এ সরাসরি অর্ডার</strong> — অর্ডার নম্বরসহ মেসেজ পাঠালেই দোকান কনফার্ম করবে।</span></li>
            <li className="flex gap-3"><span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-plum-900 text-sm text-gold-300">✓</span><span><strong className="text-plum-900">৬৫ হাজার ফলোয়ার</strong> — ফেসবুকে প্রতিদিন নতুন কালেকশন আসে।</span></li>
          </ul>
        </div>
      </section>

      {/* BANNER */}
      <section className="mx-auto max-w-7xl px-4 pb-16 sm:px-6">
        <img src="/images/banner.jpg" alt="Crafted With Love — exportcloth.bd" width={2048} height={786} loading="lazy" className="w-full rounded-[2rem] object-cover shadow-md" />
      </section>
    </div>
  );
}

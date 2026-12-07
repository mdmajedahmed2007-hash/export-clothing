import Link from "next/link";
import { SITE } from "@/lib/site";

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6">
      <div className="grid gap-10 lg:grid-cols-2">
        <div>
          <p className="text-xs font-bold uppercase tracking-[0.3em] text-gold-600">আমাদের সম্পর্কে</p>
          <h1 className="mt-2 font-display text-4xl font-black leading-tight text-plum-900 sm:text-5xl">Export - Clothing<span className="text-gold-500">।</span></h1>
          <p className="mt-4 text-lg leading-relaxed text-ink-soft">
            মৌলভীবাজার, সিলেটের পুরুষদের প্রিমিয়াম পোশাকের দোকান। এক্সপোর্ট কোয়ালিটির
            শীতের পোশাক — হেনলি, সোয়েটার, হুডি, জ্যাকেট — আমরা বেছে বেছে আনি,
            যাতে আপনি দামে না, মানে জিতেন।
          </p>
          <blockquote className="mt-8 rounded-3xl border-2 border-gold-400/60 bg-white p-8 shadow-sm">
            <p className="font-display text-3xl font-bold text-plum-900">সততাই আমাদের পরিচয়।</p>
            <p className="mt-3 text-ink-muted">Allah is the Best Provider — এই বিশ্বাসই আমাদের ব্যবসার ভিত্তি।</p>
          </blockquote>
          <div className="mt-8 grid grid-cols-3 gap-4 text-center">
            <div className="rounded-2xl bg-plum-50 p-4"><p className="font-display text-3xl font-black text-plum-900">৬৫K</p><p className="mt-1 text-xs text-ink-muted">ফেসবুক ফলোয়ার</p></div>
            <div className="rounded-2xl bg-plum-50 p-4"><p className="font-display text-3xl font-black text-plum-900">১২</p><p className="mt-1 text-xs text-ink-muted">প্রিমিয়াম প্রোডাক্ট</p></div>
            <div className="rounded-2xl bg-plum-50 p-4"><p className="font-display text-3xl font-black text-plum-900">S–XXXL</p><p className="mt-1 text-xs text-ink-muted">সব সাইজ</p></div>
          </div>
        </div>
        <div>
          <img src="/images/banner.jpg" alt="Crafted With Love — exportcloth.bd" width={1024} height={393} className="w-full rounded-[2rem] object-cover shadow-md" />
          <div className="mt-6 overflow-hidden rounded-[2rem] border border-plum-100 bg-white shadow-sm">
            <img src="/images/939738805_122224541540907991_2682814462589422266_n.jpg" alt="টেক্সচার্ড হেনলি সোয়েটশার্ট — ক্লাসিক ব্ল্যাক" width={540} height={720} loading="lazy" className="aspect-[3/4] w-full object-cover" />
          </div>
        </div>
      </div>

      <section className="mt-14 rounded-[2rem] bg-plum-900 p-8 text-white sm:p-12">
        <h2 className="font-display text-3xl font-black">আমাদের কথা</h2>
        <ul className="mt-6 grid gap-4 sm:grid-cols-3">
          <li className="rounded-2xl bg-white/10 p-6"><p className="font-display text-xl font-bold text-gold-300">Style</p><p className="mt-2 text-sm text-white/75">ট্রেন্ডের সঙ্গে তাল মিলিয়ে নতুন কালেকশন — প্রতিদিন ফেসবুকে আসে।</p></li>
          <li className="rounded-2xl bg-white/10 p-6"><p className="font-display text-xl font-bold text-gold-300">Quality</p><p className="mt-2 text-sm text-white/75">এক্সপোর্ট কোয়ালিটি — ছবিতে যা দেখছেন, হাতে তাই পাবেন।</p></li>
          <li className="rounded-2xl bg-white/10 p-6"><p className="font-display text-xl font-bold text-gold-300">Trust</p><p className="mt-2 text-sm text-white/75">সততাই আমাদের পরিচয় — যাচাই করা ঠিকানা, ফোন ও ডেলিভারি।</p></li>
        </ul>
        <div className="mt-8 flex flex-wrap gap-3">
          <Link href="/collection" className="rounded-full bg-gold-400 px-7 py-3.5 font-bold text-plum-950">কালেকশন দেখুন →</Link>
          <Link href="/contact" className="rounded-full border-2 border-white/40 px-7 py-3.5 font-bold text-white">যোগাযোগ করুন</Link>
        </div>
      </section>
    </div>
  );
}

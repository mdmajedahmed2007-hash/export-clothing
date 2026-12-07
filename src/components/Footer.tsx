import Link from "next/link";
import { SITE } from "@/lib/site";

export default function Footer() {
  return (
    <footer className="bg-plum-950 text-white">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-12 sm:grid-cols-2 sm:px-6 lg:grid-cols-4">
        <div>
          <div className="flex items-center gap-3">
            <img src="/images/logo.jpg" alt="Export - Clothing লোগো" width={48} height={48} className="h-12 w-12 rounded-full border-2 border-gold-400 object-cover" />
            <p className="font-display text-lg font-bold tracking-wide">EXPORT CLOTHING</p>
          </div>
          <p className="mt-4 text-sm leading-relaxed text-white/70">Premium Men&rsquo;s Wear | Export Quality<br />Style &bull; Quality &bull; Trust<br />{SITE.bio}</p>
          <p className="mt-3 text-sm text-gold-300">{SITE.followers} ফলোয়ার — ফেসবুকে আমাদের সঙ্গে থাকুন</p>
        </div>
        <div>
          <h3 className="font-display text-base font-bold text-gold-300">দ্রুত লিংক</h3>
          <ul className="mt-4 space-y-2 text-sm text-white/75">
            <li><Link href="/collection" className="hover:text-white">সব কালেকশন</Link></li>
            <li><Link href="/offer" className="hover:text-white">৩ কিনলে ১ ফ্রি — ৪টি ৳১,২৯৯</Link></li>
            <li><Link href="/track" className="hover:text-white">অর্ডার ট্র্যাক করুন</Link></li>
            <li><Link href="/about" className="hover:text-white">আমাদের সম্পর্কে</Link></li>
          </ul>
        </div>
        <div>
          <h3 className="font-display text-base font-bold text-gold-300">নিয়ম ও নীতি</h3>
          <ul className="mt-4 space-y-2 text-sm text-white/75">
            <li><Link href="/delivery" className="hover:text-white">ডেলিভারি তথ্য</Link></li>
            <li><Link href="/returns" className="hover:text-white">রিটার্ন নীতি (খসড়া)</Link></li>
            <li><Link href="/privacy" className="hover:text-white">প্রাইভেসি নীতি (খসড়া)</Link></li>
            <li><Link href="/contact" className="hover:text-white">যোগাযোগ</Link></li>
          </ul>
          <p className="mt-4 text-xs leading-relaxed text-white/50">নীতি পাতাগুলো খসড়া শর্ত — দোকানের মালিকের অনুমোদন ছাড়া চূড়ান্ত নয়।</p>
        </div>
        <div>
          <h3 className="font-display text-base font-bold text-gold-300">যোগাযোগ</h3>
          <address className="mt-4 space-y-2 text-sm not-italic leading-relaxed text-white/75">
            <p>{SITE.address}</p>
            <p>ফোন / WhatsApp: <a href={`tel:+${SITE.phoneIntl}`} className="font-bold text-white">{SITE.phoneDisplay}</a></p>
            <p>ইমেইল: <a href={`mailto:${SITE.email}`} className="text-white">{SITE.email}</a></p>
            <p>TikTok: @{SITE.tiktok}</p>
            <p>খোলা: সবসময়</p>
          </address>
        </div>
      </div>
      <div className="border-t border-white/10">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-2 px-4 py-4 text-xs text-white/50 sm:flex-row sm:px-6">
          <p>© 2026 Export - Clothing, Moulvi Bazar, Sylhet</p>
          <p>সাইটের সব দাম ডেমো মূল্য — পিচের আগে আসল দাম বসাতে হবে।</p>
        </div>
      </div>
    </footer>
  );
}

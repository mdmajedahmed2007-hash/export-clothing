import { SITE } from "@/lib/site";

export default function ContactPage() {
  return (
    <div className="mx-auto max-w-5xl px-4 py-10 sm:px-6">
      <p className="text-xs font-bold uppercase tracking-[0.3em] text-gold-600">যোগাযোগ</p>
      <h1 className="mt-2 font-display text-4xl font-black text-plum-900 sm:text-5xl">আমাদের সঙ্গে কথা বলুন</h1>
      <p className="mt-3 max-w-2xl text-ink-muted">অর্ডার, সাইজ, দাম বা ডেলিভারি — যেকোনো প্রশ্নে WhatsApp-এ মেসেজ করুন। দোকানে এসেও কিনতে পারেন।</p>

      <div className="mt-10 grid gap-6 md:grid-cols-2">
        <div className="rounded-[2rem] bg-plum-900 p-8 text-white">
          <h2 className="font-display text-2xl font-bold text-gold-300">সরাসরি অর্ডার করুন</h2>
          <p className="mt-3 text-white/75">সবচেয়ে দ্রুত উত্তর পাবেন WhatsApp-এ।</p>
          <a href={SITE.whatsapp} target="_blank" rel="noopener noreferrer" className="mt-6 inline-block rounded-full bg-[#25D366] px-7 py-3.5 font-bold text-white shadow-lg transition-transform hover:scale-105">WhatsApp: {SITE.phoneDisplay} →</a>
          <p className="mt-4 text-sm text-white/70">ফোন: <a href={`tel:+${SITE.phoneIntl}`} className="font-bold text-white">{SITE.phoneDisplay}</a></p>
        </div>
        <div className="rounded-[2rem] border border-plum-100 bg-white p-8 shadow-sm">
          <h2 className="font-display text-2xl font-bold text-plum-900">দোকানের ঠিকানা</h2>
          <address className="mt-4 space-y-2 not-italic leading-relaxed text-ink-soft">
            <p className="font-bold text-plum-900">{SITE.address}</p>
            <p>খোলা: সবসময়</p>
            <p>ইমেইল: <a href={`mailto:${SITE.email}`} className="font-bold text-plum-900">{SITE.email}</a></p>
            <p>TikTok: @{SITE.tiktok}</p>
            <p>ফেসবুক: <a href={SITE.facebook} target="_blank" rel="noopener noreferrer" className="font-bold text-plum-900 underline">Export - Clothing (৬৫K ফলোয়ার)</a></p>
          </address>
        </div>
      </div>

      <div className="mt-8 rounded-2xl border border-plum-100 bg-ivory-deep p-6">
        <h2 className="font-bold text-plum-900">অর্ডার করার নিয়ম</h2>
        <ol className="mt-3 list-decimal space-y-2 pl-5 text-ink-soft">
          <li>কালেকশন থেকে পছন্দের পোশাক বেছে নিন ও সাইজ ঠিক করুন।</li>
          <li>কার্ট থেকে চেকআউট করুন — অর্ডার নম্বরসহ WhatsApp মেসেজ পাঠান।</li>
          <li>দোকান WhatsApp-এ অর্ডার কনফার্ম করবে।</li>
          <li>সারা দেশে হোম ডেলিভারি — ডেলিভারি চার্জ ৳১৫০।</li>
        </ol>
        <p className="mt-3 text-sm text-ink-muted">পেমেন্টের নিয়ম (ক্যাশ অন ডেলিভারি আছে কি না) দোকান জানায়নি — WhatsApp-এ জিজ্ঞেস করে নিন।</p>
      </div>
    </div>
  );
}

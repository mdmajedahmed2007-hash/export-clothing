import Link from "next/link";

export default function PrivacyPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-10 sm:px-6">
      <p className="inline-block rounded-full bg-gold-300/40 px-4 py-1.5 text-xs font-bold text-plum-900">খসড়া শর্ত — দোকানের মালিকের অনুমোদন ছাড়া চূড়ান্ত নয়</p>
      <h1 className="mt-4 font-display text-4xl font-black text-plum-900">প্রাইভেসি নীতি</h1>
      <p className="mt-3 text-ink-muted">এই সাইটটি একটি ফ্রন্টএন্ড ডেমো — এখানে কোনো সার্ভার বা ডাটাবেস নেই। আপনার তথ্য কীভাবে থাকে, তা নিচে লেখা আছে।</p>
      <div className="mt-6 space-y-6 rounded-[2rem] border border-plum-100 bg-white p-8 shadow-sm">
        <div>
          <h2 className="font-display text-xl font-bold text-plum-900">আপনার তথ্য কোথায় থাকে</h2>
          <p className="mt-2 leading-relaxed text-ink-soft">কার্ট ও অর্ডারের তথ্য শুধু আপনার নিজের ব্রাউজারে (localStorage) সংরক্ষিত হয়। আমাদের কোনো সার্ভারে তা যায় না।</p>
        </div>
        <div className="border-t border-plum-100 pt-6">
          <h2 className="font-display text-xl font-bold text-plum-900">WhatsApp-এ যা পাঠান</h2>
          <p className="mt-2 leading-relaxed text-ink-soft">চেকআউটে আপনি WhatsApp-এ যে অর্ডারের মেসেজ পাঠান, তা সরাসরি দোকানের নম্বরে যায় (০১৯৭৪-৩৭৭৩৬৯)। সেই মেসেজের তথ্য দোকানই দেখবে।</p>
        </div>
        <div className="border-t border-plum-100 pt-6">
          <h2 className="font-display text-xl font-bold text-plum-900">তৃতীয় পক্ষ</h2>
          <p className="mt-2 leading-relaxed text-ink-soft">এই সাইট কোনো অ্যানালিটিক্স বা বিজ্ঞাপন ট্র্যাকার ব্যবহার করে না।</p>
        </div>
      </div>
      <div className="mt-6 text-center">
        <Link href="/contact" className="font-bold text-plum-900 underline">যোগাযোগ করুন →</Link>
      </div>
    </div>
  );
}

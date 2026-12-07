import Link from "next/link";

export default function ReturnsPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-10 sm:px-6">
      <p className="inline-block rounded-full bg-gold-300/40 px-4 py-1.5 text-xs font-bold text-plum-900">খসড়া শর্ত — দোকানের মালিকের অনুমোদন ছাড়া চূড়ান্ত নয়</p>
      <h1 className="mt-4 font-display text-4xl font-black text-plum-900">রিটার্ন ও বদল নীতি</h1>
      <p className="mt-3 text-ink-muted">দোকান এখনো কোনো রিটার্ন বা রিফান্ড নীতি জানায়নি। নিচের শর্তগুলো খসড়া হিসেবে দেওয়া হয়েছে — পিচের আগে মালিকের কাছ থেকে নিশ্চিত করে নিতে হবে।</p>
      <div className="mt-6 space-y-6 rounded-[2rem] border border-plum-100 bg-white p-8 shadow-sm">
        <div>
          <h2 className="font-display text-xl font-bold text-plum-900">খসড়া শর্ত ১ — ভুল সাইজ বা ত্রুটি</h2>
          <p className="mt-2 leading-relaxed text-ink-soft">ডেলিভারির সময় পণ্যে ত্রুটি থাকলে বা ভুল সাইজ এলে, পণ্য হাতে পাওয়ার ৪৮ ঘণ্টার মধ্যে WhatsApp-এ ছবিসহ জানান। দোকান বদলের ব্যবস্থা করবে কি না, তা দোকানই সিদ্ধান্ত নেবে।</p>
        </div>
        <div className="border-t border-plum-100 pt-6">
          <h2 className="font-display text-xl font-bold text-plum-900">খসড়া শর্ত ২ — ব্যবহৃত পণ্য</h2>
          <p className="mt-2 leading-relaxed text-ink-soft">ব্যবহৃত, ধোয়া বা ট্যাগ ছাড়া পণ্য বদল করা যাবে না।</p>
        </div>
        <div className="border-t border-plum-100 pt-6">
          <h2 className="font-display text-xl font-bold text-plum-900">খসড়া শর্ত ৩ — রিফান্ড</h2>
          <p className="mt-2 leading-relaxed text-ink-soft">রিফান্ডের নিয়ম দোকান এখনো জানায়নি। অর্ডারের আগে WhatsApp-এ জিজ্ঞেস করে নিন।</p>
        </div>
      </div>
      <div className="mt-6 text-center">
        <Link href="/contact" className="font-bold text-plum-900 underline">যোগাযোগ করুন →</Link>
      </div>
    </div>
  );
}

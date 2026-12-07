import Link from "next/link";
import { SITE } from "@/lib/site";

export default function DeliveryPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-10 sm:px-6">
      <p className="text-xs font-bold uppercase tracking-[0.3em] text-gold-600">ডেলিভারি তথ্য</p>
      <h1 className="mt-2 font-display text-4xl font-black text-plum-900">ডেলিভারি</h1>
      <div className="mt-6 space-y-6 rounded-[2rem] border border-plum-100 bg-white p-8 shadow-sm">
        <div>
          <h2 className="font-display text-xl font-bold text-plum-900">সারা দেশে হোম ডেলিভারি</h2>
          <p className="mt-2 leading-relaxed text-ink-soft">বাংলাদেশের যেকোনো প্রান্তে হোম ডেলিভারি দেওয়া হয় — দোকানের ফেসবুক পোস্টে যেমন বলা আছে।</p>
        </div>
        <div className="border-t border-plum-100 pt-6">
          <h2 className="font-display text-xl font-bold text-plum-900">ডেলিভারি চার্জ: ৳১৫০</h2>
          <p className="mt-2 leading-relaxed text-ink-soft">ডেলিভারি চার্জ ৳১৫০ — দোকানের অফার পোস্ট (৪ ডিসেম্বর ২০২৬) থেকে যাচাই করা। এই চার্জ চেকআউটে মোটের সঙ্গে যোগ হয়।</p>
        </div>
        <div className="border-t border-plum-100 pt-6">
          <h2 className="font-display text-xl font-bold text-plum-900">অর্ডার কীভাবে করবেন</h2>
          <ol className="mt-2 list-decimal space-y-2 pl-5 text-ink-soft">
            <li>সাইট থেকে অর্ডার করুন — অর্ডার নম্বর পাবেন (যেমন: EC-2026-XXXX)।</li>
            <li>WhatsApp-এ অর্ডারের মেসেজটি পাঠান ({SITE.phoneDisplay})।</li>
            <li>দোকান কনফার্ম করলে ডেলিভারি শুরু হবে।</li>
          </ol>
        </div>
        <div className="border-t border-plum-100 pt-6">
          <h2 className="font-display text-xl font-bold text-plum-900">পেমেন্ট</h2>
          <p className="mt-2 leading-relaxed text-ink-soft">পেমেন্টের নিয়ম (ক্যাশ অন ডেলিভারি আছে কি না) দোকান জানায়নি। অর্ডার কনফার্ম করার সময় WhatsApp-এ জিজ্ঞেস করে নিন।</p>
        </div>
      </div>
      <div className="mt-6 text-center">
        <Link href="/collection" className="font-bold text-plum-900 underline">কালেকশন দেখুন →</Link>
      </div>
    </div>
  );
}

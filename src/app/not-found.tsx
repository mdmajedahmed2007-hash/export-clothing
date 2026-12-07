import Link from "next/link";

export default function NotFound() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-20 text-center sm:px-6">
      <p className="font-display text-7xl font-black text-plum-900">৪০৪</p>
      <h1 className="mt-4 font-display text-3xl font-black text-plum-900">পাতাটি পাওয়া যায়নি</h1>
      <p className="mt-3 text-ink-muted">লিংকটি ভুল হতে পারে, অথবা পাতাটি সরানো হয়েছে।</p>
      <Link href="/" className="mt-8 inline-block rounded-full bg-plum-900 px-8 py-3.5 font-bold text-white">হোমে ফিরে যান →</Link>
    </div>
  );
}

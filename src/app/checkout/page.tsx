"use client";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState, type FormEvent } from "react";
import { useCart } from "@/components/CartProvider";
import { BUNDLE, SITE, bundleOffer, fmt, itemName, itemPrice, newOrderId, orderWhatsAppText, saveOrder, waLink, type Order } from "@/lib/site";

export default function CheckoutPage() {
  const { items, subtotal, clear } = useCart();
  const router = useRouter();
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [address, setAddress] = useState("");
  const [district, setDistrict] = useState("");
  const [note, setNote] = useState("");
  const [error, setError] = useState("");
  const [applyBundle, setApplyBundle] = useState(true);

  const delivery = items.length ? SITE.deliveryFee : 0;
  const offer = bundleOffer(items);
  const discount = applyBundle && offer.eligible ? offer.discount : 0;
  const total = subtotal - discount + delivery;

  const submit = (e: FormEvent) => {
    e.preventDefault();
    if (items.length === 0) { setError("কার্ট খালি — আগে পণ্য যোগ করুন।"); return; }
    if (!name.trim() || !phone.trim() || !address.trim() || !district.trim()) {
      setError("নাম, ফোন, ঠিকানা ও জেলা — সবগুলো পূরণ করুন।");
      return;
    }
    const order: Order = {
      id: newOrderId(),
      items: items.map((it) => ({ slug: it.slug, name: itemName(it), size: it.size, qty: it.qty, price: itemPrice(it), image: "" })),
      subtotal, discount, delivery, total,
      customer: { name: name.trim(), phone: phone.trim(), address: address.trim(), district: district.trim(), note: note.trim() },
      date: new Date().toISOString(),
      via: "whatsapp",
    };
    saveOrder(order);
    clear();
    // The order reaches the shop ONLY when the WhatsApp message is sent.
    window.open(waLink(orderWhatsAppText(order)), "_blank", "noopener");
    router.push(`/success?ref=${order.id}`);
  };

  // Note: the form and summary render on the server too (JS-disabled safe).
  // The cart itself lives in localStorage, so with JS off the summary shows
  // "cart empty" — the form is still visible and readable.
  return (
    <div className="mx-auto max-w-5xl px-4 py-10 sm:px-6">
      <h1 className="font-display text-4xl font-black text-plum-900">চেকআউট</h1>
      <p className="mt-2 text-ink-muted">তথ্য দিন — তারপর WhatsApp-এ অর্ডার পাঠান। <strong className="text-plum-900">WhatsApp মেসেজ না পাঠালে অর্ডার দোকানে পৌঁছাবে না।</strong></p>

      {items.length === 0 && (
        <p role="status" className="mt-6 rounded-2xl bg-gold-300/20 border-2 border-gold-400/60 px-5 py-4 font-bold text-plum-900">
          কার্ট এখন খালি — চেকআউট করতে আগে <Link href="/collection" className="underline">কালেকশন</Link> থেকে পণ্য যোগ করুন। নিচের ফর্মটি দেখে নিতে পারেন।
        </p>
      )}

      <div className="mt-8 grid gap-8 lg:grid-cols-5">
        <form onSubmit={submit} className="rounded-2xl border border-plum-100 bg-white p-6 shadow-sm lg:col-span-3">
          <h2 className="font-display text-xl font-bold text-plum-900">ডেলিভারির তথ্য</h2>
          <div className="mt-5 space-y-4">
            <div>
              <label htmlFor="name" className="text-sm font-bold text-plum-900">আপনার নাম *</label>
              <input id="name" value={name} onChange={(e) => setName(e.target.value)} required placeholder="যেমন: রহিম উদ্দিন" autoComplete="name" className="mt-1.5 w-full rounded-xl border-2 border-plum-100 px-4 py-3" />
            </div>
            <div>
              <label htmlFor="phone" className="text-sm font-bold text-plum-900">মোবাইল নম্বর *</label>
              <input id="phone" type="tel" value={phone} onChange={(e) => setPhone(e.target.value)} required placeholder="01XXXXXXXXX" autoComplete="tel" className="mt-1.5 w-full rounded-xl border-2 border-plum-100 px-4 py-3" />
            </div>
            <div>
              <label htmlFor="district" className="text-sm font-bold text-plum-900">জেলা *</label>
              <input id="district" value={district} onChange={(e) => setDistrict(e.target.value)} required placeholder="যেমন: সিলেট" autoComplete="address-level1" className="mt-1.5 w-full rounded-xl border-2 border-plum-100 px-4 py-3" />
            </div>
            <div>
              <label htmlFor="address" className="text-sm font-bold text-plum-900">সম্পূর্ণ ঠিকানা *</label>
              <textarea id="address" value={address} onChange={(e) => setAddress(e.target.value)} required rows={3} placeholder="বাড়ি/রোড, এলাকা, থানা" autoComplete="street-address" className="mt-1.5 w-full rounded-xl border-2 border-plum-100 px-4 py-3" />
            </div>
            <div>
              <label htmlFor="note" className="text-sm font-bold text-plum-900">নোট (ঐচ্ছিক)</label>
              <input id="note" value={note} onChange={(e) => setNote(e.target.value)} placeholder="যেমন: সন্ধ্যার পর ডেলিভারি দেবেন" className="mt-1.5 w-full rounded-xl border-2 border-plum-100 px-4 py-3" />
            </div>
          </div>
          {error && <p role="alert" className="mt-4 rounded-xl bg-red-50 px-4 py-3 text-sm font-bold text-red-600">{error}</p>}
          <button type="submit" disabled={items.length === 0} className="mt-6 w-full rounded-full bg-[#25D366] py-4 text-base font-bold text-white shadow-lg transition-transform hover:scale-[1.01] disabled:cursor-not-allowed disabled:opacity-40">
            {items.length === 0 ? "কার্ট খালি — আগে পণ্য যোগ করুন" : `WhatsApp-এ অর্ডার পাঠান — ${fmt(total)}`}
          </button>
          <p className="mt-3 text-center text-xs leading-relaxed text-ink-muted">
            বোতামে ট্যাপ করলে WhatsApp খুলবে — অর্ডারের মেসেজটি পাঠালেই দোকানে অর্ডার পৌঁছাবে।
            ক্যাশ অন ডেলিভারি সম্পর্কে দোকান কিছু জানায়নি, তাই এখানে তা লেখা হয়নি — WhatsApp-এ জিজ্ঞেস করে নিন।
          </p>
        </form>

        <aside className="rounded-2xl border border-plum-100 bg-white p-6 shadow-sm lg:col-span-2">
          <h2 className="font-display text-xl font-bold text-plum-900">অর্ডারের সারাংশ</h2>
          <ul className="mt-4 space-y-3">
            {items.map((it) => (
              <li key={`${it.slug}|${it.size}`} className="flex justify-between gap-3 text-sm">
                <span className="text-ink-soft">{itemName(it)} <span className="text-ink-muted">({it.size}) × {it.qty}</span></span>
                <span className="shrink-0 font-bold text-plum-900">{fmt(itemPrice(it) * it.qty)}</span>
              </li>
            ))}
          </ul>
          <dl className="mt-5 space-y-2 border-t border-plum-100 pt-4 text-sm text-ink-soft">
            <div className="flex justify-between"><dt>পণ্যের মোট</dt><dd className="font-bold text-plum-900">{fmt(subtotal)}</dd></div>
            {offer.eligible ? (
              <div className="rounded-xl border-2 border-gold-400/70 bg-gold-300/10 p-3">
                <label className="flex cursor-pointer items-start gap-3">
                  <input type="checkbox" checked={applyBundle} onChange={(e) => setApplyBundle(e.target.checked)} className="mt-1 h-5 w-5 accent-[#C9A227]" />
                  <span>
                    <span className="block font-bold text-plum-900">🎁 ৩+১ বান্ডেল অফার প্রয়োগ করুন</span>
                    <span className="block text-xs leading-relaxed">প্রতি ৪টির মধ্যে সবচেয়ে কম দামেরটা ফ্রি — ফ্রি: {offer.freeItems.join(", ")}। ছাড়: −{fmt(offer.discount)}</span>
                  </span>
                </label>
              </div>
            ) : (
              <div className="rounded-xl bg-ivory-deep p-3 text-xs leading-relaxed">
                💡 আরও {4 - (items.filter((i) => i.slug !== BUNDLE.slug).reduce((a, i) => a + i.qty, 0))}টি পণ্য নিলেই ৩+১ বান্ডেল অফার পেতেন — যেকোনো ৪টি মাত্র ৳১,২৯৯। <Link href="/offer" className="font-bold text-plum-900 underline">অফার দেখুন →</Link>
              </div>
            )}
            {discount > 0 && <div className="flex justify-between text-green-700"><dt>বান্ডেল ছাড়</dt><dd className="font-bold">−{fmt(discount)}</dd></div>}
            <div className="flex justify-between"><dt>ডেলিভারি চার্জ</dt><dd className="font-bold text-plum-900">{fmt(delivery)}</dd></div>
            <div className="flex justify-between border-t border-plum-100 pt-3 text-base"><dt className="font-bold text-plum-900">সর্বমোট</dt><dd className="font-display font-black text-plum-900">{fmt(total)}</dd></div>
          </dl>
          <p className="mt-3 text-xs text-ink-muted">সব দাম ডেমো মূল্য — আসল দাম পিচের আগে বসাতে হবে। ডেলিভারি চার্জ ৳১৫০ দোকানের অফার পোস্ট থেকে নেওয়া।</p>
          <Link href="/cart" className="mt-5 block text-center text-sm font-bold text-plum-900 underline">← কার্টে ফিরে যান</Link>
        </aside>
      </div>
    </div>
  );
}

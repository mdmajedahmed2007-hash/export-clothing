"use client";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState, type FormEvent } from "react";
import { useCart } from "@/components/CartProvider";
import { BUNDLE, SITE, bundleOffer, fmt, itemName, itemPrice, newOrderId, saveOrder, type Order } from "@/lib/site";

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
    if (items.length === 0) { setError("Your cart is empty — add products first."); return; }
    if (!name.trim() || !phone.trim() || !address.trim() || !district.trim()) {
      setError("Please fill in your name, phone, address and district.");
      return;
    }
    const order: Order = {
      id: newOrderId(),
      items: items.map((it) => ({ slug: it.slug, name: itemName(it), size: it.size, qty: it.qty, price: itemPrice(it), image: "" })),
      subtotal, discount, delivery, total,
      customer: { name: name.trim(), phone: phone.trim(), address: address.trim(), district: district.trim(), note: note.trim() },
      date: new Date().toISOString(),
      via: "onsite",
    };
    // On-site checkout: the order is saved in this browser only.
    saveOrder(order);
    clear();
    router.push(`/success?ref=${order.id}`);
  };

  // Note: the form and summary render on the server too (JS-disabled safe).
  // The cart itself lives in localStorage, so with JS off the summary shows
  // "cart empty" — the form is still visible and readable.
  return (
    <div className="mx-auto max-w-5xl px-4 py-10 sm:px-6">
      <h1 className="rise font-display text-4xl font-black text-plum-900">Checkout</h1>
      <p className="rise rise-1 mt-2 text-ink-muted">Fill in your details and place your order right here on the site.</p>
      <p className="rise rise-2 mt-4 rounded-2xl border-2 border-gold-400/70 bg-gold-300/10 px-5 py-4 text-sm font-bold leading-relaxed text-plum-900">
        Demo store: your order is saved only in this browser and does not reach the shop.
      </p>

      {items.length === 0 && (
        <p role="status" className="mt-6 rounded-2xl border-2 border-gold-400/60 bg-gold-300/20 px-5 py-4 font-bold text-plum-900">
          Your cart is empty — add products from the <Link href="/collection" className="underline">collection</Link> before checkout. You can still look at the form below.
        </p>
      )}

      <div className="mt-8 grid gap-8 lg:grid-cols-5">
        <form onSubmit={submit} className="rise rise-2 rounded-2xl border border-plum-100 bg-white p-6 shadow-sm lg:col-span-3">
          <h2 className="font-display text-xl font-bold text-plum-900">Delivery Details</h2>
          <div className="mt-5 space-y-4">
            <div>
              <label htmlFor="name" className="text-sm font-bold text-plum-900">Your Name *</label>
              <input id="name" value={name} onChange={(e) => setName(e.target.value)} required placeholder="e.g. Rahim Uddin" autoComplete="name" className="mt-1.5 w-full rounded-xl border-2 border-plum-100 px-4 py-3 transition-colors focus:border-gold-500" />
            </div>
            <div>
              <label htmlFor="phone" className="text-sm font-bold text-plum-900">Mobile Number *</label>
              <input id="phone" type="tel" value={phone} onChange={(e) => setPhone(e.target.value)} required placeholder="01XXXXXXXXX" autoComplete="tel" className="mt-1.5 w-full rounded-xl border-2 border-plum-100 px-4 py-3 transition-colors focus:border-gold-500" />
            </div>
            <div>
              <label htmlFor="district" className="text-sm font-bold text-plum-900">District *</label>
              <input id="district" value={district} onChange={(e) => setDistrict(e.target.value)} required placeholder="e.g. Sylhet" autoComplete="address-level1" className="mt-1.5 w-full rounded-xl border-2 border-plum-100 px-4 py-3 transition-colors focus:border-gold-500" />
            </div>
            <div>
              <label htmlFor="address" className="text-sm font-bold text-plum-900">Full Address *</label>
              <textarea id="address" value={address} onChange={(e) => setAddress(e.target.value)} required rows={3} placeholder="House / road, area, thana" autoComplete="street-address" className="mt-1.5 w-full rounded-xl border-2 border-plum-100 px-4 py-3 transition-colors focus:border-gold-500" />
            </div>
            <div>
              <label htmlFor="note" className="text-sm font-bold text-plum-900">Note (optional)</label>
              <input id="note" value={note} onChange={(e) => setNote(e.target.value)} placeholder="e.g. Please deliver in the evening" className="mt-1.5 w-full rounded-xl border-2 border-plum-100 px-4 py-3 transition-colors focus:border-gold-500" />
            </div>
          </div>
          {error && <p role="alert" className="mt-4 rounded-xl bg-red-50 px-4 py-3 text-sm font-bold text-red-600">{error}</p>}
          <button type="submit" disabled={items.length === 0} className="btn-shine mt-6 w-full rounded-full bg-gold-400 py-4 text-base font-bold text-plum-950 shadow-lg transition-all duration-300 hover:scale-[1.01] hover:shadow-xl active:scale-[0.99] disabled:cursor-not-allowed disabled:opacity-40">
            {items.length === 0 ? "Cart is empty — add products first" : `Place Order — ${fmt(total)}`}
          </button>
          <p className="mt-3 text-center text-xs leading-relaxed text-ink-muted">
            The shop has not confirmed cash on delivery — please confirm with the shop before ordering.
            Questions? Call <a href={`tel:+${SITE.phoneIntl}`} className="font-bold text-plum-900 underline">{SITE.phoneDisplay}</a>.
          </p>
        </form>

        <aside className="rise rise-3 rounded-2xl border border-plum-100 bg-white p-6 shadow-sm lg:col-span-2">
          <h2 className="font-display text-xl font-bold text-plum-900">Order Summary</h2>
          <ul className="mt-4 space-y-3">
            {items.map((it) => (
              <li key={`${it.slug}|${it.size}`} className="flex justify-between gap-3 text-sm transition-colors">
                <span className="text-ink-soft">{itemName(it)} <span className="text-ink-muted">({it.size}) × {it.qty}</span></span>
                <span className="shrink-0 font-bold text-plum-900">{fmt(itemPrice(it) * it.qty)}</span>
              </li>
            ))}
          </ul>
          <dl className="mt-5 space-y-2 border-t border-plum-100 pt-4 text-sm text-ink-soft">
            <div className="flex justify-between"><dt>Products Total</dt><dd className="font-bold text-plum-900">{fmt(subtotal)}</dd></div>
            {offer.eligible ? (
              <div className="rounded-xl border-2 border-gold-400/70 bg-gold-300/10 p-3">
                <label className="flex cursor-pointer items-start gap-3">
                  <input type="checkbox" checked={applyBundle} onChange={(e) => setApplyBundle(e.target.checked)} className="mt-1 h-5 w-5 accent-[#C9A227]" />
                  <span>
                    <span className="block font-bold text-plum-900">🎁 Apply the 3+1 bundle offer</span>
                    <span className="block text-xs leading-relaxed">The cheapest item in every group of 4 is free — free: {offer.freeItems.join(", ")}. Discount: −{fmt(offer.discount)}</span>
                  </span>
                </label>
              </div>
            ) : (
              <div className="rounded-xl bg-ivory-deep p-3 text-xs leading-relaxed">
                💡 Add {4 - (items.filter((i) => i.slug !== BUNDLE.slug).reduce((a, i) => a + i.qty, 0))} more item(s) and get the 3+1 bundle offer — any 4 for only ৳1,299. <Link href="/offer" className="font-bold text-plum-900 underline">See the offer →</Link>
              </div>
            )}
            {discount > 0 && <div className="flex justify-between text-green-700"><dt>Bundle Discount</dt><dd className="font-bold">−{fmt(discount)}</dd></div>}
            <div className="flex justify-between"><dt>Delivery Charge</dt><dd className="font-bold text-plum-900">{fmt(delivery)}</dd></div>
            <div className="flex justify-between border-t border-plum-100 pt-3 text-base"><dt className="font-bold text-plum-900">Total</dt><dd className="font-display font-black text-plum-900">{fmt(total)}</dd></div>
          </dl>
          <p className="mt-3 text-xs text-ink-muted">All prices are demo prices — real prices must be set before pitching. Delivery charge ৳150 is from the shop&apos;s offer post.</p>
          <Link href="/cart" className="mt-5 block text-center text-sm font-bold text-plum-900 underline transition-colors hover:text-gold-600">← Back to cart</Link>
        </aside>
      </div>
    </div>
  );
}

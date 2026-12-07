"use client";
import Link from "next/link";
import { useCart } from "@/components/CartProvider";
import { BUNDLE, SITE, fmt, itemImage, itemName, itemPrice } from "@/lib/site";

export default function CartPage() {
  const { items, subtotal, setQty, remove, clear } = useCart();
  const delivery = items.length ? SITE.deliveryFee : 0;
  const regularUnits = items.filter((i) => i.slug !== BUNDLE.slug).reduce((a, i) => a + i.qty, 0);
  const needMore = Math.max(0, 4 - regularUnits);

  if (items.length === 0) {
    return (
      <div className="page-enter mx-auto max-w-3xl px-4 py-20 text-center sm:px-6">
        <p className="text-6xl" aria-hidden>🛒</p>
        <h1 className="mt-4 font-display text-4xl font-black text-plum-900">Your Cart is Empty</h1>
        <p className="mt-3 text-ink-muted">You haven&apos;t added anything yet. Pick your favourite winter outfits from the collection.</p>
        <Link href="/collection" className="mt-8 inline-block rounded-full bg-plum-900 px-8 py-3.5 font-bold text-white transition-all duration-300 hover:scale-105">Shop the Collection →</Link>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-5xl px-4 py-10 sm:px-6">
      <h1 className="rise font-display text-4xl font-black text-plum-900">Your Cart</h1>
      <p className="rise rise-1 mt-2 text-ink-muted">{items.reduce((a, i) => a + i.qty, 0)} item(s) — all prices are demo prices.</p>

      {/* Bundle progress */}
      <div className="rise rise-2 mt-6 rounded-2xl border-2 border-gold-400/70 bg-gold-300/10 p-5">
        {needMore > 0 ? (
          <>
            <p className="font-bold text-plum-900">🎁 Add {needMore} more item(s) and get 4 for {fmt(BUNDLE.price)}!</p>
            <p className="mt-1 text-sm text-ink-soft">Buy 3 get 1 free — any 4 outfits for only ৳1,299. The cheapest item will be free at checkout.</p>
            <div className="mt-3 h-3 overflow-hidden rounded-full bg-white" role="progressbar" aria-valuenow={regularUnits} aria-valuemin={0} aria-valuemax={4} aria-label="Bundle progress">
              <div className="h-full rounded-full bg-gold-400 transition-all duration-500" style={{ width: `${(regularUnits / 4) * 100}%` }} />
            </div>
            <p className="mt-2 text-xs font-bold text-plum-900">{regularUnits}/4 items picked</p>
            <Link href="/offer" className="mt-3 inline-block font-bold text-plum-900 underline transition-colors hover:text-gold-600">Pick 4 from the offer page →</Link>
          </>
        ) : (
          <>
            <p className="font-bold text-plum-900">🎉 Congratulations! Your cart has 4+ items.</p>
            <p className="mt-1 text-sm text-ink-soft">Apply the <strong>3+1 bundle offer</strong> at checkout — the cheapest item in every group of 4 will be free.</p>
            <Link href="/checkout" className="btn-shine mt-3 inline-block rounded-full bg-gold-400 px-6 py-2.5 text-sm font-bold text-plum-950 transition-all duration-300 hover:scale-105 active:scale-95">Claim the Offer at Checkout →</Link>
          </>
        )}
      </div>

      <ul className="mt-8 space-y-4">
        {items.map((item) => (
          <li key={`${item.slug}|${item.size}`} className="card-lift flex gap-4 rounded-2xl border border-plum-100 bg-white p-4 shadow-sm">
            <img src={itemImage(item)} alt={itemName(item)} width={96} height={96} className="h-24 w-24 shrink-0 rounded-xl object-cover" />
            <div className="min-w-0 flex-1">
              <p className="font-display text-base font-bold leading-snug text-plum-900">{itemName(item)}</p>
              <p className="mt-0.5 text-sm text-ink-muted">Size: {item.size} · Each: {fmt(itemPrice(item))} <span className="text-xs">(Demo Price)</span></p>
              {item.bundleNames && <p className="mt-0.5 text-xs text-ink-muted">Bundle of 4: {item.bundleNames.join(" · ")}</p>}
              <div className="mt-3 flex flex-wrap items-center gap-3">
                <div className="flex items-center rounded-full border border-plum-100">
                  <button type="button" aria-label="Decrease quantity" onClick={() => setQty(item.slug, item.size, item.qty - 1)} className="h-9 w-9 text-lg font-bold text-plum-900 transition-colors hover:text-gold-600">−</button>
                  <span className="w-8 text-center text-sm font-bold">{item.qty}</span>
                  <button type="button" aria-label="Increase quantity" onClick={() => setQty(item.slug, item.size, item.qty + 1)} className="h-9 w-9 text-lg font-bold text-plum-900 transition-colors hover:text-gold-600">+</button>
                </div>
                <button type="button" onClick={() => remove(item.slug, item.size)} className="text-sm font-bold text-red-600 underline transition-colors hover:text-red-800">Remove</button>
                <p className="ml-auto font-display text-lg font-bold text-plum-900">{fmt(itemPrice(item) * item.qty)}</p>
              </div>
            </div>
          </li>
        ))}
      </ul>

      <div className="mt-8 rounded-2xl border border-plum-100 bg-white p-6 shadow-sm">
        <dl className="space-y-2 text-ink-soft">
          <div className="flex justify-between"><dt>Products Total</dt><dd className="font-bold text-plum-900">{fmt(subtotal)}</dd></div>
          <div className="flex justify-between"><dt>Delivery Charge</dt><dd className="font-bold text-plum-900">{fmt(delivery)}</dd></div>
          <div className="flex justify-between border-t border-plum-100 pt-3 text-lg"><dt className="font-bold text-plum-900">Total</dt><dd className="font-display font-black text-plum-900">{fmt(subtotal + delivery)}</dd></div>
        </dl>
        <p className="mt-2 text-xs text-ink-muted">All prices are demo prices — real prices must be set before pitching.</p>
        <div className="mt-6 flex flex-col gap-3 sm:flex-row">
          <Link href="/checkout" className="btn-shine flex-1 rounded-full bg-gold-400 py-4 text-center text-base font-bold text-plum-950 shadow-lg transition-all duration-300 hover:scale-[1.02] hover:shadow-xl active:scale-[0.98]">Checkout →</Link>
          <Link href="/collection" className="flex-1 rounded-full border-2 border-plum-900 py-4 text-center text-base font-bold text-plum-900 transition-colors duration-300 hover:bg-plum-900 hover:text-white">Shop More</Link>
        </div>
        <button type="button" onClick={clear} className="mt-4 w-full text-sm font-bold text-red-600 underline transition-colors hover:text-red-800">Clear Cart</button>
      </div>
    </div>
  );
}

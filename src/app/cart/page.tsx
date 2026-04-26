"use client";

import Link from "next/link";
import MetalThumbnail from "@/components/MetalThumbnail";
import { useCart } from "@/lib/cart";
import { metalLabel, shapeLabel } from "@/lib/catalog";
import {
  CERTIFICATE_FEE,
  CUT_FEE,
  estimateShipping,
  fmtWeight,
  formatMoney,
} from "@/lib/pricing";

export default function CartPage() {
  const { items, updateQty, removeItem, clear, subtotal, totalWeight, ready } =
    useCart();

  if (!ready) {
    return (
      <div className="max-w-[1500px] mx-auto px-4 py-8 text-center text-steel-500">
        Loading…
      </div>
    );
  }

  if (items.length === 0) {
    return (
      <div className="max-w-[1500px] mx-auto px-4 py-4">
        <div className="surface p-10 text-center">
          <h1 className="text-2xl font-bold text-steel-900 mb-1">
            Your BuyMetal cart is empty
          </h1>
          <p className="text-sm text-steel-700 mb-5">
            No minimums. Configure a piece and we&apos;ll cut it to size.
          </p>
          <div className="flex justify-center gap-3">
            <Link href="/shop" className="btn-primary">Shop materials</Link>
            <Link href="/drops" className="btn-secondary">Today&apos;s Deals</Link>
          </div>
        </div>
      </div>
    );
  }

  const longestPiece = Math.max(...items.map((it) => it.cut.lengthIn ?? 0), 0);
  const shipping = estimateShipping(totalWeight, longestPiece);
  const total = subtotal + shipping;
  const itemCount = items.reduce((n, it) => n + it.qty, 0);

  return (
    <div className="max-w-[1500px] mx-auto px-4 py-3">
      <div className="grid lg:grid-cols-[1fr_320px] gap-3">
        <div className="surface p-5">
          <div className="flex items-end justify-between border-b border-steel-200 pb-3 mb-3">
            <h1 className="text-2xl font-medium text-steel-900">Shopping Cart</h1>
            <Link href="/shop" className="link text-sm">
              Continue shopping
            </Link>
          </div>

          <div className="text-xs text-right text-steel-700 mb-2">Price</div>

          <ul className="divide-y divide-steel-200">
            {items.map((it) => {
              const lineUnit = it.unitPrice + it.cutFee + (it.certificate ? CERTIFICATE_FEE : 0);
              const lineTotal = lineUnit * it.qty;
              const cutDesc = it.dropId
                ? "Drop / remnant"
                : it.cut.widthIn
                  ? `${it.cut.widthIn}" × ${it.cut.lengthIn}"`
                  : `${it.cut.lengthIn}" length`;
              return (
                <li key={it.id} className="py-4 grid grid-cols-[120px_1fr_auto] gap-4">
                  <div className="aspect-square bg-steel-100 rounded-sm overflow-hidden border border-steel-200">
                    <MetalThumbnail
                      metal={it.metal}
                      shape={it.shape}
                      className="w-full h-full"
                    />
                  </div>
                  <div className="min-w-0">
                    <div className="text-base font-medium text-steel-900 hover:text-link line-clamp-2">
                      {it.productName}
                    </div>
                    <div className="text-xs text-steel-600 mt-0.5">
                      {metalLabel(it.metal)} · {shapeLabel(it.shape)} · {it.grade}
                    </div>
                    <div className="text-xs text-emerald-700 font-bold mt-1">In Stock</div>
                    <div className="text-xs text-steel-700 mt-1">
                      Cut: <strong>{cutDesc}</strong>
                      {" · "}
                      {fmtWeight(it.weightLb)} per piece
                      {it.certificate && " · Material certificate"}
                    </div>
                    <div className="text-xs text-steel-700 mt-0.5">
                      <span className="text-emerald-700 font-bold">FREE delivery</span> on this order
                    </div>

                    <div className="mt-2 flex items-center gap-3 text-sm">
                      <div className="inline-flex items-center border border-steel-300 rounded">
                        <button
                          onClick={() => updateQty(it.id, it.qty - 1)}
                          className="w-8 h-8 hover:bg-steel-50"
                          aria-label="Decrease"
                        >
                          −
                        </button>
                        <input
                          type="number"
                          value={it.qty}
                          onChange={(e) =>
                            updateQty(it.id, parseInt(e.target.value || "1", 10))
                          }
                          className="w-12 h-8 text-center text-sm border-x border-steel-300 focus:outline-none"
                        />
                        <button
                          onClick={() => updateQty(it.id, it.qty + 1)}
                          className="w-8 h-8 hover:bg-steel-50"
                          aria-label="Increase"
                        >
                          +
                        </button>
                      </div>
                      <span className="text-steel-300">|</span>
                      <button
                        onClick={() => removeItem(it.id)}
                        className="link text-sm"
                      >
                        Delete
                      </button>
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="text-lg font-bold text-steel-900">
                      {formatMoney(lineTotal)}
                    </div>
                    <div className="text-xs text-steel-500">
                      {formatMoney(lineUnit)} ea
                    </div>
                    {it.cutFee > 0 && (
                      <div className="text-xs text-steel-500">
                        Cut fee: {formatMoney(CUT_FEE)} ea
                      </div>
                    )}
                  </div>
                </li>
              );
            })}
          </ul>

          <div className="border-t border-steel-200 pt-3 text-right text-base">
            Subtotal ({itemCount} item{itemCount === 1 ? "" : "s"}):{" "}
            <strong className="text-steel-900">{formatMoney(subtotal)}</strong>
          </div>

          <div className="text-right mt-2">
            <button onClick={clear} className="link text-xs">
              Clear cart
            </button>
          </div>
        </div>

        <aside className="lg:sticky lg:top-[120px] self-start">
          <div className="surface p-4 space-y-3">
            <p className="text-sm text-steel-800">
              <span className="text-emerald-700">✓</span> Your order qualifies for{" "}
              <strong>FREE delivery</strong>.
            </p>
            <div className="text-base">
              Subtotal ({itemCount} item{itemCount === 1 ? "" : "s"}):{" "}
              <strong className="text-steel-900">{formatMoney(subtotal)}</strong>
            </div>
            <div className="text-xs text-steel-700">
              Shipping (est.): {formatMoney(shipping)} · Total weight: {fmtWeight(totalWeight)}
            </div>
            <div className="border-t border-steel-200 pt-3 text-base">
              Order total: <strong className="text-deal">{formatMoney(total)}</strong>
            </div>
            <Link href="/checkout" className="btn-primary w-full">
              Proceed to checkout
            </Link>
            <p className="text-xs text-steel-500">
              Final shipping calculated at checkout based on destination and package length.
            </p>
          </div>
        </aside>
      </div>
    </div>
  );
}

"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { useCart } from "@/lib/cart";
import {
  CERTIFICATE_FEE,
  estimateShipping,
  fmtWeight,
  formatMoney,
} from "@/lib/pricing";

export default function CheckoutPage() {
  const router = useRouter();
  const { items, subtotal, totalWeight, clear, ready } = useCart();
  const [submitting, setSubmitting] = useState(false);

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
            Your cart is empty
          </h1>
          <Link href="/shop" className="btn-primary mt-4 inline-flex">
            Shop materials
          </Link>
        </div>
      </div>
    );
  }

  const longestPiece = Math.max(...items.map((i) => i.cut.lengthIn ?? 0), 0);
  const shipping = estimateShipping(totalWeight, longestPiece);
  const tax = subtotal * 0.085;
  const total = subtotal + shipping + tax;
  const itemCount = items.reduce((n, it) => n + it.qty, 0);

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setSubmitting(true);
    setTimeout(() => {
      const orderId = `BM-${Date.now().toString().slice(-8)}`;
      try {
        sessionStorage.setItem(
          "buymetal_last_order",
          JSON.stringify({
            orderId,
            total,
            itemCount,
          }),
        );
      } catch {
        // ignore
      }
      clear();
      router.push(`/checkout/success?order=${orderId}`);
    }, 800);
  }

  return (
    <div className="max-w-[1500px] mx-auto px-4 py-3">
      <div className="surface px-5 py-3 mb-3 flex items-center justify-between">
        <h1 className="text-2xl font-medium text-steel-900">Checkout</h1>
        <span className="text-sm text-steel-700">
          {itemCount} item{itemCount === 1 ? "" : "s"}
        </span>
      </div>

      <form onSubmit={handleSubmit} className="grid lg:grid-cols-[1fr_320px] gap-3">
        <div className="surface p-5 space-y-6">
          <Section number="1" title="Shipping address">
            <div className="grid sm:grid-cols-2 gap-3">
              <Field label="Email" name="email" type="email" required />
              <Field label="Phone" name="phone" type="tel" />
              <Field label="First name" name="firstName" required />
              <Field label="Last name" name="lastName" required />
              <Field label="Company (optional)" name="company" wrap="sm:col-span-2" />
              <Field label="Street address" name="address1" required wrap="sm:col-span-2" />
              <Field label="Apt / suite (optional)" name="address2" wrap="sm:col-span-2" />
              <Field label="City" name="city" required />
              <Field label="State" name="state" required />
              <Field label="ZIP" name="zip" required />
              <Field label="Country" name="country" defaultValue="USA" />
            </div>
          </Section>

          <Section number="2" title="Payment method">
            <div className="rounded border border-dashed border-steel-300 bg-steel-50 p-4 text-sm text-steel-700">
              💳 Demo checkout — no card required and no payment processed.
              In production this would render Stripe Elements.
            </div>
            <div className="grid sm:grid-cols-2 gap-3 mt-3 opacity-50 pointer-events-none">
              <Field label="Card number" name="card" placeholder="4242 4242 4242 4242" />
              <div className="grid grid-cols-2 gap-3">
                <Field label="Exp" name="exp" placeholder="MM/YY" />
                <Field label="CVC" name="cvc" placeholder="123" />
              </div>
            </div>
          </Section>

          <Section number="3" title="Review your order">
            <ul className="divide-y divide-steel-200 text-sm">
              {items.map((it) => {
                const lineUnit = it.unitPrice + it.cutFee + (it.certificate ? CERTIFICATE_FEE : 0);
                return (
                  <li key={it.id} className="py-2 flex justify-between gap-3">
                    <div className="min-w-0">
                      <div className="font-medium text-steel-900 truncate">
                        {it.productName}
                      </div>
                      <div className="text-xs text-steel-500">
                        Qty {it.qty} · {fmtWeight(it.weightLb * it.qty)}
                      </div>
                    </div>
                    <div className="font-medium text-steel-900 whitespace-nowrap">
                      {formatMoney(lineUnit * it.qty)}
                    </div>
                  </li>
                );
              })}
            </ul>
          </Section>
        </div>

        <aside className="lg:sticky lg:top-[120px] self-start">
          <div className="surface p-4 space-y-3">
            <button type="submit" className="btn-primary w-full" disabled={submitting}>
              {submitting ? "Placing order…" : "Place your order"}
            </button>
            <p className="text-xs text-steel-500 leading-relaxed">
              By placing your order, you agree to BuyMetal&apos;s privacy notice and
              conditions of use. Demo only — no charge is made.
            </p>
            <div className="border-t border-steel-200 pt-3">
              <h3 className="font-bold text-steel-900 mb-2">Order Summary</h3>
              <div className="space-y-1 text-sm">
                <Row label="Items" value={formatMoney(subtotal)} />
                <Row label="Shipping &amp; handling" value={formatMoney(shipping)} />
                <div className="border-t border-steel-200 my-1" />
                <Row label="Total before tax" value={formatMoney(subtotal + shipping)} muted />
                <Row label="Estimated tax (8.5%)" value={formatMoney(tax)} muted />
              </div>
              <div className="border-t border-steel-200 mt-2 pt-2 flex justify-between text-base">
                <span className="font-bold text-deal">Order total:</span>
                <span className="font-bold text-deal">{formatMoney(total)}</span>
              </div>
            </div>
          </div>
        </aside>
      </form>
    </div>
  );
}

function Section({
  number,
  title,
  children,
}: {
  number: string;
  title: string;
  children: React.ReactNode;
}) {
  return (
    <section>
      <h2 className="text-lg font-bold text-steel-900 mb-3">
        <span className="text-steel-500 mr-1">{number}</span> {title}
      </h2>
      {children}
    </section>
  );
}

function Field({
  label,
  name,
  type = "text",
  required,
  defaultValue,
  placeholder,
  wrap,
}: {
  label: string;
  name: string;
  type?: string;
  required?: boolean;
  defaultValue?: string;
  placeholder?: string;
  wrap?: string;
}) {
  return (
    <div className={wrap}>
      <label className="label" htmlFor={name}>
        {label}
        {required && <span className="text-deal"> *</span>}
      </label>
      <input
        id={name}
        name={name}
        type={type}
        required={required}
        defaultValue={defaultValue}
        placeholder={placeholder}
        className="input"
      />
    </div>
  );
}

function Row({ label, value, muted }: { label: string; value: string; muted?: boolean }) {
  return (
    <div className="flex justify-between">
      <span className={muted ? "text-steel-500" : "text-steel-700"}>{label}</span>
      <span className={`font-medium ${muted ? "text-steel-500" : "text-steel-900"}`}>
        {value}
      </span>
    </div>
  );
}

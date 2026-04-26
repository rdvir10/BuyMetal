import Link from "next/link";

export default async function SuccessPage({
  searchParams,
}: {
  searchParams: Promise<{ order?: string }>;
}) {
  const sp = await searchParams;
  const orderId = sp.order ?? "BM-DEMO";

  return (
    <div className="max-w-[1200px] mx-auto px-4 py-3">
      <div className="surface p-6">
        <div className="flex items-start gap-3">
          <span className="text-emerald-600 text-3xl leading-none">✓</span>
          <div>
            <h1 className="text-2xl font-bold text-steel-900">
              Order placed, thanks!
            </h1>
            <p className="text-sm text-steel-700 mt-1">
              We&apos;ll send a confirmation email shortly with shipment tracking.
            </p>
          </div>
        </div>

        <div className="mt-5 grid md:grid-cols-3 gap-4 text-sm">
          <div className="bg-steel-50 border border-steel-200 rounded p-3">
            <div className="text-xs text-steel-500">Order number</div>
            <div className="text-lg font-bold text-steel-900 mt-0.5">{orderId}</div>
          </div>
          <div className="bg-steel-50 border border-steel-200 rounded p-3">
            <div className="text-xs text-steel-500">Estimated delivery</div>
            <div className="text-lg font-bold text-steel-900 mt-0.5">3–5 business days</div>
          </div>
          <div className="bg-steel-50 border border-steel-200 rounded p-3">
            <div className="text-xs text-steel-500">Shipping</div>
            <div className="text-lg font-bold text-emerald-700 mt-0.5">FREE delivery</div>
          </div>
        </div>

        <div className="mt-6 flex flex-wrap gap-3">
          <Link href="/shop" className="btn-primary">
            Continue shopping
          </Link>
          <Link href="/" className="btn-secondary">
            Back to home
          </Link>
        </div>

        <p className="mt-6 text-xs text-steel-500">
          Demo storefront — no payment was processed and no order will ship.
        </p>
      </div>
    </div>
  );
}

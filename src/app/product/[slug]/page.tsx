import Link from "next/link";
import { notFound } from "next/navigation";
import CutCalculator from "@/components/CutCalculator";
import MetalThumbnail from "@/components/MetalThumbnail";
import ProductCard from "@/components/ProductCard";
import StarRating from "@/components/StarRating";
import { metalLabel, shapeLabel } from "@/lib/catalog";
import { PRODUCTS, getProduct } from "@/lib/products";
import { formatMoney } from "@/lib/pricing";
import { formatCount, ratingFor } from "@/lib/ratings";

export default async function ProductPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const product = getProduct(slug);
  if (!product) notFound();

  const related = PRODUCTS.filter(
    (p) => p.id !== product.id && p.metal === product.metal,
  ).slice(0, 6);
  const r = ratingFor(product.id);

  return (
    <div className="max-w-[1500px] mx-auto px-4 py-3">
      <nav className="text-xs text-steel-600 mb-3">
        <Link href="/" className="link">Home</Link>
        <span className="mx-1.5">›</span>
        <Link href="/shop" className="link">All materials</Link>
        <span className="mx-1.5">›</span>
        <Link href={`/shop?metal=${product.metal}`} className="link">
          {metalLabel(product.metal)}
        </Link>
        <span className="mx-1.5">›</span>
        <span className="text-steel-700">{product.name}</span>
      </nav>

      <div className="surface p-4 grid lg:grid-cols-[1fr_1.4fr_300px] gap-6">
        {/* Left — image + thumbs */}
        <div>
          <div className="aspect-square bg-white border border-steel-200 rounded-sm overflow-hidden">
            <MetalThumbnail
              metal={product.metal}
              shape={product.shape}
              className="w-full h-full"
            />
          </div>
          <div className="mt-3 grid grid-cols-4 gap-2">
            {/* Stable thumbnail strip — variant views */}
            {[product.shape, "round-bar", "square-bar", "sheet"].slice(0, 4).map((s, i) => (
              <button
                key={i}
                type="button"
                className={`aspect-square bg-white rounded-sm border ${
                  i === 0 ? "border-link" : "border-steel-200 hover:border-link"
                } overflow-hidden`}
              >
                <MetalThumbnail
                  metal={product.metal}
                  shape={s as typeof product.shape}
                  className="w-full h-full"
                />
              </button>
            ))}
          </div>
        </div>

        {/* Middle — title, rating, description, bullets */}
        <div>
          <h1 className="text-2xl md:text-3xl font-medium text-steel-900 leading-snug">
            {product.name}
          </h1>
          <div className="text-sm mt-1">
            <span className="link">Visit the {metalLabel(product.metal)} Store</span>
          </div>
          <div className="mt-1 flex items-center gap-2">
            <StarRating stars={r.stars} count={r.count} size="md" />
            <span className="text-xs text-link">
              ({formatCount(r.count)} ratings)
            </span>
          </div>
          {product.popular && (
            <div className="mt-2">
              <span className="chip bg-deal text-white">#1 Bestseller</span>
              <span className="text-xs text-link ml-2">
                in {metalLabel(product.metal)} {shapeLabel(product.shape)}
              </span>
            </div>
          )}
          <hr className="my-3 border-steel-200" />

          <div className="flex items-baseline gap-2">
            <span className="text-xs text-steel-700">Price:</span>
            <span className="text-2xl font-medium text-steel-900">
              <span className="text-sm align-top relative top-1.5 mr-0.5">$</span>
              {product.unitPrice.toFixed(2)}
            </span>
            <span className="text-xs text-steel-500">
              {product.pricingMode === "per-inch" ? "/inch of length" : "/square inch"}
            </span>
          </div>
          <p className="text-xs text-steel-700 mt-1">
            <span className="text-emerald-700 font-bold">FREE delivery</span>{" "}
            on orders over {formatMoney(35)}.{" "}
            <Link href="/shop" className="link">Details</Link>
          </p>

          <hr className="my-3 border-steel-200" />

          <h2 className="font-bold text-steel-900 text-base mb-2">About this item</h2>
          <ul className="text-sm text-steel-800 space-y-1.5 list-disc pl-5 leading-snug">
            <li>{product.description}</li>
            <li>
              <strong>Grade:</strong> {product.grade}
              {product.finish && ` · ${product.finish}`}
            </li>
            <li>
              <strong>Cross-section:</strong> {product.dimensions}
            </li>
            <li>
              <strong>Density:</strong> {product.density} lb/in³
            </li>
            <li>
              <strong>Cut to your exact size</strong> — specify length and quantity at checkout. Cut tolerance ±1/16&quot;.
            </li>
            <li>
              No minimum order. Ships in 1–2 business days.
            </li>
          </ul>

          <h2 className="font-bold text-steel-900 text-base mt-5 mb-2">Product details</h2>
          <table className="text-sm w-full">
            <tbody className="divide-y divide-steel-200">
              <SpecRow label="Material" value={metalLabel(product.metal)} />
              <SpecRow label="Form" value={shapeLabel(product.shape)} />
              <SpecRow label="Grade" value={product.grade} />
              {product.finish && <SpecRow label="Finish" value={product.finish} />}
              <SpecRow label="Dimensions" value={product.dimensions} />
              <SpecRow label="Density" value={`${product.density} lb/in³`} />
              <SpecRow
                label="Stock"
                value={product.inStock ? "In stock — ships in 1–2 days" : "Out of stock"}
              />
              <SpecRow label="Origin" value="Made in USA" />
            </tbody>
          </table>
        </div>

        {/* Right — Buy Box */}
        <aside className="lg:sticky lg:top-[120px] self-start">
          <div className="surface p-4">
            <CutCalculator product={product} />
          </div>
        </aside>
      </div>

      {/* Customer reviews stub */}
      <section className="surface p-5 mt-4">
        <h2 className="section-title mb-2">Customer reviews</h2>
        <div className="grid md:grid-cols-[260px_1fr] gap-6">
          <div>
            <div className="flex items-center gap-2">
              <StarRating stars={r.stars} size="md" showCount={false} />
              <span className="font-bold text-steel-900">{r.stars} out of 5</span>
            </div>
            <p className="text-xs text-steel-600 mt-1">
              {formatCount(r.count)} global ratings
            </p>
            <div className="mt-3 space-y-1 text-sm">
              {[5, 4, 3, 2, 1].map((s) => {
                const pct = Math.max(2, Math.round((1 - Math.abs(s - r.stars) / 4) * 100));
                return (
                  <div key={s} className="flex items-center gap-2">
                    <span className="link w-10 text-xs">{s} star</span>
                    <span className="flex-1 h-4 bg-steel-100 rounded-sm overflow-hidden border border-steel-200">
                      <span className="block h-full bg-rating" style={{ width: `${pct}%` }} />
                    </span>
                    <span className="w-8 text-xs text-steel-700 text-right">{pct}%</span>
                  </div>
                );
              })}
            </div>
          </div>
          <div>
            <h3 className="font-bold text-steel-900 mb-2">Top review</h3>
            <div className="space-y-2">
              <StarRating stars={5} size="sm" showCount={false} />
              <p className="font-bold text-sm text-steel-900">
                Exactly the spec we needed
              </p>
              <p className="text-xs text-steel-600">
                Reviewed in the United States · Verified purchase
              </p>
              <p className="text-sm text-steel-800">
                Cut was clean and dimensions were spot on. Packaged well, arrived on time.
                Will order again for the next batch.
              </p>
            </div>
          </div>
        </div>
      </section>

      {related.length > 0 && (
        <section className="surface p-5 mt-4 mb-12">
          <h2 className="section-title mb-3">Customers also viewed</h2>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3">
            {related.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}

function SpecRow({ label, value }: { label: string; value: string }) {
  return (
    <tr>
      <th className="text-left py-1.5 font-bold text-steel-700 align-top w-1/3">{label}</th>
      <td className="py-1.5 text-steel-800">{value}</td>
    </tr>
  );
}

export function generateStaticParams() {
  return PRODUCTS.map((p) => ({ slug: p.slug }));
}

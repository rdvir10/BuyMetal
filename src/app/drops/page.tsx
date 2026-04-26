import Link from "next/link";
import AddDropButton from "@/components/AddDropButton";
import MetalThumbnail from "@/components/MetalThumbnail";
import StarRating from "@/components/StarRating";
import { metalLabel, shapeLabel } from "@/lib/catalog";
import { DROPS, getProductById } from "@/lib/products";
import { formatMoney } from "@/lib/pricing";
import { ratingFor } from "@/lib/ratings";

export default function DropsPage() {
  return (
    <div className="max-w-[1500px] mx-auto px-4 py-3">
      <nav className="text-xs text-steel-600 mb-3">
        <Link href="/" className="link">Home</Link>
        <span className="mx-1.5">›</span>
        <span className="text-steel-700">Today&apos;s Deals</span>
      </nav>

      {/* Hero strip */}
      <div className="surface px-5 py-6 mb-4 flex items-center gap-5 flex-wrap">
        <div className="bg-deal text-white px-3 py-2 rounded-sm font-extrabold text-2xl">
          DEALS
        </div>
        <div className="flex-1 min-w-0">
          <h1 className="text-2xl md:text-3xl font-bold text-steel-900">
            Today&apos;s Deals
          </h1>
          <p className="text-sm text-steel-700 mt-0.5">
            Production cut-offs, mill ends, and short pieces — priced by the pound.
            Limited stock.
          </p>
        </div>
        <div className="text-sm text-steel-700">
          Showing <strong>{DROPS.length}</strong> deals
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-3">
        {DROPS.map((d) => {
          const product = getProductById(d.productId);
          if (!product) return null;
          const total = d.weightLb * d.pricePerLb;
          const savings = Math.round((1 - total / d.originalPrice) * 100);
          const r = ratingFor(product.id);
          return (
            <div key={d.id} className="surface p-3 flex flex-col">
              <div className="aspect-square bg-steel-100 rounded-sm overflow-hidden relative mb-2">
                <MetalThumbnail
                  metal={product.metal}
                  shape={product.shape}
                  className="w-full h-full"
                />
                <span className="absolute top-1.5 left-1.5 chip bg-deal text-white">
                  −{savings}% Off
                </span>
              </div>
              <div className="text-[11px] text-steel-700">
                <span className="chip bg-deal text-white">Limited time deal</span>
              </div>
              <h3 className="text-sm text-steel-900 mt-1.5 line-clamp-2 leading-snug min-h-[2.5rem] hover:text-link">
                {d.sizeDescription}
              </h3>
              <p className="text-xs text-steel-500 mt-0.5">
                {metalLabel(product.metal)} · {shapeLabel(product.shape)} · {product.grade}
              </p>
              <div className="mt-1.5">
                <StarRating stars={r.stars} count={r.count} size="xs" />
              </div>
              <div className="mt-1.5 flex items-baseline gap-2">
                <span className="text-xl font-bold text-deal">
                  <span className="text-xs align-top relative top-1 mr-0.5">$</span>
                  {total.toFixed(2)}
                </span>
                <span className="text-xs text-steel-500 line-through">
                  List: {formatMoney(d.originalPrice)}
                </span>
              </div>
              <p className="text-xs text-steel-700 mt-0.5">
                {d.weightLb} lb · {d.qty} available
              </p>
              <p className="text-xs text-emerald-700 font-bold mt-1">FREE delivery on $35+</p>
              <div className="mt-auto pt-2.5">
                <AddDropButton drop={d} product={product} />
              </div>
            </div>
          );
        })}
      </div>

      <div className="surface px-5 py-4 mt-6 text-xs text-steel-700">
        <strong className="text-steel-900">About drops:</strong> production cut-offs are exact in
        size but appearance may include mill marks, light surface oxidation, or minor edge
        imperfections. They aren&apos;t certified to a specific test report. For traceability,
        order from the standard catalog.
      </div>
    </div>
  );
}

import Link from "next/link";
import MetalThumbnail from "@/components/MetalThumbnail";
import StarRating from "@/components/StarRating";
import { shapeLabel } from "@/lib/catalog";
import { formatMoney } from "@/lib/pricing";
import { ratingFor } from "@/lib/ratings";
import type { Product } from "@/lib/types";

export default function ProductCard({ product }: { product: Product }) {
  const rating = ratingFor(product.id);
  const startingAt =
    product.pricingMode === "per-inch"
      ? `${formatMoney(product.unitPrice)} /in`
      : `${formatMoney(product.unitPrice)} /sq in`;

  // Cheeky strikethrough "list price" for popular items to mimic the deal pattern.
  const listPrice = product.popular ? product.unitPrice * 1.18 : null;

  return (
    <div className="card flex flex-col h-full p-3 hover:shadow-md">
      <Link href={`/product/${product.slug}`} className="block">
        <div className="aspect-square bg-white overflow-hidden mb-3 relative">
          <MetalThumbnail
            metal={product.metal}
            shape={product.shape}
            className="w-full h-full"
          />
          {product.popular && (
            <span className="absolute top-1.5 left-1.5 chip bg-deal text-white">
              Bestseller
            </span>
          )}
        </div>
        <h3 className="text-sm text-steel-900 hover:text-link line-clamp-2 leading-snug min-h-[2.5rem]">
          {product.name}
        </h3>
        <p className="text-xs text-steel-500 mt-0.5">
          {product.grade} · {shapeLabel(product.shape)}
        </p>
      </Link>

      <div className="mt-1.5">
        <StarRating stars={rating.stars} count={rating.count} size="sm" />
      </div>

      <div className="mt-1.5 flex items-baseline gap-2">
        <span className="text-xl font-bold text-steel-900">
          <span className="text-xs align-top relative top-1 mr-0.5">$</span>
          {product.unitPrice.toFixed(2)}
        </span>
        <span className="text-xs text-steel-500">
          {product.pricingMode === "per-inch" ? "/in" : "/sq in"}
        </span>
        {listPrice && (
          <span className="text-xs text-steel-500 line-through">
            ${listPrice.toFixed(2)}
          </span>
        )}
      </div>

      <p className="text-xs text-steel-700 mt-1">
        Starting at <span className="font-medium">{startingAt}</span>
      </p>

      <p className="text-xs text-steel-700 mt-1">
        <span className="text-emerald-700 font-bold">FREE delivery</span>{" "}
        on orders $35+
      </p>

      <div className="mt-auto pt-3">
        <Link
          href={`/product/${product.slug}`}
          className="btn-primary w-full"
        >
          Configure &amp; add
        </Link>
      </div>
    </div>
  );
}

import Link from "next/link";
import MetalThumbnail from "@/components/MetalThumbnail";
import ProductCard from "@/components/ProductCard";
import StarRating from "@/components/StarRating";
import {
  CATEGORIES,
  MATERIAL_PLASTICS,
  SHAPES,
  materialsInCategory,
} from "@/lib/catalog";
import { DROPS, PRODUCTS, getProductById } from "@/lib/products";
import { formatMoney } from "@/lib/pricing";
import { ratingFor } from "@/lib/ratings";
import type { MaterialCategoryKey, Metal, Shape } from "@/lib/types";

const METAL_TILE_SHAPE: Record<Metal, Shape> = {
  steel: "square-bar",
  "tool-steel": "round-bar",
  aluminum: "round-bar",
  stainless: "sheet",
  brass: "round-tube",
  bronze: "round-bar",
  copper: "plate",
  "copper-nickel": "round-tube",
  "nickel-alloy": "round-bar",
  magnesium: "sheet",
  gratings: "plate",
  polycarbonate: "sheet",
  hdpe: "sheet",
  uhmw: "round-bar",
  delrin: "round-bar",
  nylon: "round-bar",
  peek: "round-bar",
  ptfe: "sheet",
};

// Headline categories get a full "Top picks" row each.
const TOP_CATEGORY_KEYS: MaterialCategoryKey[] = [
  "aluminum",
  "stainless-steel",
  "carbon-alloy-tool-steel",
  "copper-bronze-brass",
];

// Smaller categories share a single "Specialty alloys" row.
const SPECIALTY_CATEGORY_KEYS: MaterialCategoryKey[] = [
  "nickel-alloys",
  "magnesium",
  "copper-nickel",
  "gratings",
];

function productsInCategory(key: MaterialCategoryKey, limit?: number) {
  const metals = new Set(materialsInCategory(key).map((m) => m.key));
  const list = PRODUCTS.filter((p) => metals.has(p.metal));
  return limit ? list.slice(0, limit) : list;
}

export default function HomePage() {
  const popular = PRODUCTS.filter((p) => p.popular);
  const dealsRow = DROPS.slice(0, 6);
  const recs = [...popular].sort((a, b) => a.id.localeCompare(b.id)).slice(0, 6);

  return (
    <div id="top">
      {/* Hero banner */}
      <section className="relative bg-gradient-to-r from-brand-700 via-brand-500 to-brand-700 text-white">
        <div className="max-w-[1500px] mx-auto px-4 py-12 md:py-16 grid md:grid-cols-[1.4fr_1fr] gap-8 items-center">
          <div>
            <p className="text-accent text-sm font-bold mb-1">Limited time</p>
            <h1 className="text-3xl md:text-5xl font-extrabold tracking-tight leading-tight">
              Up to 50% off cut-to-size metal &amp; plastic
            </h1>
            <p className="mt-3 text-steel-100 max-w-xl">
              Aluminum, stainless, carbon &amp; tool steel, copper alloys,
              nickel, magnesium, and engineering plastics. Cut to your exact
              dimensions. Ships in 1–2 business days.
            </p>
            <div className="mt-5 flex flex-wrap gap-3">
              <Link href="/drops" className="btn-primary">
                Shop the deals
              </Link>
              <Link href="/shop" className="btn-secondary">
                Browse all materials
              </Link>
            </div>
          </div>

          <div className="hidden md:grid grid-cols-2 gap-3">
            {TOP_CATEGORY_KEYS.map((key) => {
              const info = CATEGORIES.find((c) => c.key === key)!;
              const sample = materialsInCategory(key)[0];
              if (!sample) return null;
              return (
                <Link
                  key={key}
                  href={`/shop?category=${key}`}
                  className="bg-white rounded p-3 hover:ring-2 hover:ring-accent transition-all"
                >
                  <div className="aspect-[4/3] bg-steel-100 mb-2 overflow-hidden rounded-sm">
                    <MetalThumbnail
                      metal={sample.key}
                      shape={METAL_TILE_SHAPE[sample.key]}
                      className="w-full h-full"
                    />
                  </div>
                  <div className="text-sm font-bold text-steel-900">
                    {info.label}
                  </div>
                  <div className="text-xs text-link">Shop now</div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* 4-up category cards above-the-fold */}
      <section className="-mt-8 relative z-10 max-w-[1500px] mx-auto px-4 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <CategoryQuad
          title="Sheets & Plates"
          items={[
            { metal: "aluminum", shape: "sheet", label: "Aluminum sheet" },
            { metal: "stainless", shape: "sheet", label: "Stainless sheet" },
            { metal: "steel", shape: "plate", label: "Steel plate" },
            { metal: "copper", shape: "sheet", label: "Copper sheet" },
          ]}
          ctaHref="/shop?shape=sheet"
        />
        <CategoryQuad
          title="Bars & Rods"
          items={[
            { metal: "steel", shape: "round-bar", label: "Steel round" },
            { metal: "aluminum", shape: "square-bar", label: "Aluminum square" },
            { metal: "stainless", shape: "round-bar", label: "Stainless round" },
            { metal: "brass", shape: "round-bar", label: "Brass round" },
          ]}
          ctaHref="/shop?shape=round-bar"
        />
        <CategoryQuad
          title="Engineering Plastics"
          items={[
            { metal: "delrin", shape: "round-bar", label: "Delrin / Acetal" },
            { metal: "polycarbonate", shape: "sheet", label: "Polycarbonate" },
            { metal: "peek", shape: "round-bar", label: "PEEK" },
            { metal: "ptfe", shape: "sheet", label: "PTFE" },
          ]}
          ctaHref="/shop?category=engineering-plastics"
        />
        <DealsCard deals={dealsRow.slice(0, 4)} />
      </section>

      {/* Today's Deals horizontal row */}
      <section className="max-w-[1500px] mx-auto px-4 mt-6">
        <div className="surface p-5">
          <div className="flex items-end justify-between mb-3 flex-wrap gap-2">
            <div>
              <h2 className="section-title">Today&apos;s Deals</h2>
              <p className="text-xs text-steel-600 mt-0.5">
                Production cut-offs and remnants. Limited stock — ships fast.
              </p>
            </div>
            <Link href="/drops" className="link text-sm">
              See all deals →
            </Link>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
            {dealsRow.map((d) => {
              const product = getProductById(d.productId);
              if (!product) return null;
              const total = d.weightLb * d.pricePerLb;
              const savings = Math.round((1 - total / d.originalPrice) * 100);
              return (
                <Link key={d.id} href="/drops" className="block group">
                  <div className="aspect-square bg-steel-100 rounded-sm overflow-hidden relative">
                    <MetalThumbnail
                      metal={product.metal}
                      shape={product.shape}
                      className="w-full h-full"
                    />
                    <span className="absolute top-1 left-1 chip bg-deal text-white">
                      −{savings}%
                    </span>
                  </div>
                  <div className="mt-1.5 text-xs">
                    <span className="chip bg-deal text-white">Deal</span>
                  </div>
                  <div className="mt-1 font-bold text-sm text-steel-900">
                    {formatMoney(total)}
                  </div>
                  <div className="text-xs text-steel-500 line-through">
                    List: {formatMoney(d.originalPrice)}
                  </div>
                  <div className="text-xs text-steel-700 mt-0.5 line-clamp-1 group-hover:text-link">
                    {d.sizeDescription}
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* Top picks — one surface card per headline category */}
      {TOP_CATEGORY_KEYS.map((key) => {
        const info = CATEGORIES.find((c) => c.key === key)!;
        const items = productsInCategory(key, 4);
        if (items.length === 0) return null;
        return (
          <section key={key} className="max-w-[1500px] mx-auto px-4 mt-6">
            <div className="surface p-5">
              <div className="flex items-end justify-between mb-3 flex-wrap gap-2">
                <h2 className="section-title">Top picks in {info.label}</h2>
                <Link href={`/shop?category=${key}`} className="link text-sm">
                  See all {info.label} →
                </Link>
              </div>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                {items.map((p) => (
                  <ProductCard key={p.id} product={p} />
                ))}
              </div>
            </div>
          </section>
        );
      })}

      {/* Specialty Alloys — Nickel, Magnesium, Copper-Nickel, Gratings */}
      <section className="max-w-[1500px] mx-auto px-4 mt-6">
        <div className="surface p-5">
          <div className="flex items-end justify-between mb-3 flex-wrap gap-2">
            <div>
              <h2 className="section-title">Specialty alloys &amp; gratings</h2>
              <p className="text-xs text-steel-600 mt-0.5">
                Nickel, magnesium, copper-nickel, and bar grating — for aerospace,
                marine, and industrial walkways.
              </p>
            </div>
            <Link href="/shop?category=nickel-alloys" className="link text-sm">
              Browse specialty →
            </Link>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-5">
            {SPECIALTY_CATEGORY_KEYS.map((key) => {
              const info = CATEGORIES.find((c) => c.key === key)!;
              const sample = materialsInCategory(key)[0];
              if (!sample) return null;
              return (
                <Link key={key} href={`/shop?category=${key}`} className="group block">
                  <div className="aspect-[4/3] bg-steel-100 rounded-sm overflow-hidden">
                    <MetalThumbnail
                      metal={sample.key}
                      shape={METAL_TILE_SHAPE[sample.key]}
                      className="w-full h-full"
                    />
                  </div>
                  <div className="text-sm font-bold text-steel-900 mt-1.5 group-hover:text-link">
                    {info.label}
                  </div>
                  <div className="text-xs text-steel-600 line-clamp-2">
                    {info.blurb}
                  </div>
                </Link>
              );
            })}
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {SPECIALTY_CATEGORY_KEYS.flatMap((k) => productsInCategory(k, 1)).map(
              (p) => (
                <ProductCard key={p.id} product={p} />
              ),
            )}
          </div>
        </div>
      </section>

      {/* Engineering Plastics row */}
      <section className="max-w-[1500px] mx-auto px-4 mt-6">
        <div className="surface p-5">
          <div className="flex items-end justify-between mb-3 flex-wrap gap-2">
            <div>
              <h2 className="section-title">Engineering Plastics</h2>
              <p className="text-xs text-steel-600 mt-0.5">
                Delrin, Nylon, UHMW, HDPE, Polycarbonate, PEEK, PTFE — cut to size, no minimums.
              </p>
            </div>
            <Link href="/shop?category=engineering-plastics" className="link text-sm">
              Shop all plastics →
            </Link>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-7 gap-3 mb-5">
            {MATERIAL_PLASTICS.map((m) => (
              <Link key={m.key} href={`/shop?metal=${m.key}`} className="group block">
                <div className="aspect-[4/3] bg-steel-100 rounded-sm overflow-hidden">
                  <MetalThumbnail
                    metal={m.key}
                    shape={METAL_TILE_SHAPE[m.key]}
                    className="w-full h-full"
                  />
                </div>
                <div className="text-sm font-bold text-steel-900 mt-1.5 group-hover:text-link">
                  {m.label}
                </div>
                <div className="text-xs text-steel-600 line-clamp-2">
                  {m.blurb}
                </div>
              </Link>
            ))}
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {productsInCategory("engineering-plastics", 4).map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </div>
      </section>

      {/* Recommendations row */}
      <section className="max-w-[1500px] mx-auto px-4 mt-6">
        <div className="surface p-5">
          <h2 className="section-title">Customers also bought</h2>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3 mt-4">
            {recs.map((p) => {
              const r = ratingFor(p.id);
              return (
                <Link key={p.id} href={`/product/${p.slug}`} className="block group">
                  <div className="aspect-square bg-steel-100 rounded-sm overflow-hidden">
                    <MetalThumbnail
                      metal={p.metal}
                      shape={p.shape}
                      className="w-full h-full"
                    />
                  </div>
                  <div className="text-xs text-steel-900 mt-2 line-clamp-2 group-hover:text-link">
                    {p.name}
                  </div>
                  <div className="mt-1">
                    <StarRating stars={r.stars} count={r.count} size="xs" />
                  </div>
                  <div className="font-bold text-sm text-steel-900 mt-1">
                    ${p.unitPrice.toFixed(2)}
                    <span className="text-[10px] font-normal text-steel-500 ml-0.5">
                      {p.pricingMode === "per-inch" ? "/in" : "/sq in"}
                    </span>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* Browse by shape — compact tile grid */}
      <section className="max-w-[1500px] mx-auto px-4 mt-6 mb-12">
        <div className="surface p-5">
          <h2 className="section-title">Shop by shape</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-8 gap-3 mt-4">
            {SHAPES.map((s) => (
              <Link
                key={s.key}
                href={`/shop?shape=${s.key}`}
                className="block text-center group"
              >
                <div className="aspect-square bg-steel-100 rounded-sm overflow-hidden">
                  <MetalThumbnail
                    metal="steel"
                    shape={s.key}
                    className="w-full h-full"
                  />
                </div>
                <div className="text-xs font-medium text-steel-900 mt-2 group-hover:text-link">
                  {s.label}
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

function CategoryQuad({
  title,
  items,
  ctaHref,
}: {
  title: string;
  items: { metal: Metal; shape: Shape; label: string }[];
  ctaHref: string;
}) {
  return (
    <div className="surface p-5">
      <h3 className="font-bold text-lg text-steel-900 mb-3">{title}</h3>
      <div className="grid grid-cols-2 gap-2">
        {items.map((it, i) => (
          <Link key={i} href={ctaHref} className="block text-xs group">
            <div className="aspect-square bg-steel-100 rounded-sm overflow-hidden">
              <MetalThumbnail metal={it.metal} shape={it.shape} className="w-full h-full" />
            </div>
            <div className="mt-1 text-steel-900 group-hover:text-link line-clamp-1">
              {it.label}
            </div>
          </Link>
        ))}
      </div>
      <Link href={ctaHref} className="link text-xs mt-3 inline-block">
        Shop all →
      </Link>
    </div>
  );
}

function DealsCard({ deals }: { deals: typeof DROPS }) {
  return (
    <div className="surface p-5">
      <h3 className="font-bold text-lg text-steel-900 mb-3">
        Today&apos;s top deals
      </h3>
      <div className="grid grid-cols-2 gap-2">
        {deals.map((d) => {
          const p = getProductById(d.productId);
          if (!p) return null;
          const total = d.weightLb * d.pricePerLb;
          const savings = Math.round((1 - total / d.originalPrice) * 100);
          return (
            <Link key={d.id} href="/drops" className="block group text-xs">
              <div className="aspect-square bg-steel-100 rounded-sm overflow-hidden relative">
                <MetalThumbnail metal={p.metal} shape={p.shape} className="w-full h-full" />
                <span className="absolute top-1 left-1 chip bg-deal text-white">−{savings}%</span>
              </div>
              <div className="mt-1 font-bold text-steel-900">{formatMoney(total)}</div>
              <div className="text-steel-500 line-through">{formatMoney(d.originalPrice)}</div>
            </Link>
          );
        })}
      </div>
      <Link href="/drops" className="link text-xs mt-3 inline-block">
        See all deals →
      </Link>
    </div>
  );
}

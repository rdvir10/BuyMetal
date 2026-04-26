import Link from "next/link";
import MetalThumbnail from "@/components/MetalThumbnail";
import StarRating from "@/components/StarRating";
import {
  CATEGORIES,
  METALS,
  SHAPES,
  categoryInfo,
  materialsInCategory,
  metalLabel,
  shapeLabel,
} from "@/lib/catalog";
import { PRODUCTS } from "@/lib/products";
import { formatMoney } from "@/lib/pricing";
import { ratingFor } from "@/lib/ratings";
import type { MaterialCategoryKey, Metal, Shape } from "@/lib/types";

type SearchParams = {
  category?: string;
  metal?: string;
  shape?: string;
  sort?: string;
  q?: string;
};

export default async function ShopPage({
  searchParams,
}: {
  searchParams: Promise<SearchParams>;
}) {
  const sp = await searchParams;
  const category = sp.category as MaterialCategoryKey | undefined;
  const metal = sp.metal as Metal | undefined;
  const shape = sp.shape as Shape | undefined;
  const sort = sp.sort ?? "popular";
  const q = (sp.q ?? "").trim().toLowerCase();

  // When a category is selected, expand to its constituent metals.
  const categoryMetalKeys = category
    ? new Set(materialsInCategory(category).map((m) => m.key))
    : null;

  let results = PRODUCTS.filter((p) => {
    if (categoryMetalKeys && !categoryMetalKeys.has(p.metal)) return false;
    if (metal && p.metal !== metal) return false;
    if (shape && p.shape !== shape) return false;
    if (q) {
      const hay = `${p.name} ${p.grade} ${p.metal} ${p.shape} ${p.dimensions}`.toLowerCase();
      if (!hay.includes(q)) return false;
    }
    return true;
  });

  results = [...results].sort((a, b) => {
    if (sort === "price-asc") return a.unitPrice - b.unitPrice;
    if (sort === "price-desc") return b.unitPrice - a.unitPrice;
    if (sort === "name") return a.name.localeCompare(b.name);
    if (sort === "rating") return ratingFor(b.id).stars - ratingFor(a.id).stars;
    return Number(b.popular ?? false) - Number(a.popular ?? false);
  });

  return (
    <div className="max-w-[1500px] mx-auto px-4 py-4">
      {/* Result-count + sort bar */}
      <div className="surface px-4 py-2.5 mb-4 flex items-center justify-between flex-wrap gap-3">
        <div className="text-sm text-steel-700">
          {q && <span>Results for &quot;<strong>{q}</strong>&quot;</span>}
          {!q && (
            <>
              <strong>{results.length}</strong> results
              {category ? ` in ${categoryInfo(category).label}` : ""}
              {metal ? ` · ${metalLabel(metal)}` : ""}
              {shape ? ` · ${shapeLabel(shape)}` : ""}
            </>
          )}
        </div>
        <div className="flex items-center gap-2 text-sm">
          <span className="text-steel-700">Sort by:</span>
          <select
            defaultValue={sort}
            className="text-sm border border-steel-300 rounded px-2 py-1 bg-white"
            disabled
          >
            <option value="popular">Featured</option>
            <option value="rating">Avg. customer review</option>
            <option value="price-asc">Price: Low to High</option>
            <option value="price-desc">Price: High to Low</option>
            <option value="name">Name (A–Z)</option>
          </select>
          <SortLinks category={category} metal={metal} shape={shape} sort={sort} q={q} />
        </div>
      </div>

      <div className="grid md:grid-cols-[220px_1fr] gap-4">
        {/* Left filter rail */}
        <aside className="surface p-4 self-start">
          <FilterGroup title="Category">
            <FilterLink
              href={hrefFor({ shape, sort, q })}
              active={!category && !metal}
              label="All categories"
            />
            {CATEGORIES.map((c) => {
              const keys = new Set(materialsInCategory(c.key).map((m) => m.key));
              const count = PRODUCTS.filter(
                (p) =>
                  keys.has(p.metal) && (!shape || p.shape === shape),
              ).length;
              if (count === 0) return null;
              return (
                <FilterLink
                  key={c.key}
                  href={hrefFor({ category: c.key, shape, sort, q })}
                  active={category === c.key && !metal}
                  label={c.label}
                  count={count}
                />
              );
            })}
          </FilterGroup>

          {/* When a category is active, expose the materials within it. */}
          {category && (
            <FilterGroup title="Material">
              <FilterLink
                href={hrefFor({ category, shape, sort, q })}
                active={!metal}
                label={`All ${categoryInfo(category).label}`}
              />
              {materialsInCategory(category).map((m) => {
                const count = PRODUCTS.filter(
                  (p) => p.metal === m.key && (!shape || p.shape === shape),
                ).length;
                if (count === 0) return null;
                return (
                  <FilterLink
                    key={m.key}
                    href={hrefFor({
                      category,
                      metal: m.key,
                      shape,
                      sort,
                      q,
                    })}
                    active={metal === m.key}
                    label={m.label}
                    count={count}
                  />
                );
              })}
            </FilterGroup>
          )}

          <FilterGroup title="Shape">
            <FilterLink
              href={hrefFor({ category, metal, sort, q })}
              active={!shape}
              label="Any shape"
            />
            {SHAPES.map((s) => {
              const count = PRODUCTS.filter(
                (p) =>
                  p.shape === s.key &&
                  (!metal || p.metal === metal) &&
                  (!categoryMetalKeys || categoryMetalKeys.has(p.metal)),
              ).length;
              if (count === 0) return null;
              return (
                <FilterLink
                  key={s.key}
                  href={hrefFor({ category, metal, shape: s.key, sort, q })}
                  active={shape === s.key}
                  label={s.label}
                  count={count}
                />
              );
            })}
          </FilterGroup>

          <FilterGroup title="Avg. Customer Review">
            <div className="space-y-1">
              {[4, 3, 2].map((n) => (
                <span key={n} className="block text-sm text-steel-700 hover:text-link cursor-pointer">
                  <StarRating stars={n} size="sm" showCount={false} /> &amp; up
                </span>
              ))}
            </div>
          </FilterGroup>

          <FilterGroup title="Deals">
            <Link href="/drops" className="link text-sm">
              Today&apos;s Deals →
            </Link>
          </FilterGroup>
        </aside>

        {/* Main results */}
        <div>
          {results.length === 0 ? (
            <div className="surface p-10 text-center">
              <div className="font-bold text-lg">No results</div>
              <p className="text-sm text-steel-600 mt-1">
                Try adjusting your filters.
              </p>
              <Link href="/shop" className="link text-sm mt-4 inline-block">
                Clear all filters
              </Link>
            </div>
          ) : (
            <ul className="space-y-3">
              {results.map((p) => (
                <li key={p.id} className="surface p-4">
                  <ResultRow productId={p.id} />
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </div>
  );
}

function ResultRow({ productId }: { productId: string }) {
  const product = PRODUCTS.find((p) => p.id === productId)!;
  const r = ratingFor(product.id);

  return (
    <div className="grid grid-cols-[96px_1fr] sm:grid-cols-[140px_1fr_220px] gap-3 sm:gap-4">
      {/* Image */}
      <Link href={`/product/${product.slug}`} className="block">
        <div className="aspect-square bg-steel-100 rounded-sm overflow-hidden">
          <MetalThumbnail
            metal={product.metal}
            shape={product.shape}
            className="w-full h-full"
          />
        </div>
      </Link>

      {/* Title + meta */}
      <div className="min-w-0">
        <Link
          href={`/product/${product.slug}`}
          className="text-sm sm:text-base font-medium text-steel-900 hover:text-link line-clamp-2"
        >
          {product.name}
        </Link>
        <div className="text-xs text-steel-500 mt-0.5 line-clamp-1">
          {product.grade}
          {product.finish && ` · ${product.finish}`}
          {" · "}
          {product.dimensions}
        </div>
        <div className="mt-1.5">
          <StarRating stars={r.stars} count={r.count} size="sm" />
        </div>
        {product.popular && (
          <span className="chip bg-accent text-brand-900 mt-2">
            Bestseller
          </span>
        )}
        <p className="hidden sm:block text-sm text-steel-700 mt-2 line-clamp-2">
          {product.description}
        </p>
      </div>

      {/* Right rail — wraps to a full-width row below on mobile */}
      <div className="col-span-2 sm:col-span-1 border-t border-steel-200 pt-3 sm:border-0 sm:pt-0">
        <div className="flex items-center justify-between gap-3 sm:flex-col sm:items-end sm:justify-start">
          <div className="text-left sm:text-right">
            <div className="flex items-baseline gap-1.5">
              <span className="text-xl sm:text-2xl font-bold text-steel-900">
                <span className="text-xs sm:text-sm align-top relative top-1 sm:top-1.5 mr-0.5">$</span>
                {product.unitPrice.toFixed(2)}
              </span>
              <span className="text-xs text-steel-500">
                {product.pricingMode === "per-inch" ? "/in" : "/sq in"}
              </span>
            </div>
            <p className="text-xs text-steel-700 mt-1">
              <span className="text-emerald-700 font-bold">FREE delivery</span>{" "}
              on {formatMoney(35)}+
            </p>
            <p className="hidden sm:block text-xs text-steel-700 mt-0.5">
              <span className="font-bold">In stock</span> · No minimum
            </p>
          </div>
          <Link
            href={`/product/${product.slug}`}
            className="btn-primary shrink-0 whitespace-nowrap sm:w-full"
          >
            Configure &amp; add
          </Link>
        </div>
      </div>
    </div>
  );
}

function FilterGroup({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <div className="mb-5 last:mb-0">
      <h3 className="font-bold text-sm text-steel-900 mb-1.5">{title}</h3>
      <div>{children}</div>
    </div>
  );
}

function FilterLink({
  href,
  active,
  label,
  count,
}: {
  href: string;
  active: boolean;
  label: string;
  count?: number;
}) {
  return (
    <Link
      href={href}
      className={`flex justify-between text-sm py-0.5 ${
        active ? "font-bold text-steel-900" : "text-link hover:text-link-hover hover:underline"
      }`}
    >
      <span>{label}</span>
      {count !== undefined && (
        <span className="text-xs text-steel-500">({count})</span>
      )}
    </Link>
  );
}

function SortLinks({
  category,
  metal,
  shape,
  sort,
  q,
}: {
  category?: string;
  metal?: string;
  shape?: string;
  sort: string;
  q?: string;
}) {
  const opts = [
    { key: "popular", label: "Featured" },
    { key: "rating", label: "Reviews" },
    { key: "price-asc", label: "Price ↑" },
    { key: "price-desc", label: "Price ↓" },
  ];
  return (
    <div className="hidden lg:flex gap-2 ml-2">
      {opts.map((o) => (
        <Link
          key={o.key}
          href={hrefFor({ category, metal, shape, sort: o.key, q })}
          className={`text-xs px-2 py-1 rounded ${
            sort === o.key
              ? "bg-steel-100 font-bold text-steel-900"
              : "text-link hover:underline"
          }`}
        >
          {o.label}
        </Link>
      ))}
    </div>
  );
}

function hrefFor(params: {
  category?: string;
  metal?: string;
  shape?: string;
  sort?: string;
  q?: string;
}) {
  const qs = new URLSearchParams();
  if (params.category) qs.set("category", params.category);
  if (params.metal) qs.set("metal", params.metal);
  if (params.shape) qs.set("shape", params.shape);
  if (params.sort && params.sort !== "popular") qs.set("sort", params.sort);
  if (params.q) qs.set("q", params.q);
  const s = qs.toString();
  return s ? `/shop?${s}` : "/shop";
}

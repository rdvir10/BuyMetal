"use client";

import { useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import {
  CERTIFICATE_FEE,
  CUT_FEE,
  estimateShipping,
  fmtWeight,
  formatMoney,
  priceLine,
} from "@/lib/pricing";
import { makeLineId, useCart } from "@/lib/cart";
import type { Product } from "@/lib/types";

export default function CutCalculator({ product }: { product: Product }) {
  const router = useRouter();
  const { addItem } = useCart();

  const isSheet = product.pricingMode === "per-sq-inch";
  const maxLen = product.maxLengthIn ?? 144;
  const maxSheetW = product.maxSheetWidthIn ?? 48;
  const maxSheetL = product.maxSheetLengthIn ?? 96;

  const [length, setLength] = useState<string>(isSheet ? "12" : "12");
  const [width, setWidth] = useState<string>("12");
  const [qty, setQty] = useState<number>(1);
  const [certificate, setCertificate] = useState(false);
  const [added, setAdded] = useState(false);

  const lengthNum = clamp(parseFloat(length) || 0, 0, isSheet ? maxSheetL : maxLen);
  const widthNum = clamp(parseFloat(width) || 0, 0, maxSheetW);

  const cut = isSheet
    ? { lengthIn: lengthNum, widthIn: widthNum }
    : { lengthIn: lengthNum };

  const valid =
    qty > 0 && lengthNum > 0 && (!isSheet || widthNum > 0);

  const result = useMemo(
    () => priceLine(product, cut, qty, certificate),
    [product, cut, qty, certificate],
  );

  const shipping = estimateShipping(result.weightLb * qty, lengthNum);

  function handleAdd() {
    if (!valid) return;
    addItem({
      id: makeLineId(),
      productId: product.id,
      productName: product.name,
      metal: product.metal,
      shape: product.shape,
      grade: product.grade,
      dimensions: product.dimensions,
      cut,
      qty,
      unitPrice: result.material,
      weightLb: result.weightLb,
      cutFee: CUT_FEE,
      certificate,
    });
    setAdded(true);
    setTimeout(() => setAdded(false), 1800);
  }

  function handleBuyNow() {
    handleAdd();
    router.push("/cart");
  }

  return (
    <div className="space-y-7">
      <div>
        <p className="text-xs text-steel-500 mb-1">Base price</p>
        <p className="text-2xl font-medium text-brand-900">
          {formatMoney(product.unitPrice)}
          <span className="text-sm text-steel-500 ml-1.5">
            {isSheet ? "/ sq in" : "/ in"}
          </span>
        </p>
      </div>

      {/* Dimensions */}
      <div className="space-y-4">
        <p className="text-xs uppercase tracking-wider text-steel-500">Cut to size</p>
        {isSheet ? (
          <div className="grid grid-cols-2 gap-3">
            <Field label={`Width (max ${maxSheetW}")`} value={width} onChange={setWidth} max={maxSheetW} />
            <Field label={`Length (max ${maxSheetL}")`} value={length} onChange={setLength} max={maxSheetL} />
          </div>
        ) : (
          <Field label={`Length (max ${maxLen}")`} value={length} onChange={setLength} max={maxLen} />
        )}

        {!isSheet && (
          <div className="flex flex-wrap gap-2">
            {[6, 12, 24, 36, 48].map((preset) => (
              <button
                key={preset}
                type="button"
                onClick={() => setLength(String(preset))}
                className={`text-xs px-3 py-1.5 rounded-full border transition-colors ${
                  length === String(preset)
                    ? "bg-brand-900 text-white border-brand-900"
                    : "border-steel-300 text-steel-700 hover:border-brand-900"
                }`}
              >
                {preset}"
              </button>
            ))}
          </div>
        )}

        {isSheet && (
          <div className="flex flex-wrap gap-2">
            {[
              [12, 12],
              [12, 24],
              [24, 24],
              [24, 48],
            ].map(([w, l]) => (
              <button
                key={`${w}x${l}`}
                type="button"
                onClick={() => {
                  setWidth(String(w));
                  setLength(String(l));
                }}
                className={`text-xs px-3 py-1.5 rounded-full border transition-colors ${
                  width === String(w) && length === String(l)
                    ? "bg-brand-900 text-white border-brand-900"
                    : "border-steel-300 text-steel-700 hover:border-brand-900"
                }`}
              >
                {w}" × {l}"
              </button>
            ))}
          </div>
        )}
      </div>

      {/* Quantity */}
      <div>
        <p className="text-xs uppercase tracking-wider text-steel-500 mb-2">Quantity</p>
        <div className="inline-flex items-center border border-steel-300 rounded-md">
          <button
            type="button"
            onClick={() => setQty(Math.max(1, qty - 1))}
            className="w-10 h-10 text-steel-700 hover:bg-steel-50"
            aria-label="Decrease"
          >
            −
          </button>
          <input
            type="number"
            min={1}
            value={qty}
            onChange={(e) => setQty(Math.max(1, parseInt(e.target.value || "1", 10)))}
            className="w-14 h-10 text-center text-sm border-x border-steel-300 focus:outline-none"
          />
          <button
            type="button"
            onClick={() => setQty(qty + 1)}
            className="w-10 h-10 text-steel-700 hover:bg-steel-50"
            aria-label="Increase"
          >
            +
          </button>
        </div>
      </div>

      {/* Certificate */}
      <label className="flex items-start gap-3 cursor-pointer">
        <input
          type="checkbox"
          checked={certificate}
          onChange={(e) => setCertificate(e.target.checked)}
          className="mt-1 w-4 h-4 accent-brand-900"
        />
        <span className="text-sm">
          <span className="font-medium text-brand-900">Material certificate</span>
          <span className="text-steel-500"> +{formatMoney(CERTIFICATE_FEE)} per piece</span>
          <p className="text-xs text-steel-500 mt-0.5">Mill test report for traceability and compliance.</p>
        </span>
      </label>

      {/* Price breakdown */}
      <div className="border-t border-steel-200 pt-6 space-y-2 text-sm">
        <Row label="Material" value={formatMoney(result.material)} />
        <Row label={`Cut fee × ${qty}`} value={formatMoney(CUT_FEE * qty)} muted />
        {certificate && (
          <Row label={`Certificate × ${qty}`} value={formatMoney(CERTIFICATE_FEE * qty)} muted />
        )}
        <Row label={`Weight × ${qty}`} value={fmtWeight(result.weightLb * qty)} muted />
        <Row label="Shipping (est.)" value={formatMoney(shipping)} muted />
        <div className="pt-3 mt-3 border-t border-steel-200 flex items-baseline justify-between">
          <span className="text-xs uppercase tracking-wider text-steel-500">Line total</span>
          <span className="text-3xl font-medium text-brand-900">
            {formatMoney(result.lineTotal)}
          </span>
        </div>
      </div>

      <div className="space-y-2">
        <button
          type="button"
          onClick={handleAdd}
          disabled={!valid}
          className="btn-primary w-full"
        >
          {added ? "Added to cart ✓" : "Add to Cart"}
        </button>
        <button
          type="button"
          onClick={handleBuyNow}
          disabled={!valid}
          className="btn-cta w-full"
        >
          Buy Now
        </button>
      </div>

      {!valid && (
        <p className="text-xs text-accent">Enter valid dimensions to see the price.</p>
      )}
    </div>
  );
}

function Field({
  label,
  value,
  onChange,
  max,
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
  max: number;
}) {
  return (
    <div>
      <div className="label">{label}</div>
      <input
        type="number"
        min={0}
        max={max}
        step={0.125}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="input"
      />
    </div>
  );
}

function Row({
  label,
  value,
  muted,
}: {
  label: string;
  value: string;
  muted?: boolean;
}) {
  return (
    <div className="flex justify-between">
      <span className={muted ? "text-steel-500" : "text-steel-700"}>{label}</span>
      <span className={`font-medium ${muted ? "text-steel-500" : "text-brand-900"}`}>{value}</span>
    </div>
  );
}

function clamp(n: number, min: number, max: number): number {
  return Math.max(min, Math.min(max, n));
}

import type { Product } from "./types";

export const CUT_FEE = 1.5;
export const CERTIFICATE_FEE = 12;

export function formatMoney(n: number): string {
  return n.toLocaleString("en-US", {
    style: "currency",
    currency: "USD",
  });
}

export function calcWeight(
  product: Product,
  cut: { lengthIn?: number; widthIn?: number },
): number {
  if (product.pricingMode === "per-sq-inch") {
    const w = cut.widthIn ?? 0;
    const l = cut.lengthIn ?? 0;
    const t = product.thicknessIn ?? 0;
    return w * l * t * product.density;
  }
  // per-inch length stock
  const len = cut.lengthIn ?? 0;
  const xs = product.crossSectionSqIn ?? 0;
  return len * xs * product.density;
}

export function calcMaterialPrice(
  product: Product,
  cut: { lengthIn?: number; widthIn?: number },
): number {
  if (product.pricingMode === "per-sq-inch") {
    const w = cut.widthIn ?? 0;
    const l = cut.lengthIn ?? 0;
    return w * l * product.unitPrice;
  }
  const len = cut.lengthIn ?? 0;
  return len * product.unitPrice;
}

export type LinePriceResult = {
  material: number;
  cutFee: number;
  certificate: number;
  unitTotal: number; // for one piece including fees
  lineTotal: number; // unit total * qty
  weightLb: number; // per piece
};

export function priceLine(
  product: Product,
  cut: { lengthIn?: number; widthIn?: number },
  qty: number,
  certificate: boolean,
): LinePriceResult {
  const material = calcMaterialPrice(product, cut);
  const cutFee = CUT_FEE;
  const certificate_ = certificate ? CERTIFICATE_FEE : 0;
  const unitTotal = material + cutFee + certificate_;
  const weight = calcWeight(product, cut);
  return {
    material,
    cutFee,
    certificate: certificate_,
    unitTotal,
    lineTotal: unitTotal * qty,
    weightLb: weight,
  };
}

export function estimateShipping(weightLb: number, longestPieceIn: number): number {
  if (weightLb === 0) return 0;
  const base = 9.99;
  const perLb = 0.65;
  const oversize = longestPieceIn > 72 ? 28 : longestPieceIn > 48 ? 12 : 0;
  return base + weightLb * perLb + oversize;
}

export function fmtWeight(lb: number): string {
  if (lb < 0.05) return "<0.05 lb";
  return `${lb.toFixed(2)} lb`;
}

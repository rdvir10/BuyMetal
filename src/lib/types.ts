export type Metal =
  // Metals
  | "steel"
  | "tool-steel"
  | "aluminum"
  | "stainless"
  | "brass"
  | "bronze"
  | "copper"
  | "copper-nickel"
  | "nickel-alloy"
  | "magnesium"
  | "gratings"
  // Plastics — kept on the same union so the rest of the app needn't fork.
  | "polycarbonate"
  | "hdpe"
  | "uhmw"
  | "delrin"
  | "nylon"
  | "peek"
  | "ptfe";

export type MaterialCategory = "metal" | "plastic";

// 9 top-level buckets aligned with the upstream Hadco catalog.
export type MaterialCategoryKey =
  | "aluminum"
  | "stainless-steel"
  | "engineering-plastics"
  | "carbon-alloy-tool-steel"
  | "gratings"
  | "copper-bronze-brass"
  | "copper-nickel"
  | "nickel-alloys"
  | "magnesium";

export type MaterialCategoryInfo = {
  key: MaterialCategoryKey;
  label: string;
  blurb: string;
  kind: MaterialCategory;
};

export type Shape =
  | "sheet"
  | "plate"
  | "round-bar"
  | "square-bar"
  | "flat-bar"
  | "angle"
  | "round-tube"
  | "square-tube";

export type PricingMode = "per-inch" | "per-sq-inch";

export type Product = {
  id: string;
  slug: string;
  name: string;
  metal: Metal;
  shape: Shape;
  grade: string;
  finish?: string;
  // Display dimensions for the cross-section, e.g. "1\" x 1/8\""
  dimensions: string;
  pricingMode: PricingMode;
  // For per-inch pricing: dollars per inch of length.
  // For per-sq-inch pricing: dollars per square inch of area.
  unitPrice: number;
  // Cross-sectional area in square inches (used for weight calc on length stock).
  crossSectionSqIn?: number;
  // Density in lb/in^3 — used for weight calc.
  density: number;
  // Sheets/plates have a fixed thickness in inches.
  thicknessIn?: number;
  // Maximum length we'll cut (inches). Defaults to 144" (12 ft).
  maxLengthIn?: number;
  // Maximum sheet dims (inches).
  maxSheetWidthIn?: number;
  maxSheetLengthIn?: number;
  description: string;
  inStock: boolean;
  popular?: boolean;
};

export type Drop = {
  id: string;
  productId: string;
  // Free-form description of the cut-off, e.g. "12\" x 4\" piece"
  sizeDescription: string;
  weightLb: number;
  pricePerLb: number;
  originalPrice: number;
  qty: number;
};

export type CartItem = {
  id: string; // unique line id
  productId: string;
  productName: string;
  metal: Metal;
  shape: Shape;
  grade: string;
  dimensions: string;
  // Custom cut for this line.
  cut: {
    lengthIn?: number;
    widthIn?: number;
  };
  qty: number;
  unitPrice: number; // computed price per unit (one cut piece)
  weightLb: number;
  cutFee: number;
  certificate: boolean;
  // Drop items reference an existing drop and skip cut math.
  dropId?: string;
};

export type MetalInfo = {
  key: Metal;
  label: string;
  blurb: string;
  // Hex used for chips/badges.
  color: string;
  category: MaterialCategory;
  categoryKey: MaterialCategoryKey;
};

export type ShapeInfo = {
  key: Shape;
  label: string;
  blurb: string;
};

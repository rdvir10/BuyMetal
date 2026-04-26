import type {
  MaterialCategoryInfo,
  MaterialCategoryKey,
  Metal,
  MetalInfo,
  ShapeInfo,
} from "./types";

// 9 top-level buckets sourced from the upstream Hadco catalog doc.
export const CATEGORIES: MaterialCategoryInfo[] = [
  {
    key: "aluminum",
    label: "Aluminum",
    kind: "metal",
    blurb:
      "1100, 2024, 3003, 5052, 5083, 6061, 6063, 7050, 7075 + tooling and tread plates.",
  },
  {
    key: "stainless-steel",
    label: "Stainless Steel",
    kind: "metal",
    blurb:
      "13-8 MO, 15-5 PH, 17-4 PH, 17-7 PH, 303, 304/304L, 316/316L, 321, 347, 410, 416, 420, 430, 440C.",
  },
  {
    key: "engineering-plastics",
    label: "Engineering Plastics",
    kind: "plastic",
    blurb:
      "Acetal/Delrin, Nylon, UHMW, HDPE, Polycarbonate, PTFE, PEEK, and more.",
  },
  {
    key: "carbon-alloy-tool-steel",
    label: "Carbon, Alloy & Tool Steel",
    kind: "metal",
    blurb:
      "Cold finished 1018/1045/12L14, alloy 4130/4140/4340, A36 hot rolled, plus A2/D2/O1/H13/P20 tool steel.",
  },
  {
    key: "gratings",
    label: "Gratings",
    kind: "metal",
    blurb:
      "Aluminum, galvanized, and carbon-steel bar grating panels for walkways and platforms.",
  },
  {
    key: "copper-bronze-brass",
    label: "Copper, Bronze & Brass",
    kind: "metal",
    blurb:
      "C101/C110 copper, 260/360/464 brass, 510 phosphor bronze, C630 aluminum-nickel bronze.",
  },
  {
    key: "copper-nickel",
    label: "Copper-Nickel Tube",
    kind: "metal",
    blurb:
      "C706 copper-nickel 90/10 tube — saltwater service, marine and shipboard.",
  },
  {
    key: "nickel-alloys",
    label: "Nickel Alloys",
    kind: "metal",
    blurb:
      "Inconel-grade 625, 718 — extreme corrosion and high-temperature service.",
  },
  {
    key: "magnesium",
    label: "Magnesium",
    kind: "metal",
    blurb:
      "AZ31B sheet, plate, and round bar — lightest structural metal.",
  },
];

export const METALS: MetalInfo[] = [
  // ---------- Aluminum ----------
  {
    key: "aluminum",
    label: "Aluminum",
    blurb: "6061, 7075, 2024, 5052 — aerospace and structural alloys.",
    color: "#94a3b8",
    category: "metal",
    categoryKey: "aluminum",
  },
  // ---------- Stainless Steel ----------
  {
    key: "stainless",
    label: "Stainless Steel",
    blurb: "304, 316, 17-4 PH, 416 — corrosion resistant, aerospace, food.",
    color: "#a8a29e",
    category: "metal",
    categoryKey: "stainless-steel",
  },
  // ---------- Carbon, Alloy & Tool Steel ----------
  {
    key: "steel",
    label: "Carbon & Alloy Steel",
    blurb: "Cold finished 1018, alloy 4140, hot rolled A36 — strong and weldable.",
    color: "#4b5563",
    category: "metal",
    categoryKey: "carbon-alloy-tool-steel",
  },
  {
    key: "tool-steel",
    label: "Tool Steel",
    blurb: "A2, D2, O1, H13, P20, S7 — wear resistance and tooling.",
    color: "#3b3f47",
    category: "metal",
    categoryKey: "carbon-alloy-tool-steel",
  },
  // ---------- Gratings ----------
  {
    key: "gratings",
    label: "Bar Grating",
    blurb: "Aluminum, galvanized, and carbon-steel bar grating panels.",
    color: "#7c8593",
    category: "metal",
    categoryKey: "gratings",
  },
  // ---------- Copper, Bronze & Brass ----------
  {
    key: "copper",
    label: "Copper",
    blurb: "C101 oxygen-free, C110 ETP — high conductivity, plumbing, art.",
    color: "#b87333",
    category: "metal",
    categoryKey: "copper-bronze-brass",
  },
  {
    key: "brass",
    label: "Brass",
    blurb: "C260, C360 free-cutting, C464 Naval Brass — fittings and decorative.",
    color: "#d4a574",
    category: "metal",
    categoryKey: "copper-bronze-brass",
  },
  {
    key: "bronze",
    label: "Bronze",
    blurb: "C510 phosphor bronze, C630 aluminum-nickel bronze — bearings, marine.",
    color: "#a87a44",
    category: "metal",
    categoryKey: "copper-bronze-brass",
  },
  // ---------- Copper-Nickel ----------
  {
    key: "copper-nickel",
    label: "Copper-Nickel",
    blurb: "C706 90/10 tube — saltwater service, marine, condensers.",
    color: "#a59889",
    category: "metal",
    categoryKey: "copper-nickel",
  },
  // ---------- Nickel Alloys ----------
  {
    key: "nickel-alloy",
    label: "Nickel Alloy",
    blurb: "Inconel-grade 625, 718 — extreme corrosion and high-temperature service.",
    color: "#7e8a8a",
    category: "metal",
    categoryKey: "nickel-alloys",
  },
  // ---------- Magnesium ----------
  {
    key: "magnesium",
    label: "Magnesium",
    blurb: "AZ31B — lightest structural metal, aerospace and electronics.",
    color: "#b6bdbe",
    category: "metal",
    categoryKey: "magnesium",
  },

  // ---------- Engineering Plastics ----------
  {
    key: "polycarbonate",
    label: "Polycarbonate",
    blurb: "Tough, impact resistant — machine guards, glazing.",
    color: "#d6cfa8",
    category: "plastic",
    categoryKey: "engineering-plastics",
  },
  {
    key: "hdpe",
    label: "HDPE",
    blurb: "Cutting boards, marine, chemical resistance.",
    color: "#dad8cf",
    category: "plastic",
    categoryKey: "engineering-plastics",
  },
  {
    key: "uhmw",
    label: "UHMW",
    blurb: "Bearings, wear strips — low friction, high abrasion.",
    color: "#dcdac9",
    category: "plastic",
    categoryKey: "engineering-plastics",
  },
  {
    key: "delrin",
    label: "Delrin / Acetal",
    blurb: "POM — precision machining, gears, bushings.",
    color: "#1f1f1f",
    category: "plastic",
    categoryKey: "engineering-plastics",
  },
  {
    key: "nylon",
    label: "Nylon",
    blurb: "Nylon 6/6 — wear-resistant gears, bushings, fasteners.",
    color: "#e8e2c8",
    category: "plastic",
    categoryKey: "engineering-plastics",
  },
  {
    key: "peek",
    label: "PEEK",
    blurb: "High-performance — chemical, thermal, aerospace, medical.",
    color: "#c89a52",
    category: "plastic",
    categoryKey: "engineering-plastics",
  },
  {
    key: "ptfe",
    label: "PTFE / Teflon",
    blurb: "Non-stick, chemically inert, high temperature.",
    color: "#f4f4f0",
    category: "plastic",
    categoryKey: "engineering-plastics",
  },
];

export const SHAPES: ShapeInfo[] = [
  { key: "sheet", label: "Sheet", blurb: "Thin flat stock by area." },
  { key: "plate", label: "Plate", blurb: "Thick flat stock by area." },
  { key: "round-bar", label: "Round Bar", blurb: "Solid round stock by length." },
  { key: "square-bar", label: "Square Bar", blurb: "Solid square stock by length." },
  { key: "flat-bar", label: "Flat Bar", blurb: "Rectangular stock by length." },
  { key: "angle", label: "Angle", blurb: "L-shape structural angle." },
  { key: "round-tube", label: "Round Tube", blurb: "Hollow round tube by length." },
  { key: "square-tube", label: "Square Tube", blurb: "Hollow square tube by length." },
];

export function metalLabel(key: string): string {
  return METALS.find((m) => m.key === key)?.label ?? key;
}

export function shapeLabel(key: string): string {
  return SHAPES.find((s) => s.key === key)?.label ?? key;
}

export function metalColor(key: string): string {
  return METALS.find((m) => m.key === key)?.color ?? "#94a3b8";
}

export function metalCategory(key: string): "metal" | "plastic" {
  return METALS.find((m) => m.key === key)?.category ?? "metal";
}

export function categoryInfo(key: MaterialCategoryKey): MaterialCategoryInfo {
  return CATEGORIES.find((c) => c.key === key) ?? CATEGORIES[0];
}

export function materialsInCategory(key: MaterialCategoryKey): MetalInfo[] {
  return METALS.filter((m) => m.categoryKey === key);
}

export const MATERIAL_METALS = METALS.filter((m) => m.category === "metal");
export const MATERIAL_PLASTICS = METALS.filter((m) => m.category === "plastic");

// Convenience: short label of a metal's parent category, used in chips.
export function categoryLabelForMetal(key: Metal): string {
  const m = METALS.find((x) => x.key === key);
  if (!m) return "";
  return categoryInfo(m.categoryKey).label;
}

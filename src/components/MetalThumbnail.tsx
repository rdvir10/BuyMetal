import { useId } from "react";
import type { Metal, Shape } from "@/lib/types";

type Variant = Shape | "billet";

const TONE: Record<
  Metal,
  { light: string; mid: string; dark: string; outline: string; bore: string }
> = {
  steel: {
    light: "#9aa3b3",
    mid: "#525a6a",
    dark: "#2c333f",
    outline: "#1a1f28",
    bore: "#0e1116",
  },
  aluminum: {
    light: "#f3f5f8",
    mid: "#aab4c4",
    dark: "#7a8493",
    outline: "#4a5360",
    bore: "#39414e",
  },
  stainless: {
    light: "#f5f7fa",
    mid: "#b4bac3",
    dark: "#8b929e",
    outline: "#5a6373",
    bore: "#3b424d",
  },
  brass: {
    light: "#f6dba0",
    mid: "#c69540",
    dark: "#7e5c20",
    outline: "#4f3a13",
    bore: "#3a2a0e",
  },
  copper: {
    light: "#f6c08c",
    mid: "#b87333",
    dark: "#7a4a1f",
    outline: "#3f250d",
    bore: "#2c1a09",
  },
  // Polycarbonate — slightly warmer, faintly amber.
  polycarbonate: {
    light: "#fbfaf3",
    mid: "#e0d9bf",
    dark: "#a89f78",
    outline: "#5e573a",
    bore: "#34301a",
  },
  // HDPE — milky off-white.
  hdpe: {
    light: "#fbfaf6",
    mid: "#dad7cb",
    dark: "#a8a597",
    outline: "#5d5a4f",
    bore: "#36342c",
  },
  // UHMW — similar to HDPE, slightly creamier.
  uhmw: {
    light: "#fcfaf2",
    mid: "#dcd8c5",
    dark: "#a8a48e",
    outline: "#5e5a48",
    bore: "#36332a",
  },
  // Delrin / Acetal black.
  delrin: {
    light: "#383838",
    mid: "#1d1d1d",
    dark: "#0a0a0a",
    outline: "#000000",
    bore: "#000000",
  },
  // Tool steel — darker gunmetal than mild steel.
  "tool-steel": {
    light: "#7d8590",
    mid: "#3a4049",
    dark: "#1c2128",
    outline: "#0d1117",
    bore: "#050709",
  },
  // Bronze — warm tan-brown, between brass and copper.
  bronze: {
    light: "#dcaf72",
    mid: "#a47840",
    dark: "#6b4a20",
    outline: "#412a10",
    bore: "#2c1c0a",
  },
  // Nickel alloy (Inconel-class) — faint warm cast on bright silver.
  "nickel-alloy": {
    light: "#e2e0d2",
    mid: "#9b9786",
    dark: "#5e5b50",
    outline: "#383530",
    bore: "#1f1d1a",
  },
  // Magnesium — pale gray with cool slightly-green undertone.
  magnesium: {
    light: "#dee4e2",
    mid: "#9aa6a5",
    dark: "#6b7574",
    outline: "#3a4140",
    bore: "#1f2423",
  },
  // Nylon — natural cream off-white.
  nylon: {
    light: "#fbf6e2",
    mid: "#e1d4a8",
    dark: "#a99c70",
    outline: "#5d5436",
    bore: "#352f1c",
  },
  // PEEK — natural amber-tan.
  peek: {
    light: "#e9c285",
    mid: "#b8862e",
    dark: "#7a5810",
    outline: "#3f2c08",
    bore: "#241906",
  },
  // PTFE — bright opaque white with a faint gray.
  ptfe: {
    light: "#fefefb",
    mid: "#e3e1d8",
    dark: "#b6b3a8",
    outline: "#7a7770",
    bore: "#4a4842",
  },
  // Bar grating — galvanized steel look, slightly cooler than mild steel.
  gratings: {
    light: "#aab2bd",
    mid: "#5b6470",
    dark: "#363c45",
    outline: "#1f2329",
    bore: "#0d1014",
  },
  // Copper-Nickel (90/10) — warm-tinted silver, between copper and stainless.
  "copper-nickel": {
    light: "#dbcec0",
    mid: "#9c8c7a",
    dark: "#5c5346",
    outline: "#332e26",
    bore: "#1d1a15",
  },
};

type Props = {
  metal: Metal;
  shape: Variant;
  className?: string;
};

export default function MetalThumbnail({ metal, shape, className }: Props) {
  const raw = useId();
  const id = `mt${raw.replace(/[^a-zA-Z0-9]/g, "")}`;
  const t = TONE[metal];
  const faceFill =
    metal === "stainless" ? `url(#${id}-brushed)` : `url(#${id}-face)`;

  return (
    <svg
      viewBox="0 0 200 150"
      preserveAspectRatio="xMidYMid slice"
      className={className}
      role="img"
      aria-label={`${metal} ${shape}`}
    >
      <defs>
        <linearGradient id={`${id}-face`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor={t.light} />
          <stop offset="55%" stopColor={t.mid} />
          <stop offset="100%" stopColor={t.dark} />
        </linearGradient>
        <linearGradient id={`${id}-side`} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor={t.mid} />
          <stop offset="100%" stopColor={t.dark} />
        </linearGradient>
        <linearGradient id={`${id}-top`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={t.light} />
          <stop offset="100%" stopColor={t.mid} />
        </linearGradient>
        <linearGradient id={`${id}-bg`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#fafaf9" />
          <stop offset="100%" stopColor="#e7e5e4" />
        </linearGradient>
        {metal === "stainless" && (
          <pattern
            id={`${id}-brushed`}
            patternUnits="userSpaceOnUse"
            width="2"
            height="3"
          >
            <rect width="2" height="3" fill={`url(#${id}-face)`} />
            <line
              x1="0"
              y1="0.5"
              x2="2"
              y2="0.5"
              stroke="rgba(0,0,0,0.07)"
              strokeWidth="0.4"
            />
            <line
              x1="0"
              y1="2"
              x2="2"
              y2="2"
              stroke="rgba(255,255,255,0.5)"
              strokeWidth="0.3"
            />
          </pattern>
        )}
      </defs>

      <rect width="200" height="150" fill={`url(#${id}-bg)`} />

      <ShapeArt id={id} shape={shape} faceFill={faceFill} tone={t} />
    </svg>
  );
}

function ShapeArt({
  id,
  shape,
  faceFill,
  tone,
}: {
  id: string;
  shape: Variant;
  faceFill: string;
  tone: (typeof TONE)[Metal];
}) {
  const stroke = tone.outline;
  const sw = 0.8;

  switch (shape) {
    case "round-bar":
      return (
        <g>
          <polygon
            points="70,40 180,52 180,98 70,110"
            fill={`url(#${id}-side)`}
            stroke={stroke}
            strokeWidth={sw}
          />
          <circle
            cx="70"
            cy="75"
            r="35"
            fill={faceFill}
            stroke={stroke}
            strokeWidth="1.2"
          />
          <ellipse
            cx="58"
            cy="62"
            rx="9"
            ry="5"
            fill="rgba(255,255,255,0.35)"
            transform="rotate(-30 58 62)"
          />
        </g>
      );

    case "round-tube":
      return (
        <g>
          <polygon
            points="70,40 180,52 180,98 70,110"
            fill={`url(#${id}-side)`}
            stroke={stroke}
            strokeWidth={sw}
          />
          <circle
            cx="70"
            cy="75"
            r="35"
            fill={faceFill}
            stroke={stroke}
            strokeWidth="1.2"
          />
          <circle
            cx="70"
            cy="75"
            r="20"
            fill={tone.bore}
            stroke={stroke}
            strokeWidth="0.8"
          />
          <ellipse
            cx="55"
            cy="62"
            rx="10"
            ry="3"
            fill="rgba(255,255,255,0.35)"
            transform="rotate(-30 55 62)"
          />
        </g>
      );

    case "square-bar":
      return (
        <g>
          <polygon
            points="105,40 180,28 180,98 105,110"
            fill={`url(#${id}-side)`}
            stroke={stroke}
            strokeWidth={sw}
          />
          <polygon
            points="35,40 105,40 180,28 110,28"
            fill={`url(#${id}-top)`}
            stroke={stroke}
            strokeWidth={sw}
          />
          <rect
            x="35"
            y="40"
            width="70"
            height="70"
            fill={faceFill}
            stroke={stroke}
            strokeWidth="1.2"
          />
        </g>
      );

    case "square-tube":
      return (
        <g>
          <polygon
            points="105,40 180,28 180,98 105,110"
            fill={`url(#${id}-side)`}
            stroke={stroke}
            strokeWidth={sw}
          />
          <polygon
            points="35,40 105,40 180,28 110,28"
            fill={`url(#${id}-top)`}
            stroke={stroke}
            strokeWidth={sw}
          />
          <rect
            x="35"
            y="40"
            width="70"
            height="70"
            fill={faceFill}
            stroke={stroke}
            strokeWidth="1.2"
          />
          <rect
            x="48"
            y="53"
            width="44"
            height="44"
            fill={tone.bore}
            stroke={stroke}
            strokeWidth="0.6"
          />
        </g>
      );

    case "flat-bar":
      return (
        <g>
          <polygon
            points="110,66 185,54 185,72 110,84"
            fill={`url(#${id}-side)`}
            stroke={stroke}
            strokeWidth={sw}
          />
          <polygon
            points="30,66 110,66 185,54 105,54"
            fill={`url(#${id}-top)`}
            stroke={stroke}
            strokeWidth={sw}
          />
          <rect
            x="30"
            y="66"
            width="80"
            height="18"
            fill={faceFill}
            stroke={stroke}
            strokeWidth="1.2"
          />
        </g>
      );

    case "angle":
      return (
        <g>
          {/* right face of vertical leg */}
          <polygon
            points="55,35 55,95 120,85 120,25"
            fill={`url(#${id}-side)`}
            stroke={stroke}
            strokeWidth={sw}
          />
          {/* right face of horizontal leg */}
          <polygon
            points="115,95 115,115 180,105 180,85"
            fill={`url(#${id}-side)`}
            stroke={stroke}
            strokeWidth={sw}
          />
          {/* top of vertical leg */}
          <polygon
            points="35,35 55,35 120,25 100,25"
            fill={`url(#${id}-top)`}
            stroke={stroke}
            strokeWidth={sw}
          />
          {/* top face of horizontal leg's protrusion */}
          <polygon
            points="55,95 115,95 180,85 120,85"
            fill={`url(#${id}-top)`}
            stroke={stroke}
            strokeWidth={sw}
          />
          {/* front L cross-section */}
          <path
            d="M35,35 L55,35 L55,95 L115,95 L115,115 L35,115 Z"
            fill={faceFill}
            stroke={stroke}
            strokeWidth="1.2"
          />
        </g>
      );

    case "sheet":
      return <Panel id={id} faceFill={faceFill} stroke={stroke} thickness={5} />;

    case "plate":
      return <Panel id={id} faceFill={faceFill} stroke={stroke} thickness={14} />;

    case "billet":
      return (
        <g>
          {/* right face */}
          <polygon
            points="135,30 180,18 180,118 135,132"
            fill={`url(#${id}-side)`}
            stroke={stroke}
            strokeWidth="1"
          />
          {/* top face */}
          <polygon
            points="55,30 135,30 180,18 100,18"
            fill={`url(#${id}-top)`}
            stroke={stroke}
            strokeWidth="1"
          />
          {/* front face */}
          <rect
            x="55"
            y="30"
            width="80"
            height="102"
            fill={faceFill}
            stroke={stroke}
            strokeWidth="1.4"
          />
        </g>
      );
  }
}

function Panel({
  id,
  faceFill,
  stroke,
  thickness,
}: {
  id: string;
  faceFill: string;
  stroke: string;
  thickness: number;
}) {
  const top = 50;
  const bottomFront = 90;
  const bottomBack = 50;
  const leftFront = 50;
  const leftBack = 30;
  const rightFront = 180;
  const rightBack = 160;

  return (
    <g>
      {/* front edge (shows thickness) */}
      <polygon
        points={`${leftFront},${bottomFront} ${rightFront},${bottomFront} ${rightFront},${bottomFront + thickness} ${leftFront},${bottomFront + thickness}`}
        fill={`url(#${id}-side)`}
        stroke={stroke}
        strokeWidth="0.8"
      />
      {/* right edge (shows thickness) */}
      <polygon
        points={`${rightBack},${bottomBack} ${rightFront},${bottomFront} ${rightFront},${bottomFront + thickness} ${rightBack},${bottomBack + thickness}`}
        fill={`url(#${id}-side)`}
        stroke={stroke}
        strokeWidth="0.8"
      />
      {/* top face */}
      <polygon
        points={`${leftBack},${top} ${rightBack},${bottomBack} ${rightFront},${bottomFront} ${leftFront},${bottomFront}`}
        fill={faceFill}
        stroke={stroke}
        strokeWidth="1"
      />
    </g>
  );
}

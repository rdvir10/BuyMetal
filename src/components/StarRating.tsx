import { formatCount } from "@/lib/ratings";

export default function StarRating({
  stars,
  count,
  size = "sm",
  showCount = true,
}: {
  stars: number;
  count?: number;
  size?: "xs" | "sm" | "md";
  showCount?: boolean;
}) {
  const px = size === "xs" ? 12 : size === "md" ? 18 : 14;
  const fillPct = Math.max(0, Math.min(100, (stars / 5) * 100));

  return (
    <span className="inline-flex items-center gap-1.5">
      <span
        className="relative inline-block"
        style={{ height: px, width: px * 5 + 2 }}
        aria-label={`Rated ${stars} out of 5`}
      >
        <Stars size={px} className="text-steel-300" />
        <span
          className="absolute inset-y-0 left-0 overflow-hidden"
          style={{ width: `${fillPct}%` }}
        >
          <Stars size={px} className="text-rating" />
        </span>
      </span>
      {showCount && count !== undefined && (
        <span className="text-xs text-link hover:text-link-hover hover:underline cursor-pointer">
          {formatCount(count)}
        </span>
      )}
    </span>
  );
}

function Stars({ size, className }: { size: number; className?: string }) {
  return (
    <span className={`inline-flex items-center ${className ?? ""}`}>
      {[0, 1, 2, 3, 4].map((i) => (
        <svg
          key={i}
          width={size}
          height={size}
          viewBox="0 0 20 20"
          fill="currentColor"
          aria-hidden
        >
          <path d="M10 1.5l2.6 5.27 5.82.85-4.21 4.1.99 5.78L10 14.77l-5.2 2.73.99-5.78L1.58 7.62l5.82-.85L10 1.5z" />
        </svg>
      ))}
    </span>
  );
}

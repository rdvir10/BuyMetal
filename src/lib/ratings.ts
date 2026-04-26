export type Rating = { stars: number; count: number };

// Deterministic pseudo-rating from an id so the same product always shows the same value.
export function ratingFor(id: string): Rating {
  let h = 0;
  for (let i = 0; i < id.length; i++) {
    h = (h * 131 + id.charCodeAt(i)) & 0xffff;
  }
  // Stars in 3.8..4.9 range, one decimal.
  const stars = Math.round((3.8 + (h % 12) / 10) * 10) / 10;
  // Count in 24..2400.
  const count = 24 + (h % 2400);
  return { stars, count };
}

export function formatCount(n: number): string {
  if (n >= 1000) return `${(n / 1000).toFixed(1)}K`;
  return String(n);
}

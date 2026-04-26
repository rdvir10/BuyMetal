"use client";

import { useState } from "react";
import { makeLineId, useCart } from "@/lib/cart";
import type { Drop, Product } from "@/lib/types";

export default function AddDropButton({
  drop,
  product,
}: {
  drop: Drop;
  product: Product;
}) {
  const { addItem } = useCart();
  const [added, setAdded] = useState(false);
  const total = drop.weightLb * drop.pricePerLb;

  function handleAdd() {
    addItem({
      id: makeLineId(),
      productId: product.id,
      productName: `[Drop] ${drop.sizeDescription}`,
      metal: product.metal,
      shape: product.shape,
      grade: product.grade,
      dimensions: drop.sizeDescription,
      cut: {},
      qty: 1,
      unitPrice: total,
      weightLb: drop.weightLb,
      cutFee: 0,
      certificate: false,
      dropId: drop.id,
    });
    setAdded(true);
    setTimeout(() => setAdded(false), 1500);
  }

  return (
    <button
      type="button"
      onClick={handleAdd}
      className="btn-primary w-full text-xs"
    >
      {added ? "Added ✓" : "Add to Cart"}
    </button>
  );
}

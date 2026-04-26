"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import type { CartItem } from "./types";
import { CERTIFICATE_FEE } from "./pricing";

const STORAGE_KEY = "buymetal_cart_v1";

type CartContextValue = {
  items: CartItem[];
  itemCount: number;
  subtotal: number;
  totalWeight: number;
  addItem: (item: CartItem) => void;
  updateQty: (id: string, qty: number) => void;
  removeItem: (id: string) => void;
  clear: () => void;
  ready: boolean;
};

const CartContext = createContext<CartContextValue | null>(null);

export function CartProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<CartItem[]>([]);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) setItems(JSON.parse(raw));
    } catch {
      // ignore
    }
    setReady(true);
  }, []);

  useEffect(() => {
    if (!ready) return;
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
    } catch {
      // ignore
    }
  }, [items, ready]);

  const addItem = useCallback((item: CartItem) => {
    setItems((curr) => [...curr, item]);
  }, []);

  const updateQty = useCallback((id: string, qty: number) => {
    setItems((curr) =>
      curr.map((it) => (it.id === id ? { ...it, qty: Math.max(1, qty) } : it)),
    );
  }, []);

  const removeItem = useCallback((id: string) => {
    setItems((curr) => curr.filter((it) => it.id !== id));
  }, []);

  const clear = useCallback(() => setItems([]), []);

  const value = useMemo<CartContextValue>(() => {
    const itemCount = items.reduce((n, it) => n + it.qty, 0);
    const subtotal = items.reduce(
      (s, it) =>
        s +
        (it.unitPrice + it.cutFee + (it.certificate ? CERTIFICATE_FEE : 0)) *
          it.qty,
      0,
    );
    const totalWeight = items.reduce((w, it) => w + it.weightLb * it.qty, 0);
    return {
      items,
      itemCount,
      subtotal,
      totalWeight,
      addItem,
      updateQty,
      removeItem,
      clear,
      ready,
    };
  }, [items, addItem, updateQty, removeItem, clear, ready]);

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart(): CartContextValue {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error("useCart must be used within CartProvider");
  return ctx;
}

export function makeLineId(): string {
  return `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
}

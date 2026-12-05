'use client';

import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from 'react';

export type CartLine = {
  variantSku: string;
  productSku: string;
  nameZh: string;
  nameEn: string;
  brandZh: string;
  brandEn: string;
  shadeNameZh: string | null;
  shadeNameEn: string | null;
  shadeHex: string | null;
  sizeLabel: string | null;
  price: number;
  image: string;
  quantity: number;
};

type CartContextValue = {
  lines: CartLine[];
  add: (line: Omit<CartLine, 'quantity'>, qty?: number) => void;
  setQty: (variantSku: string, qty: number) => void;
  remove: (variantSku: string) => void;
  clear: () => void;
  count: number;
  subtotal: number;
  ready: boolean;
};

const CartContext = createContext<CartContextValue | null>(null);
const STORAGE_KEY = 'cici.cart.v1';

export function CartProvider({ children }: { children: ReactNode }) {
  const [lines, setLines] = useState<CartLine[]>([]);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      if (raw) setLines(JSON.parse(raw) as CartLine[]);
    } catch {
      /* 本地存储损坏时从空购物车开始 */
    }
    setReady(true);
  }, []);

  useEffect(() => {
    if (!ready) return;
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(lines));
  }, [lines, ready]);

  const value = useMemo<CartContextValue>(() => {
    const add: CartContextValue['add'] = (line, qty = 1) => {
      setLines((prev) => {
        const idx = prev.findIndex((l) => l.variantSku === line.variantSku);
        if (idx >= 0) {
          const next = [...prev];
          next[idx] = { ...next[idx], quantity: next[idx].quantity + qty };
          return next;
        }
        return [...prev, { ...line, quantity: qty }];
      });
    };
    const setQty: CartContextValue['setQty'] = (variantSku, qty) => {
      setLines((prev) =>
        qty <= 0
          ? prev.filter((l) => l.variantSku !== variantSku)
          : prev.map((l) => (l.variantSku === variantSku ? { ...l, quantity: qty } : l)),
      );
    };
    const remove: CartContextValue['remove'] = (variantSku) =>
      setLines((prev) => prev.filter((l) => l.variantSku !== variantSku));

    return {
      lines,
      add,
      setQty,
      remove,
      clear: () => setLines([]),
      count: lines.reduce((n, l) => n + l.quantity, 0),
      subtotal: lines.reduce((n, l) => n + l.quantity * l.price, 0),
      ready,
    };
  }, [lines, ready]);

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart(): CartContextValue {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error('useCart 必须在 CartProvider 内使用');
  return ctx;
}

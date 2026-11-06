import { type Context, createContext, useContext, useEffect, useState, type ReactNode } from "react";
import { products, type Product } from "./products";

type Line = { id: string; qty: number };
type Ctx = {
  lines: (Line & { product: Product })[];
  count: number;
  subtotal: number;
  add: (id: string, qty?: number) => void;
  setQty: (id: string, qty: number) => void;
  remove: (id: string) => void;
  clear: () => void;
};

// Keep one context instance across hot reloads (a reloaded module would otherwise create a second one).
const g = globalThis as { __whiseCart?: Context<Ctx | null> };
const CartContext = (g.__whiseCart ??= createContext<Ctx | null>(null));
const KEY = "whise-cart";

export function CartProvider({ children }: { children: ReactNode }) {
  const [raw, setRaw] = useState<Line[]>([]);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    try { setRaw(JSON.parse(localStorage.getItem(KEY) || "[]")); } catch { /* empty */ }
    setLoaded(true);
  }, []);
  useEffect(() => { if (loaded) localStorage.setItem(KEY, JSON.stringify(raw)); }, [raw, loaded]);

  const lines = raw
    .map((l) => ({ ...l, product: products.find((p) => p.id === l.id)! }))
    .filter((l) => l.product);

  const value: Ctx = {
    lines,
    count: lines.reduce((s, l) => s + l.qty, 0),
    subtotal: lines.reduce((s, l) => s + l.qty * l.product.price, 0),
    add: (id, qty = 1) =>
      setRaw((r) => (r.some((l) => l.id === id) ? r.map((l) => (l.id === id ? { ...l, qty: l.qty + qty } : l)) : [...r, { id, qty }])),
    setQty: (id, qty) => setRaw((r) => (qty <= 0 ? r.filter((l) => l.id !== id) : r.map((l) => (l.id === id ? { ...l, qty } : l)))),
    remove: (id) => setRaw((r) => r.filter((l) => l.id !== id)),
    clear: () => setRaw([]),
  };
  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const c = useContext(CartContext);
  if (!c) throw new Error("useCart outside CartProvider");
  return c;
}

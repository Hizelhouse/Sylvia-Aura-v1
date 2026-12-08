"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import {
  type CartLine,
  calculateItemCount,
  calculateSubtotal,
  clampQuantity,
  isCartLine,
  makeLineKey,
  MAX_QUANTITY,
} from "@/lib/cart";

const STORAGE_KEY = "sylvia-aura-cart-v1";

type CartContextValue = {
  lines: CartLine[];
  itemCount: number;
  subtotal: number;
  /** False until localStorage has been read, to avoid hydration flicker. */
  ready: boolean;
  drawerOpen: boolean;
  openDrawer: () => void;
  closeDrawer: () => void;
  addLine: (input: Omit<CartLine, "key" | "quantity">, quantity?: number) => void;
  removeLine: (key: string) => void;
  setQuantity: (key: string, quantity: number) => void;
  clearCart: () => void;
  /** Text for a polite screen-reader announcement on add-to-cart. */
  lastAdded: string | null;
};

const CartContext = createContext<CartContextValue | null>(null);

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [lines, setLines] = useState<CartLine[]>([]);
  const [ready, setReady] = useState(false);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [lastAdded, setLastAdded] = useState<string | null>(null);
  const announcementTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  /* Read persisted cart once, on mount. */
  useEffect(() => {
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed: unknown = JSON.parse(raw);
        if (Array.isArray(parsed)) {
          setLines(parsed.filter(isCartLine));
        }
      }
    } catch {
      /* Corrupt or unavailable storage: start with an empty cart. */
    }
    setReady(true);
  }, []);

  /* Persist on every change, but only after the first read. */
  useEffect(() => {
    if (!ready) return;
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(lines));
    } catch {
      /* Storage full or blocked (private mode): the cart still works in memory. */
    }
  }, [lines, ready]);

  /* Lock body scroll while the drawer is open. */
  useEffect(() => {
    if (!drawerOpen) return;
    const original = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = original;
    };
  }, [drawerOpen]);

  const announce = useCallback((message: string) => {
    setLastAdded(message);
    if (announcementTimer.current) clearTimeout(announcementTimer.current);
    announcementTimer.current = setTimeout(() => setLastAdded(null), 3000);
  }, []);

  const addLine = useCallback<CartContextValue["addLine"]>(
    (input, quantity = 1) => {
      const key = makeLineKey(input.productId, input.size);
      const qty = clampQuantity(quantity);
      setLines((current) => {
        const existing = current.find((line) => line.key === key);
        if (existing) {
          return current.map((line) =>
            line.key === key
              ? { ...line, quantity: Math.min(MAX_QUANTITY, line.quantity + qty) }
              : line,
          );
        }
        return [...current, { ...input, key, quantity: qty }];
      });
      announce(`${input.name} (${input.size}) added to your bag.`);
    },
    [announce],
  );

  const removeLine = useCallback((key: string) => {
    setLines((current) => current.filter((line) => line.key !== key));
  }, []);

  const setQuantity = useCallback((key: string, quantity: number) => {
    setLines((current) =>
      current.map((line) =>
        line.key === key ? { ...line, quantity: clampQuantity(quantity) } : line,
      ),
    );
  }, []);

  const clearCart = useCallback(() => {
    setLines([]);
  }, []);

  const value = useMemo<CartContextValue>(
    () => ({
      lines,
      itemCount: calculateItemCount(lines),
      subtotal: calculateSubtotal(lines),
      ready,
      drawerOpen,
      openDrawer: () => setDrawerOpen(true),
      closeDrawer: () => setDrawerOpen(false),
      addLine,
      removeLine,
      setQuantity,
      clearCart,
      lastAdded,
    }),
    [lines, ready, drawerOpen, addLine, removeLine, setQuantity, clearCart, lastAdded],
  );

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart(): CartContextValue {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error("useCart must be used inside <CartProvider>");
  }
  return context;
}

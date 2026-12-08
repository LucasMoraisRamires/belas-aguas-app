"use client";

import { createContext, useContext, useEffect, useState, type ReactNode } from "react";
import { maxQuantity, type Product } from "@/lib/products";

// One line in the cart
export type CartItem = {
  slug: string;
  name: string;
  price: number;
  quantity: number;
  max: number; // highest quantity allowed (1 for unique plants)
};

// Everything the rest of the site can read or do with the cart
type CartContextValue = {
  items: CartItem[];
  count: number; // total number of plants
  total: number; // total price
  add: (product: Product) => void;
  setQuantity: (slug: string, quantity: number) => void;
  remove: (slug: string) => void;
  clear: () => void;
  isOpen: boolean; // is the cart panel open?
  open: () => void;
  close: () => void;
};

const CartContext = createContext<CartContextValue | null>(null);

const STORAGE_KEY = "belas-aguas-carrinho";

export function CartProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<CartItem[]>([]);
  const [loaded, setLoaded] = useState(false);
  const [isOpen, setIsOpen] = useState(false);

  // 1. When the site opens, load the cart saved in this browser (if any)
  useEffect(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) setItems(JSON.parse(saved));
    } catch {
      // saved data was invalid or storage is blocked: start with an empty cart
    }
    setLoaded(true);
  }, []);

  // 2. Every time the cart changes, save it again
  useEffect(() => {
    if (!loaded) return;
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
    } catch {
      // storage is blocked (e.g. private mode): the cart still works on this page
    }
  }, [items, loaded]);

  function add(product: Product) {
    const price = product.price;
    if (!product.available || price === null) return;
    const max = maxQuantity(product);

    setItems((current) => {
      const existing = current.find((i) => i.slug === product.slug);
      if (existing) {
        // already in the cart: add one more, up to the maximum
        return current.map((i) =>
          i.slug === product.slug ? { ...i, quantity: Math.min(i.quantity + 1, i.max) } : i
        );
      }
      // new in the cart
      return [...current, { slug: product.slug, name: product.name, price, quantity: 1, max }];
    });
  }

  function setQuantity(slug: string, quantity: number) {
    setItems((current) =>
      current
        .map((i) => (i.slug === slug ? { ...i, quantity: Math.min(quantity, i.max) } : i))
        .filter((i) => i.quantity > 0) // quantity 0 removes the item
    );
  }

  function remove(slug: string) {
    setItems((current) => current.filter((i) => i.slug !== slug));
  }

  function clear() {
    setItems([]);
  }

  const count = items.reduce((sum, i) => sum + i.quantity, 0);
  const total = items.reduce((sum, i) => sum + i.price * i.quantity, 0);

  return (
    <CartContext.Provider
      value={{
        items, count, total, add, setQuantity, remove, clear,
        isOpen, open: () => setIsOpen(true), close: () => setIsOpen(false),
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

// Any component can call useCart() to use the cart
export function useCart() {
  const context = useContext(CartContext);
  if (!context) throw new Error("useCart must be used inside <CartProvider>");
  return context;
}

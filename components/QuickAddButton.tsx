"use client";

import { useState } from "react";
import { useCart } from "./CartProvider";
import type { Product } from "@/lib/products";

// Small "Adicionar" button used on the catalogue cards
export default function QuickAddButton({ product }: { product: Product }) {
  const { items, add } = useCart();
  const [justAdded, setJustAdded] = useState(false);

  const inCart = items.find((i) => i.slug === product.slug);
  const reachedMax = inCart !== undefined && inCart.quantity >= inCart.max;

  function handleClick() {
    add(product);
    setJustAdded(true);
    setTimeout(() => setJustAdded(false), 1500);
  }

  return (
    <button
      type="button"
      onClick={handleClick}
      disabled={reachedMax}
      aria-label={`Adicionar ${product.name} ao carrinho`}
      className={`relative z-10 inline-flex min-h-11 shrink-0 items-center justify-center gap-1.5 rounded-full px-4 text-[15px] font-bold transition disabled:cursor-not-allowed ${
        justAdded
          ? "bg-leaf text-white"
          : "bg-indigo text-white hover:bg-indigo-dark disabled:bg-lavender disabled:text-indigo"
      }`}
    >
      <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none"
        stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M6 7h12l-1 13H7L6 7z" />
        <path d="M9 7a3 3 0 0 1 6 0" />
      </svg>
      {justAdded ? "Adicionado" : reachedMax ? "No carrinho" : "Adicionar"}
      {/* Quantity already in the cart, as a badge on the corner (keeps the button narrow) */}
      {inCart && (
        <span className="absolute -right-1 -top-2 flex h-5 min-w-5 items-center justify-center rounded-full bg-violet px-1 text-xs font-bold text-white ring-2 ring-white">
          {inCart.quantity}
        </span>
      )}
    </button>
  );
}

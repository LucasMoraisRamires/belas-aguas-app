"use client";

import { useState } from "react";
import { useCart } from "./CartProvider";
import type { Product } from "@/lib/products";

export default function AddToCartButton({ product }: { product: Product }) {
  const { items, add, open } = useCart();
  const [justAdded, setJustAdded] = useState(false);

  const inCart = items.find((i) => i.slug === product.slug);
  const reachedMax = inCart !== undefined && inCart.quantity >= inCart.max;

  function handleClick() {
    add(product);
    setJustAdded(true);
    setTimeout(() => setJustAdded(false), 2000); // back to normal after 2 seconds
  }

  return (
    <div className="flex flex-col gap-2">
      <button
        type="button"
        onClick={handleClick}
        disabled={reachedMax}
        className="inline-flex min-h-14 items-center justify-center gap-2 rounded-full bg-indigo px-7 text-lg font-bold text-white hover:bg-indigo-dark disabled:cursor-not-allowed disabled:bg-muted"
      >
        <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none"
          stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M6 7h12l-1 13H7L6 7z" />
          <path d="M9 7a3 3 0 0 1 6 0" />
        </svg>
        {reachedMax
          ? "Quantidade máxima no carrinho"
          : justAdded
            ? "Adicionado ao carrinho ✓"
            : "Adicionar ao carrinho"}
      </button>

      {inCart && (
        <p className="text-sm text-muted" aria-live="polite">
          {inCart.quantity} no carrinho ·{" "}
          <button type="button" onClick={open} className="font-semibold text-indigo underline">
            ver carrinho
          </button>
        </p>
      )}
    </div>
  );
}

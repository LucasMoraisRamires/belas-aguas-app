"use client";

import { useCart } from "./CartProvider";
import type { Product } from "@/lib/products";

// On the catalogue cards:
// - not in the cart yet → "Adicionar" button
// - already in the cart → quantity control  − 2 +
export default function QuickAddButton({ product }: { product: Product }) {
  const { items, add, setQuantity } = useCart();
  const inCart = items.find((i) => i.slug === product.slug);

  if (!inCart) {
    return (
      <button
        type="button"
        onClick={() => add(product)}
        aria-label={`Adicionar ${product.name} ao carrinho`}
        className="relative z-10 inline-flex min-h-11 shrink-0 items-center justify-center gap-1.5 rounded-full bg-indigo px-4 text-[15px] font-bold text-white transition hover:bg-indigo-dark"
      >
        <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none"
          stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M6 7h12l-1 13H7L6 7z" />
          <path d="M9 7a3 3 0 0 1 6 0" />
        </svg>
        Adicionar
      </button>
    );
  }

  const atMax = inCart.quantity >= inCart.max;

  return (
    <div
      className="relative z-10 inline-flex min-h-11 shrink-0 items-center rounded-full bg-indigo text-white"
      role="group"
      aria-label={`${product.name} no carrinho`}
    >
      <button
        type="button"
        onClick={() => setQuantity(product.slug, inCart.quantity - 1)}
        aria-label={
          inCart.quantity === 1
            ? `Remover ${product.name} do carrinho`
            : `Diminuir quantidade de ${product.name}`
        }
        className="flex h-11 w-11 items-center justify-center rounded-full text-xl font-bold hover:bg-indigo-dark"
      >
        {/* At 1, the "−" becomes a trash can: pressing it removes the plant */}
        {inCart.quantity === 1 ? (
          <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none"
            stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M4 7h16M10 11v6M14 11v6M6 7l1 13h10l1-13M9 7V4h6v3" />
          </svg>
        ) : (
          "−"
        )}
      </button>

      <span className="min-w-6 text-center font-bold" aria-live="polite">
        {inCart.quantity}
      </span>

      <button
        type="button"
        onClick={() => add(product)}
        disabled={atMax}
        aria-label={`Aumentar quantidade de ${product.name}`}
        className="flex h-11 w-11 items-center justify-center rounded-full text-xl font-bold hover:bg-indigo-dark disabled:cursor-not-allowed disabled:opacity-40 disabled:hover:bg-transparent"
      >
        +
      </button>
    </div>
  );
}

"use client";

import { useCart } from "./CartProvider";

export default function CartButton() {
  const { count, open } = useCart();

  return (
    <button
      type="button"
      onClick={open}
      aria-label={`Abrir carrinho, ${count} ${count === 1 ? "item" : "itens"}`}
      className="relative flex h-11 w-11 items-center justify-center rounded-full text-indigo hover:bg-lavender"
    >
      <svg aria-hidden="true" width="24" height="24" viewBox="0 0 24 24" fill="none"
        stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M6 7h12l-1 13H7L6 7z" />
        <path d="M9 7a3 3 0 0 1 6 0" />
      </svg>
      {count > 0 && (
        <span className="absolute -right-0.5 -top-0.5 flex h-5 min-w-5 items-center justify-center rounded-full bg-violet px-1 text-xs font-bold text-white">
          {count}
        </span>
      )}
    </button>
  );
}

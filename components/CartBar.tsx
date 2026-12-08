"use client";

import { useEffect, useRef, useState } from "react";
import { useCart } from "./CartProvider";
import { formatPrice } from "@/lib/products";

// Bar fixed at the bottom of the screen while the cart has items
export default function CartBar() {
  const { count, total, open, isOpen } = useCart();
  const [pop, setPop] = useState(false);
  const previousCount = useRef(count);

  // When the number of items goes up, the bar "pops" for a moment
  useEffect(() => {
    if (count > previousCount.current) {
      setPop(true);
      const timer = setTimeout(() => setPop(false), 300);
      previousCount.current = count;
      return () => clearTimeout(timer);
    }
    previousCount.current = count;
  }, [count]);

  // Nothing in the cart, or the cart panel is already open: no bar
  if (count === 0 || isOpen) return null;

  return (
    <>
      {/* Spacer the colour of the footer, so the bar never hides the footer's content */}
      <div className="h-24 bg-indigo-dark" aria-hidden="true" />

      <div className="fixed inset-x-0 bottom-0 z-40 px-3 pb-[max(0.75rem,env(safe-area-inset-bottom))]">
        <button
          type="button"
          onClick={open}
          className={`mx-auto flex min-h-16 w-full max-w-xl items-center justify-between gap-3 rounded-2xl bg-indigo px-5 text-left text-white shadow-2xl ring-1 ring-white/10 transition-transform duration-300 hover:bg-indigo-dark motion-reduce:transition-none ${
            pop ? "scale-105" : "scale-100"
          }`}
        >
          <span className="flex items-center gap-3">
            <span className="relative flex h-10 w-10 items-center justify-center rounded-full bg-white/15">
              <svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24" fill="none"
                stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M6 7h12l-1 13H7L6 7z" />
                <path d="M9 7a3 3 0 0 1 6 0" />
              </svg>
            </span>
            <span className="flex flex-col leading-tight">
              <span className="font-bold">
                {count} {count === 1 ? "item" : "itens"} no carrinho
              </span>
              <span className="text-sm text-lavender">{formatPrice(total)}</span>
            </span>
          </span>
          <span className="inline-flex items-center gap-1 rounded-full bg-white px-4 py-2 text-[15px] font-bold text-indigo">
            Ver carrinho
            <svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none"
              stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <path d="M5 12h14M13 6l6 6-6 6" />
            </svg>
          </span>
        </button>
      </div>
    </>
  );
}

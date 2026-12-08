"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import ChatIcon from "./ChatIcon";
import { useCart, type CartItem } from "./CartProvider";
import { formatPrice } from "@/lib/products";
import { whatsappLink } from "@/lib/site";

// Builds the WhatsApp message with the whole order
function buildMessage(items: CartItem[], total: number, name: string, cep: string) {
  const lines = items.map(
    (i) => `• ${i.quantity}x ${i.name} – ${formatPrice(i.price * i.quantity)}`
  );
  return [
    "Olá! Gostaria de fazer este pedido pelo site:",
    "",
    ...lines,
    "",
    `Total dos produtos: ${formatPrice(total)}`,
    ...(name.trim() ? [`Nome: ${name.trim()}`] : []),
    ...(cep.trim() ? [`CEP para o frete: ${cep.trim()}`] : []),
  ].join("\n");
}

export default function CartDrawer() {
  const { items, count, total, setQuantity, remove, clear, isOpen, close } = useCart();
  const [name, setName] = useState("");
  const [cep, setCep] = useState("");
  // true after "Finalizar pelo WhatsApp" was clicked: shows the "next steps" screen
  const [sent, setSent] = useState(false);
  const closeButton = useRef<HTMLButtonElement>(null);

  // Closing the panel also goes back from the "next steps" screen to the normal cart
  function handleClose() {
    setSent(false);
    close();
  }

  // The customer confirmed they sent the message: empty the cart and close
  function confirmSent() {
    clear();
    setSent(false);
    close();
  }

  // When the panel opens: the page behind stops scrolling,
  // and the keyboard focus starts on the close button
  useEffect(() => {
    if (!isOpen) return;
    document.body.style.overflow = "hidden";
    closeButton.current?.focus();
    return () => {
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  // While the panel is open, the Esc key closes it
  useEffect(() => {
    if (!isOpen) return;
    function onKey(e: KeyboardEvent) {
      if (e.key === "Escape") handleClose();
    }
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  });

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50">
      {/* Dark background: clicking it closes the cart */}
      <div className="absolute inset-0 bg-indigo-dark/50" onClick={handleClose} aria-hidden="true" />

      <aside
        role="dialog"
        aria-modal="true"
        aria-labelledby="titulo-carrinho"
        className="absolute inset-y-0 right-0 flex w-full max-w-md flex-col bg-cream shadow-2xl"
      >
        {/* Top bar */}
        <div className="flex items-center justify-between border-b border-sand bg-white px-5 py-4">
          <h2 id="titulo-carrinho" className="font-serif text-3xl font-semibold text-indigo">
            Seu carrinho {count > 0 && <span className="text-xl text-muted">({count})</span>}
          </h2>
          <button
            ref={closeButton}
            type="button"
            onClick={handleClose}
            aria-label="Fechar carrinho"
            className="flex h-11 w-11 items-center justify-center rounded-full text-indigo hover:bg-lavender"
          >
            <svg aria-hidden="true" width="24" height="24" viewBox="0 0 24 24" fill="none"
              stroke="currentColor" strokeWidth="2" strokeLinecap="round">
              <path d="M6 6l12 12M18 6L6 18" />
            </svg>
          </button>
        </div>

        {sent && items.length > 0 ? (
          /* "Next steps" screen, shown after the order was sent to WhatsApp */
          <div className="flex flex-1 flex-col items-center justify-center gap-5 px-6 text-center">
            <span className="flex h-16 w-16 items-center justify-center rounded-full bg-leaf-light text-leaf">
              <svg aria-hidden="true" width="32" height="32" viewBox="0 0 24 24" fill="none"
                stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <path d="M5 12l5 5L20 7" />
              </svg>
            </span>
            <div className="flex flex-col gap-2">
              <p className="font-serif text-3xl font-semibold text-indigo">
                Seu pedido está pronto no WhatsApp
              </p>
              <p className="text-muted">
                Para concluir, <strong className="text-ink">envie a mensagem</strong> que abriu no
                WhatsApp. A Belas Águas responde com o frete e a forma de pagamento.
              </p>
            </div>
            <p className="rounded-full bg-white px-4 py-2 font-bold text-indigo">
              {count} {count === 1 ? "item" : "itens"} · {formatPrice(total)}
            </p>
            <div className="flex w-full flex-col gap-3">
              <button type="button" onClick={confirmSent}
                className="inline-flex min-h-14 items-center justify-center rounded-full bg-indigo px-7 text-lg font-bold text-white hover:bg-indigo-dark">
                Já enviei, esvaziar carrinho
              </button>
              <a href={whatsappLink(buildMessage(items, total, name, cep))}
                target="_blank" rel="noopener noreferrer"
                className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full border-2 border-indigo px-7 font-bold text-indigo hover:bg-lavender">
                <ChatIcon />
                Abrir o WhatsApp de novo
              </a>
              <button type="button" onClick={() => setSent(false)}
                className="self-center text-sm font-semibold text-muted underline hover:text-indigo">
                Voltar ao carrinho
              </button>
            </div>
          </div>
        ) : items.length === 0 ? (
          /* Empty cart */
          <div className="flex flex-1 flex-col items-center justify-center gap-4 px-6 text-center">
            <p className="font-serif text-2xl font-semibold text-indigo">Seu carrinho está vazio</p>
            <p className="text-muted">Escolha suas plantas no catálogo e elas aparecem aqui.</p>
            <Link href="/#catalogo" onClick={handleClose}
              className="inline-flex min-h-12 items-center rounded-full bg-indigo px-7 font-bold text-white hover:bg-indigo-dark">
              Ver catálogo
            </Link>
          </div>
        ) : (
          <>
            {/* List of plants (scrolls if long) */}
            <ul className="flex-1 overflow-y-auto px-5 py-2">
              {items.map((item) => (
                <li key={item.slug} className="flex flex-col gap-3 border-b border-sand py-4">
                  <div className="flex items-start justify-between gap-3">
                    <Link href={`/plantas/${item.slug}`} onClick={handleClose}
                      className="font-serif text-xl font-bold leading-tight text-indigo hover:underline">
                      {item.name}
                    </Link>
                    <button type="button" onClick={() => remove(item.slug)}
                      className="shrink-0 text-sm font-semibold text-muted underline hover:text-indigo">
                      Remover
                    </button>
                  </div>

                  <div className="flex items-center justify-between">
                    {/* Quantity: − 2 + */}
                    <div className="flex items-center rounded-full border border-sand bg-white">
                      <button type="button"
                        onClick={() => setQuantity(item.slug, item.quantity - 1)}
                        aria-label={`Diminuir quantidade de ${item.name}`}
                        className="flex h-10 w-10 items-center justify-center rounded-full text-xl font-bold text-indigo hover:bg-lavender">
                        −
                      </button>
                      <span className="w-8 text-center font-bold" aria-live="polite">{item.quantity}</span>
                      <button type="button"
                        onClick={() => setQuantity(item.slug, item.quantity + 1)}
                        disabled={item.quantity >= item.max}
                        aria-label={`Aumentar quantidade de ${item.name}`}
                        className="flex h-10 w-10 items-center justify-center rounded-full text-xl font-bold text-indigo hover:bg-lavender disabled:cursor-not-allowed disabled:opacity-30">
                        +
                      </button>
                    </div>
                    <span className="text-lg font-bold">{formatPrice(item.price * item.quantity)}</span>
                  </div>
                  {item.max === 1 && <p className="text-xs text-muted">Exemplar único</p>}
                </li>
              ))}
            </ul>

            {/* Bottom: total, optional details and the WhatsApp button */}
            <div className="flex flex-col gap-3 border-t border-sand bg-white px-5 py-4">
              <div className="flex items-baseline justify-between">
                <span className="font-semibold">Total dos produtos</span>
                <span className="text-2xl font-bold text-indigo">{formatPrice(total)}</span>
              </div>
              <p className="text-sm text-muted">O frete é combinado pelo WhatsApp.</p>

              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label htmlFor="carrinho-nome" className="text-sm font-semibold">Seu nome (opcional)</label>
                  <input id="carrinho-nome" type="text" autoComplete="name" value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="mt-1 min-h-11 w-full rounded-xl border border-sand px-3 text-base focus:border-indigo focus:outline-none focus:ring-2 focus:ring-lavender" />
                </div>
                <div>
                  <label htmlFor="carrinho-cep" className="text-sm font-semibold">CEP (opcional)</label>
                  <input id="carrinho-cep" type="text" inputMode="numeric" autoComplete="postal-code"
                    maxLength={9} placeholder="00000-000" value={cep}
                    onChange={(e) => setCep(e.target.value)}
                    className="mt-1 min-h-11 w-full rounded-xl border border-sand px-3 text-base focus:border-indigo focus:outline-none focus:ring-2 focus:ring-lavender" />
                </div>
              </div>

              <a href={whatsappLink(buildMessage(items, total, name, cep))}
                target="_blank" rel="noopener noreferrer"
                onClick={() => setSent(true)}
                className="inline-flex min-h-14 items-center justify-center gap-2 rounded-full bg-indigo px-7 text-lg font-bold text-white hover:bg-indigo-dark">
                <ChatIcon size={20} />
                Finalizar pelo WhatsApp
              </a>
              <button type="button" onClick={clear}
                className="self-center text-sm font-semibold text-muted underline hover:text-indigo">
                Esvaziar carrinho
              </button>
            </div>
          </>
        )}
      </aside>
    </div>
  );
}

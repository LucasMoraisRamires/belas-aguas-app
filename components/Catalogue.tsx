"use client";

import { useState } from "react";
import ProductCard from "./ProductCard";
import type { Category, CategorySlug, Product } from "@/lib/products";

type Props = {
  products: Product[];
  categories: Category[];
};

// Removes accents and capital letters, so "Lótus" and "lotus" match
function normalize(text: string) {
  return text.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();
}

export default function Catalogue({ products, categories }: Props) {
  const [selected, setSelected] = useState<CategorySlug | "todas">("todas");
  const [search, setSearch] = useState("");

  const term = normalize(search.trim());

  // A product is shown only if it passes BOTH filters
  const visible = products.filter((p) => {
    const inCategory = selected === "todas" || p.category === selected;
    const matchesSearch =
      term === "" || normalize(`${p.name} ${p.details ?? ""}`).includes(term);
    return inCategory && matchesSearch;
  });

  const buttons = [
    { slug: "todas" as const, name: "Todas", count: products.length },
    ...categories.map((c) => ({
      slug: c.slug,
      name: c.name,
      count: products.filter((p) => p.category === c.slug).length,
    })),
  ];

  function clearFilters() {
    setSearch("");
    setSelected("todas");
  }

  return (
    <section id="catalogo" className="mx-auto max-w-6xl scroll-mt-24 px-4 pb-16">
      <div className="mb-6 border-t border-sand pt-14">
  <p className="text-sm font-bold uppercase tracking-[0.12em] text-violet">Catálogo</p>
  <h2 className="mt-2 font-serif text-4xl font-semibold text-indigo md:text-5xl">Nossas plantas</h2>
  <p className="mt-2 max-w-xl text-lg text-muted">
    Filtre por categoria ou busque pelo nome. Todas as plantas são cultivadas no nosso viveiro.
  </p>
</div>

      {/* Search box */}
      <div className="relative mb-4 max-w-md">
        <label htmlFor="busca" className="sr-only">Buscar planta</label>
        <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none"
          stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"
          className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-muted">
          <circle cx="11" cy="11" r="7" />
          <path d="M21 21l-4.3-4.3" />
        </svg>
        <input
          id="busca"
          type="search"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Buscar planta… ex.: Nymphaea, Colocasia"
          className="min-h-12 w-full rounded-full border border-sand bg-white pl-11 pr-4 text-base text-ink placeholder:text-muted focus:border-indigo focus:outline-none focus:ring-2 focus:ring-lavender"
        />
      </div>

      {/* Category buttons */}
      <div className="mb-6 flex flex-wrap gap-2" role="group" aria-label="Filtrar por categoria">
        {buttons.map((b) => {
          const active = selected === b.slug;
          return (
            <button
              key={b.slug}
              type="button"
              onClick={() => setSelected(b.slug)}
              aria-pressed={active}
              className={`min-h-11 rounded-full px-5 text-[15px] font-semibold transition ${
                active
                  ? "bg-indigo text-white"
                  : "border border-sand bg-white text-indigo hover:border-indigo"
              }`}
            >
              {b.name}{" "}
              <span className={active ? "text-lavender" : "text-muted"}>({b.count})</span>
            </button>
          );
        })}
      </div>

      {/* How many results, only while searching */}
      {term !== "" && (
        <p className="mb-4 text-sm text-muted" aria-live="polite">
          {visible.length} {visible.length === 1 ? "planta encontrada" : "plantas encontradas"} para “{search.trim()}”
        </p>
      )}

      {/* Results, or a message when nothing matches */}
      {visible.length === 0 ? (
        <div className="rounded-2xl border border-sand bg-white p-10 text-center">
          <p className="font-serif text-2xl font-semibold text-indigo">Nenhuma planta encontrada</p>
          <p className="mt-2 text-muted">Tente outro nome ou fale com a gente pelo WhatsApp.</p>
          <button
            type="button"
            onClick={clearFilters}
            className="mt-5 min-h-11 rounded-full bg-indigo px-6 font-bold text-white hover:bg-indigo-dark"
          >
            Limpar busca
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {visible.map((product) => (
            <ProductCard key={product.slug} product={product} />
          ))}
        </div>
      )}
    </section>
  );
}
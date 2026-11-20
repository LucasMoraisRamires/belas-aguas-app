

import ProductCard from "@/components/ProductCard";
import { PRODUCTS } from "@/lib/products";

export default function Home() {
  return (
    <section id="catalogo" className="mx-auto max-w-6xl px-4 py-12">
      <h2 className="mb-6 font-serif text-4xl font-semibold text-indigo">Catálogo</h2>

      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {PRODUCTS.map((product) => (
          <ProductCard key={product.slug} product={product} />
        ))}
      </div>
    </section>
  );
}
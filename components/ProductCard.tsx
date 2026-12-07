// components/ProductCard.tsx
import Link from "next/link";
import PlantPhoto from "./PlantPhoto";
import { Product, formatPrice } from "@/lib/products";

export default function ProductCard({ product }: { product: Product }) {
  return (
    <Link href={`/plantas/${product.slug}`}
      className="flex flex-col overflow-hidden rounded-2xl border border-sand bg-white transition hover:-translate-y-1 hover:shadow-lg">
      <div className="relative h-60 w-full">
        <PlantPhoto src={product.image} alt={product.name}
          sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw" />
      </div>

      <div className="flex flex-1 flex-col gap-2 px-4 pb-5 pt-4">
        {product.available ? (
          <span className="self-start rounded-full bg-leaf-light px-2.5 py-1 text-xs font-bold text-leaf">
            Disponível
          </span>
        ) : (
          <span className="self-start rounded-full bg-amber-100 px-2.5 py-1 text-xs font-bold text-amber-900">
            Esgotada · avise-me
          </span>
        )}
        <h3 className="font-serif text-2xl font-bold leading-tight text-indigo">{product.name}</h3>
        {product.details && <p className="text-sm text-muted">{product.details}</p>}
        <p className="mt-auto flex items-baseline gap-2 pt-1">
          <span className="text-lg font-bold">{formatPrice(product.price)}</span>
          {product.oldPrice && (
            <span className="text-sm text-muted line-through">{formatPrice(product.oldPrice)}</span>
          )}
        </p>
      </div>
    </Link>
  );
}
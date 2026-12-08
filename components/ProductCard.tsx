// components/ProductCard.tsx
import Link from "next/link";
import PlantPhoto from "./PlantPhoto";
import QuickAddButton from "./QuickAddButton";
import { Product, canBuy, formatPrice } from "@/lib/products";

export default function ProductCard({ product }: { product: Product }) {
  return (
    // "group" lets the photo, the name and the arrow react when the mouse is over the card.
    // "relative" lets the name's link stretch over the whole card.
    <div className="group relative flex flex-col overflow-hidden rounded-2xl border border-sand bg-white transition hover:-translate-y-1 hover:border-violet/40 hover:shadow-lg">
      <div className="relative h-60 w-full overflow-hidden">
        <div className="absolute inset-0 transition-transform duration-300 group-hover:scale-105 motion-reduce:transition-none motion-reduce:group-hover:scale-100">
          <PlantPhoto src={product.image} alt={product.name}
            sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw" />
        </div>
      </div>

      <div className="flex flex-1 flex-col gap-2 px-4 pb-4 pt-4">
        {product.available ? (
          <span className="self-start rounded-full bg-leaf-light px-2.5 py-1 text-xs font-bold text-leaf">
            Disponível
          </span>
        ) : (
          <span className="self-start rounded-full bg-amber-100 px-2.5 py-1 text-xs font-bold text-amber-900">
            Esgotada · avise-me
          </span>
        )}

        <h3 className="font-serif text-2xl font-bold leading-tight text-indigo">
          {/* The name is the link. Its invisible "after" layer covers the whole card,
              so clicking anywhere on the card opens the product page. */}
          <Link href={`/plantas/${product.slug}`}
            className="decoration-violet/50 underline-offset-4 after:absolute after:inset-0 group-hover:underline">
            {product.name}
          </Link>
        </h3>

        {product.details && <p className="text-sm text-muted">{product.details}</p>}

        {/* Always visible hint, so it also works on phones (no hover there) */}
        <span className="inline-flex items-center gap-1 text-sm font-bold text-violet">
          Ver detalhes
          <svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none"
            stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"
            className="transition-transform group-hover:translate-x-1 motion-reduce:transition-none">
            <path d="M5 12h14M13 6l6 6-6 6" />
          </svg>
        </span>

        {/* Price on the left, compact button on the right */}
        <div className="mt-auto flex flex-wrap items-center justify-between gap-x-3 gap-y-2 pt-2">
          <p className="flex flex-col leading-tight">
            {product.oldPrice && (
              <span className="text-sm text-muted line-through">{formatPrice(product.oldPrice)}</span>
            )}
            <span className="text-lg font-bold">{formatPrice(product.price)}</span>
          </p>
          {canBuy(product) && <QuickAddButton product={product} />}
        </div>
      </div>
    </div>
  );
}

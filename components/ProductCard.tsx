import Image from "next/image";
import Link from "next/link";
import { Product, formatPrice } from "@/lib/products";

export default function ProductCard({ product }: { product: Product }) {
  return (
    <Link href={`/plantas/${product.slug}`}
      className="flex flex-col overflow-hidden rounded-2xl border border-sand bg-white transition hover:-translate-y-1 hover:shadow-lg">
      <div className="relative h-60 w-full">
        <Image src={product.image} alt={product.name} fill
          sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
          className="object-cover" />
      </div>

      <div className="flex flex-col gap-2 px-4 pb-5 pt-4">
        {product.available ? (
          <span className="self-start rounded-full bg-leaf-light px-2.5 py-1 text-xs font-bold text-leaf">
            Disponível
          </span>
        ) : (
          <span className="self-start rounded-full bg-amber-100 px-2.5 py-1 text-xs font-bold text-amber-900">
            Esgotada · avise-me
          </span>
        )}
        <h3 className="font-serif text-2xl font-bold text-indigo">{product.name}</h3>
        <p className="text-sm text-muted">{product.light}</p>
        <p className="text-lg font-bold">{formatPrice(product.price)}</p>
      </div>
    </Link>
  );
}
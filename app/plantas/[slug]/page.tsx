// app/plantas/[slug]/page.tsx
import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import AddToCartButton from "@/components/AddToCartButton";
import ChatIcon from "@/components/ChatIcon";
import PlantPhoto from "@/components/PlantPhoto";
import ProductCard from "@/components/ProductCard";
import { PRODUCTS, canBuy, getProductBySlug, getCategory, formatPrice } from "@/lib/products";
import { whatsappLink } from "@/lib/site";

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const product = getProductBySlug(slug);
  if (!product) return {};
  return {
    title: `${product.name} | Belas Águas`,
    description: `${product.name} – ${getCategory(product.category).name}. Peça pelo WhatsApp.`,
  };
}

export default async function ProductPage({ params }: Props) {
  const { slug } = await params;
  const product = getProductBySlug(slug);
  if (!product) notFound();

  const category = getCategory(product.category);
  const related = PRODUCTS.filter(
    (p) => p.category === product.category && p.slug !== product.slug
  ).slice(0, 3);

  // WhatsApp message for this product alone
  const message = !product.available
    ? `Olá! Quando a ${product.name} volta a ficar disponível?`
    : product.price === null
      ? `Olá! Gostaria de saber mais sobre a ${product.name}.`
      : `Olá! Quero a ${product.name} (${formatPrice(product.price)}).`;

  return (
    <div className="mx-auto max-w-6xl px-4 py-6">
      <nav className="text-sm text-muted">
        <Link href="/" className="underline">Catálogo</Link> / {category.name} / {product.name}
      </nav>

      <section className="mt-6 grid gap-12 lg:grid-cols-2">
        <div className="relative h-[420px] overflow-hidden rounded-3xl lg:h-[520px]">
          <PlantPhoto src={product.image} alt={product.name} priority
            sizes="(min-width: 1024px) 50vw, 100vw" />
        </div>

        <div className="flex flex-col gap-5">
          {product.available ? (
            <span className="self-start rounded-full bg-leaf-light px-3 py-1 text-sm font-bold text-leaf">
              Disponível
            </span>
          ) : (
            <span className="self-start rounded-full bg-amber-100 px-3 py-1 text-sm font-bold text-amber-900">
              Esgotada
            </span>
          )}

          <div>
            <h1 className="font-serif text-5xl font-semibold text-indigo">{product.name}</h1>
            {product.details && <p className="mt-2 text-lg text-muted">{product.details}</p>}
          </div>

          <p className="whitespace-pre-line text-lg leading-relaxed text-muted">
            {product.description ?? "Descrição em breve."}
          </p>

          <p className="flex items-baseline gap-3">
            <span className="text-2xl font-bold">{formatPrice(product.price)}</span>
            {product.oldPrice && (
              <span className="text-lg text-muted line-through">{formatPrice(product.oldPrice)}</span>
            )}
          </p>

          {canBuy(product) ? (
            <>
              <AddToCartButton product={product} />
              <a href={whatsappLink(message)} target="_blank" rel="noopener noreferrer"
                className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full border-2 border-indigo px-7 font-bold text-indigo hover:bg-lavender">
                <ChatIcon />
                Pedir só esta pelo WhatsApp
              </a>
            </>
          ) : (
            <a href={whatsappLink(message)} target="_blank" rel="noopener noreferrer"
              className="inline-flex min-h-14 items-center justify-center gap-2 rounded-full bg-indigo px-7 text-lg font-bold text-white hover:bg-indigo-dark">
              <ChatIcon size={20} />
              {product.available ? "Consultar pelo WhatsApp" : "Avise-me quando voltar"}
            </a>
          )}

          <div className="rounded-2xl border border-sand bg-white p-4">
            <p className="text-sm text-muted">Categoria</p>
            <p className="font-bold text-indigo">{category.name}</p>
          </div>
        </div>
      </section>

      {related.length > 0 && (
        <section className="mt-16">
          <h2 className="mb-5 font-serif text-3xl font-semibold text-indigo">Combina com</h2>
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {related.map((p) => (
              <ProductCard key={p.slug} product={p} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}

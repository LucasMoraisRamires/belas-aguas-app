export type CategorySlug = "palustres" | "flutuantes-livres" | "flutuantes-fixas";

export type Category = {
  slug: CategorySlug;
  name: string;
  description: string;
};

export const CATEGORIES: Category[] = [
  { slug: "palustres", name: "Palustres & Emergentes", description: "Para margens e áreas rasas do lago" },
  { slug: "flutuantes-livres", name: "Flutuantes Livres", description: "Flutuam soltas na superfície da água" },
  { slug: "flutuantes-fixas", name: "Flutuantes Fixas", description: "Ninfeias e lótus enraizados no fundo" },
];

// What every product has
export type Product = {
  slug: string;              // used in the URL: /plantas/ninfeia-branca
  name: string;
  scientificName?: string;   // ? = optional
  category: CategorySlug;
  price: number | null;      // null = price not set yet
  available: boolean;
  image: string;
  light: string;
};

// Sample plants – later these come from Supabase
export const PRODUCTS: Product[] = [
  { slug: "ninfeia-branca", name: "Ninfeia branca", scientificName: "Nymphaea sp.",
    category: "flutuantes-fixas", price: null, available: true,
    image: "/plants/ninfeia-branca.jpg", light: "Sol pleno" },
  { slug: "ninfeia-tropical-roxa", name: "Ninfeia tropical roxa", scientificName: "Nymphaea sp.",
    category: "flutuantes-fixas", price: null, available: true,
    image: "/plants/ninfeia-roxa.jpg", light: "Sol pleno" },
  { slug: "ninfeia-rosa", name: "Ninfeia rosa", scientificName: "Nymphaea sp.",
    category: "flutuantes-fixas", price: null, available: false,
    image: "/plants/ninfeia-rosa.jpg", light: "Sol pleno" },
  { slug: "colocasia-negra", name: "Colocasia negra", scientificName: "Colocasia esculenta",
    category: "palustres", price: null, available: true,
    image: "/plants/colocasia-negra.jpg", light: "Meia-sombra" },
  { slug: "alocasia", name: "Alocásia", category: "palustres", price: null, available: true,
    image: "/plants/alocasia.jpg", light: "Meia-sombra" },
];

// Formats 45 as "R$ 45,00", or shows a fallback when there's no price
export function formatPrice(price: number | null) {
  if (price === null) return "Consulte o preço";
  return new Intl.NumberFormat("pt-BR", { style: "currency", currency: "BRL" }).format(price);
}
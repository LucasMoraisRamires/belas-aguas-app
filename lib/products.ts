// lib/products.ts
// Catálogo completo da Belas Águas (a partir do catálogo do WhatsApp, dez/2026).
// Mais tarde estes dados vão para o Supabase e são editados pelo painel admin.

export type CategorySlug =
  | "ninfeias"
  | "colocasias"
  | "flutuantes-fixas"
  | "flutuantes-livres"
  | "palustres"
  | "kits";

export type Category = {
  slug: CategorySlug;
  name: string;
  description: string;
  image: string;
};

export const CATEGORIES: Category[] = [
  { slug: "ninfeias", name: "Ninfeias",
    description: "Flores exuberantes para lagos ensolarados", image: "/plants/ninfeia-branca.jpg" },
  { slug: "colocasias", name: "Colocasias",
    description: "Folhagens marcantes para margens e áreas úmidas", image: "/plants/colocasia-negra.jpg" },
  { slug: "flutuantes-fixas", name: "Flutuantes Fixas",
    description: "Enraizadas no fundo, com folhas na superfície", image: "/plants/ninfeia-rosa.jpg" },
  { slug: "flutuantes-livres", name: "Flutuantes Livres",
    description: "Flutuam soltas na superfície da água", image: "/plants/ninfeia-roxa.jpg" },
  { slug: "palustres", name: "Palustres & Emergentes",
    description: "Para margens, áreas rasas e solos encharcados", image: "/plants/alocasia.jpg" },
  { slug: "kits", name: "Kits",
    description: "Combinações prontas para bacias e pequenos lagos", image: "/plants/ninfeia-branca.jpg" },
];

export type Product = {
  slug: string;            // usado na URL: /plantas/nymphaea-colorado
  name: string;
  category: CategorySlug;
  price: number | null;    // null = sem preço (ex.: pré-venda)
  oldPrice?: number;       // preço antigo, mostrado riscado (promoções)
  available: boolean;
  details?: string;        // linha curta: "Flutuante fixa; planta adulta"
  description?: string;    // texto completo da página do produto
  image?: string;          // ex.: "/plants/nymphaea-colorado.jpg" – sem foto mostra o logo
};

export const PRODUCTS: Product[] = [
  { slug: "nymphaea-nang-kwak", name: "Nymphaea 'Nang Kwak'", category: "ninfeias", price: 150, available: true, details: "Flutuante fixa; planta grande" },
  { slug: "nymphaea-tricolor-adulta", name: "Nymphaea 'Tricolor' – adulta", category: "ninfeias", price: 150, available: true, details: "Flutuante fixa; planta adulta" },
  { slug: "nymphaea-tricolor-muda", name: "Nymphaea 'Tricolor' – muda", category: "ninfeias", price: 50, available: true, details: "Flutuante fixa; muda" },
  { slug: "nymphaea-yellow-sensation", name: "Nymphaea 'Yellow Sensation'", category: "ninfeias", price: 250, available: true, details: "Flutuante fixa; muda grande" },
  { slug: "nymphaea-capensis", name: "Nymphaea capensis", category: "ninfeias", price: 150, available: true, details: "Flutuante fixa; planta grande" },
  { slug: "nymphaea-capensis-pink", name: "Nymphaea capensis 'Pink'", category: "ninfeias", price: 150, available: true, details: "Flutuante fixa; planta adulta" },
  { slug: "nymphaea-tina-g", name: "Nymphaea 'Tina' G", category: "ninfeias", price: 150, available: true, details: "Flutuante fixa; planta adulta" },
  { slug: "nymphaea-lotus", name: "Nymphaea lotus", category: "ninfeias", price: 50, available: true, details: "Flutuante fixa; planta jovem" },
  { slug: "nymphaea-caerulea-g", name: "Nymphaea caerulea G", category: "ninfeias", price: 150, available: true, details: "Planta adulta com 3 a 6 folhas" },
  { slug: "nymphaea-black-princess", name: "Nymphaea 'Black Princess'", category: "ninfeias", price: null, available: true, details: "Pré-venda; flutuante fixa" },
  { slug: "nymphaea-islamorada-muda-grande", name: "Nymphaea 'Islamorada' – muda grande", category: "ninfeias", price: 170, available: true, details: "Flutuante fixa; muda grande" },
  { slug: "nymphaea-islamorada-muda-jovem", name: "Nymphaea 'Islamorada' – muda jovem", category: "ninfeias", price: 75, available: true, details: "Flutuante fixa; muda jovem" },
  { slug: "nymphaea-colorado", name: "Nymphaea 'Colorado'", category: "ninfeias", price: 250, available: true },
  { slug: "nymphaea-paranee", name: "Nymphaea 'Paranee'", category: "ninfeias", price: 250, available: true, details: "Flutuante fixa; planta grande" },
  { slug: "nymphaea-micrantha", name: "Nymphaea micrantha", category: "ninfeias", price: 200, available: true, details: "Flutuante fixa; planta adulta" },
  { slug: "nymphaea-walter-pagels", name: "Nymphaea 'Walter Pagels'", category: "ninfeias", price: null, available: true, details: "Pré-venda; flutuante fixa" },
  { slug: "nymphaea-wanvisa", name: "Nymphaea 'Wanvisa'", category: "ninfeias", price: 280, available: true, details: "Flutuante fixa; planta adulta" },
  { slug: "promo-colocasias", name: "Promo Colocasias", category: "colocasias", price: 153, oldPrice: 180, available: true, details: "Combo de colocasias em promoção" },
  { slug: "colocasia-black-swan-no-1", name: "Colocasia 'Black Swan' nº 1", category: "colocasias", price: 80, available: true, details: "Planta palustre" },
  { slug: "colocasia-black-swan-no-2", name: "Colocasia 'Black Swan' nº 2", category: "colocasias", price: 180, available: true, details: "Planta palustre" },
  { slug: "colocasia-pharaoh-s-mask", name: "Colocasia 'Pharaoh's Mask'", category: "colocasias", price: 210, available: true, details: "Planta palustre" },
  { slug: "colocasia-maui-sunrise", name: "Colocasia 'Maui Sunrise'", category: "colocasias", price: 60, available: true, details: "Planta palustre/emergente" },
  { slug: "colocasia-esculenta-inhame-preto", name: "Colocasia esculenta (inhame-preto)", category: "colocasias", price: 30, available: true, details: "Palustre; muda" },
  { slug: "colocasia-helena", name: "Colocasia 'Helena'", category: "colocasias", price: 60, available: true, details: "Planta palustre" },
  { slug: "colocasia-kona-coffee", name: "Colocasia 'Kona Coffee'", category: "colocasias", price: 180, available: true },
  { slug: "colocasia-kona-coffee-2", name: "Colocasia 'Kona Coffee'", category: "colocasias", price: 60, available: true, details: "Planta palustre" },
  { slug: "colocasia-mojito-no-1", name: "Colocasia 'Mojito' nº 1", category: "colocasias", price: 100, available: true },
  { slug: "colocasia-mojito-no-2", name: "Colocasia 'Mojito' nº 2", category: "colocasias", price: 210, available: true },
  { slug: "colocasia-tossakan", name: "Colocasia 'Tossakan'", category: "colocasias", price: 350, available: true, details: "Planta palustre" },
  { slug: "colocasia-hawaiian-punch", name: "Colocasia 'Hawaiian Punch'", category: "colocasias", price: 60, available: true, details: "Planta palustre" },
  { slug: "colocasia-hawaiian-punch-2", name: "Colocasia 'Hawaiian Punch'", category: "colocasias", price: 150, available: true, details: "Planta palustre" },
  { slug: "colocasia-tea-cup-no-1", name: "Colocasia 'Tea Cup' nº 1", category: "colocasias", price: 60, available: true, details: "Planta palustre" },
  { slug: "colocasia-tea-cup-no-2", name: "Colocasia 'Tea Cup' nº 2", category: "colocasias", price: 110, available: true, details: "Planta palustre" },
  { slug: "colocasia-tea-cup-no-3", name: "Colocasia 'Tea Cup' nº 3", category: "colocasias", price: 140, available: true, details: "Planta palustre" },
  { slug: "colocasia-illustris-no-3", name: "Colocasia 'Illustris' nº 3", category: "colocasias", price: 80, available: true, details: "Planta palustre" },
  { slug: "colocasia-nancy-s-revenge", name: "Colocasia 'Nancy's Revenge'", category: "colocasias", price: 60, available: true, details: "Planta palustre" },
  { slug: "colocasia-lemon-lime-gecko", name: "Colocasia 'Lemon Lime Gecko'", category: "colocasias", price: 60, available: true, details: "Planta palustre" },
  { slug: "colocasia-lemon-lime-gecko-2", name: "Colocasia 'Lemon Lime Gecko'", category: "colocasias", price: 40, available: true, details: "Planta palustre" },
  { slug: "colocasia-crocodile-leaf", name: "Colocasia 'Crocodile Leaf'", category: "colocasias", price: 90, available: true },
  { slug: "colocasia-yellow-splash", name: "Colocasia 'Yellow Splash'", category: "colocasias", price: 40, oldPrice: 70, available: true, details: "Planta palustre" },
  { slug: "ludwigia-sedioides-mosaico", name: "Ludwigia sedioides (mosaico)", category: "flutuantes-fixas", price: 30, available: true, details: "Flutuante fixa; 1 roseta" },
  { slug: "nymphoides-cristata", name: "Nymphoides cristata", category: "flutuantes-fixas", price: 15, available: true, details: "Flutuante fixa" },
  { slug: "nymphoides-humboldtiana", name: "Nymphoides humboldtiana", category: "flutuantes-fixas", price: 15, available: true, details: "Flutuante fixa" },
  { slug: "hydrocleys-nymphoides", name: "Hydrocleys nymphoides", category: "flutuantes-fixas", price: 15, available: true, details: "Flutuante fixa/emergente" },
  { slug: "euryale-ferox", name: "Euryale ferox", category: "flutuantes-fixas", price: 500, available: true, details: "Flutuante fixa" },
  { slug: "nuphar-japonica", name: "Nuphar japonica", category: "flutuantes-fixas", price: 85, available: true, details: "Flutuante fixa" },
  { slug: "pistia-stratiotes-alface-d-agua", name: "Pistia stratiotes (alface-d'água)", category: "flutuantes-livres", price: 5, available: true, details: "Flutuante livre; unidade" },
  { slug: "pontederia-crassipes-aguape", name: "Pontederia crassipes (aguapé)", category: "flutuantes-livres", price: 5, available: true, details: "Flutuante livre; unidade" },
  { slug: "salvinia", name: "Salvinia", category: "flutuantes-livres", price: 5, available: true, details: "Flutuante livre; porção" },
  { slug: "spirodela-polyrhiza", name: "Spirodela polyrhiza", category: "flutuantes-livres", price: 7, available: true },
  { slug: "pontederia-cordata", name: "Pontederia cordata", category: "palustres", price: 25, available: true, details: "Emergente/palustre; unidade" },
  { slug: "pontederia-parviflora", name: "Pontederia parviflora", category: "palustres", price: 25, available: true, details: "Emergente/palustre; unidade" },
  { slug: "pontederia-subovata", name: "Pontederia subovata", category: "palustres", price: 40, available: true, details: "Palustre/emergente; unidade" },
  { slug: "nelumbo-pink-brocade", name: "Nelumbo 'Pink Brocade'", category: "palustres", price: 350, available: true, details: "Planta emergente (lótus)" },
  { slug: "nelumbo-juanita", name: "Nelumbo 'Juanita'", category: "palustres", price: 350, available: true, details: "Planta emergente (lótus)" },
  { slug: "nelumbo-anao-vermelho", name: "Nelumbo anão vermelho", category: "palustres", price: 350, available: true, details: "Planta emergente (lótus)" },
  { slug: "nelumbo-anao-branco", name: "Nelumbo anão branco", category: "palustres", price: 350, available: true, details: "Planta emergente (lótus)" },
  { slug: "thalia-multiflora", name: "Thalia multiflora", category: "palustres", price: 60, available: true, details: "Palustre/emergente; 1 haste" },
  { slug: "thalia-geniculata-haste-vermelha", name: "Thalia geniculata (haste vermelha)", category: "palustres", price: 40, available: true, details: "Planta emergente" },
  { slug: "myriophyllum-matogrossense", name: "Myriophyllum matogrossense", category: "palustres", price: 12.5, available: true, details: "Planta palustre; forração" },
  { slug: "myriophyllum-tuberculatum", name: "Myriophyllum tuberculatum", category: "palustres", price: 12.5, available: true, details: "Planta palustre; forração" },
  { slug: "lindernia-rotundifolia", name: "Lindernia rotundifolia", category: "palustres", price: 12.5, available: true, details: "Planta palustre; forração" },
  { slug: "eleocharis-parvula-nana", name: "Eleocharis parvula 'Nana'", category: "palustres", price: null, available: true, details: "Planta palustre; forração" },
  { slug: "rotala-sp", name: "Rotala sp.", category: "palustres", price: 8.5, available: true, details: "Planta palustre" },
  { slug: "oenanthe-japonica", name: "Oenanthe japonica", category: "palustres", price: 40, available: true, details: "Planta palustre" },
  { slug: "limnocharis-flava", name: "Limnocharis flava", category: "palustres", price: 25, available: true, details: "Planta emergente" },
  { slug: "typhonodorum-lindleyanum", name: "Typhonodorum lindleyanum", category: "palustres", price: 75, available: true, details: "Emergente; unidade" },
  { slug: "zantedeschia-aethiopica-copo-de-leite", name: "Zantedeschia aethiopica (copo-de-leite)", category: "palustres", price: 35, available: true, details: "Planta aquática palustre" },
  { slug: "juncus-effusus", name: "Juncus effusus", category: "palustres", price: 80, available: true, details: "Planta palustre" },
  { slug: "juncus-effusus-spiralis", name: "Juncus effusus 'Spiralis'", category: "palustres", price: 45, available: true, details: "Planta emergente/palustre" },
  { slug: "juncus-blue-dart-pote-3-l", name: "Juncus 'Blue Dart' – pote 3 L", category: "palustres", price: 60, available: true, details: "Planta palustre" },
  { slug: "cyperus-prolifer-papiro-anao", name: "Cyperus prolifer (papiro-anão)", category: "palustres", price: 25, available: true, details: "Planta palustre" },
  { slug: "cyperus-alternifolius-no-2", name: "Cyperus alternifolius nº 2", category: "palustres", price: 55, available: true, details: "Planta palustre" },
  { slug: "rhynchospora-colorata", name: "Rhynchospora colorata", category: "palustres", price: 40, available: true },
  { slug: "zephyranthes-candida", name: "Zephyranthes candida", category: "palustres", price: 12.5, available: true, details: "Planta palustre; mudas adultas" },
  { slug: "sarracenia-sp", name: "Sarracenia sp.", category: "palustres", price: 85, available: true, details: "Planta carnívora palustre" },
  { slug: "sarracenia-purpurea-red", name: "Sarracenia purpurea 'Red'", category: "palustres", price: 90, available: true, details: "Planta carnívora palustre" },
  { slug: "sarracenia-psittacina", name: "Sarracenia psittacina", category: "palustres", price: 90, available: true, details: "Planta carnívora palustre" },
  { slug: "sarracenia-stevensii", name: "Sarracenia 'Stevensii'", category: "palustres", price: 80, available: true, details: "Planta carnívora palustre" },
  { slug: "substrato-para-sarracenia", name: "Substrato para Sarracenia", category: "palustres", price: 12, available: true, details: "Volume suficiente para um vaso" },
  { slug: "kit-bacia-pequena-40-cm", name: "Kit Bacia Pequena – 40 cm", category: "kits", price: 170, available: true, details: "Kit de plantas para bacia de 40 cm" },
  { slug: "kit-bacia-media-60-cm", name: "Kit Bacia Média – 60 cm", category: "kits", price: 417, available: true, details: "Kit de plantas para bacia de 60 cm" },
  { slug: "kit-bacia-grande-80-cm", name: "Kit Bacia Grande – 80 cm", category: "kits", price: 535, available: true, details: "Kit de plantas para bacia de 80 cm" },
  { slug: "kit-ninfeias-especiais", name: "Kit Ninfeias Especiais", category: "kits", price: 530, available: true, details: "Kit com mudas jovens de ninfeias especiais" },
];

export function getProductBySlug(slug: string) {
  return PRODUCTS.find((p) => p.slug === slug);
}

export function getCategory(slug: CategorySlug) {
  return CATEGORIES.find((c) => c.slug === slug)!;
}

export function formatPrice(price: number | null) {
  if (price === null) return "Consulte o preço";
  return new Intl.NumberFormat("pt-BR", { style: "currency", currency: "BRL" }).format(price);
}

// Can this product go in the cart? It must be available and have a price.
export function canBuy(product: Product) {
  return product.available && product.price !== null;
}

// Numbered plants (like "nº 1") are unique specimens: only 1 per order.
export function maxQuantity(product: Product) {
  return product.name.includes("nº") ? 1 : 20;
}

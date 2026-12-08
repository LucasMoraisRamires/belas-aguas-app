export const WHATSAPP_NUMBER = "5519981706625"; // number from her Instagram bio – confirm with her

export function whatsappLink(message?: string) {
  const base = `https://wa.me/${WHATSAPP_NUMBER}`;
  return message ? `${base}?text=${encodeURIComponent(message)}` : base;
}

// Menu links, used by both the desktop menu and the phone menu
export const NAV_LINKS = [
  { href: "/#catalogo", label: "Catálogo" },
  { href: "/#paisagismo", label: "Paisagismo" },
  { href: "/#curso", label: "Curso de Ninfeias" },
];
export const WHATSAPP_NUMBER = "5519981706625"; // number from her Instagram bio – confirm with her

export function whatsappLink(message?: string) {
  const base = `https://wa.me/${WHATSAPP_NUMBER}`;
  return message ? `${base}?text=${encodeURIComponent(message)}` : base;
}
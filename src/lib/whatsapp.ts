export const WHATSAPP_NUMBER = "+923143004002";
export const WHATSAPP_NUMBER_DISPLAY = "+92 314 3004002";

function encode(text: string): string {
  return encodeURIComponent(text);
}

export function enquiryWhatsAppUrl(productName?: string): string {
  const message = productName
    ? `Assalam-o-Alaikum, I would like to enquire about ${productName} from RT Perfumes. Please share its price and availability.`
    : `Assalam-o-Alaikum, I would like to enquire about RT Perfumes. Please share the catalogue and prices.`;
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encode(message)}`;
}

export function orderWhatsAppUrl({
  productName,
  size,
  price,
}: {
  productName?: string;
  size?: string;
  price?: number;
}): string {
  const parts: string[] = [];
  parts.push("Assalam-o-Alaikum, I would like to place an order from RT Perfumes.");
  if (productName) parts.push(`Product: ${productName}`);
  if (size) parts.push(`Size: ${size}`);
  if (price) parts.push(`Price: PKR ${price}`);
  parts.push("Please confirm availability and how to proceed.");
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encode(parts.join(" "))}`;
}

export function storyWhatsAppUrl(): string {
  const message =
    "Assalam-o-Alaikum, I would like to learn more about RT Perfumes and your story. Could you share more about the brand?";
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encode(message)}`;
}

export function contactWhatsAppUrl(): string {
  const message =
    "Assalam-o-Alaikum, I would like to get in touch with RT Perfumes. Please assist me.";
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encode(message)}`;
}

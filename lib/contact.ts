export const WHATSAPP_NUMBER = "447753144044"
export const PHONE_DISPLAY = "+44 7753 144044"
export const PHONE_HREF = "tel:+447753144044"
export const CONTACT_EMAIL = "contato@choferemlondres.com"
export const TRIPADVISOR_REVIEWS_URL =
  "https://www.tripadvisor.com.br/Attraction_Review-g186338-d10820436-Reviews-Chofer_Em_Londres-London_England.html"

export function buildWhatsAppUrl(message: string, origin: string): string {
  const fullMessage = `${message.trim()}\n\n[Origem: ${origin}]`
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(fullMessage)}`
}

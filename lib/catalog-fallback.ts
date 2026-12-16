import catalog from "@/data/tours-catalog.json"
import type { TourRow } from "@/lib/db"
import { TRIPADVISOR_REVIEWS_URL } from "@/lib/contact"

const FEATURED_SLUGS = new Set([
  "city-tour-em-londres",
  "windsor-stonehenge-bath",
  "stonehenge-bath-cotswolds",
  "cotswolds-oxford",
  "downton-abbey",
  "londres-a-paris",
])

function toSlug(name: string): string {
  return name
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^\w\s-]/g, "")
    .replace(/\s+/g, "-")
    .replace(/--+/g, "-")
    .trim()
}

function parseDurationHours(duracao: string): number {
  if (!duracao) return 0
  const daysMatch = duracao.match(/(\d+)\s*dia/i)
  if (daysMatch) return parseInt(daysMatch[1], 10) * 24
  const hoursMatch = duracao.match(/(\d+)\s*h/i)
  if (hoursMatch) return parseInt(hoursMatch[1], 10)
  return 8
}

function inferCategory(title: string, duracao: string): string {
  const upper = title.toUpperCase()
  if (
    upper.includes("STADIUM") ||
    upper.includes("OLD TRAFFORD") ||
    upper.includes("STAMFORD BRIDGE") ||
    upper.includes("MANCHESTER") ||
    upper.includes("WEMBLEY") ||
    upper.includes("ARSENAL") ||
    upper.includes("CHELSEA")
  ) {
    return "Estádios"
  }
  if (upper.includes("LONDRES A PARIS")) return "Internacional"
  if (upper.includes("CITY TOUR")) return "Londres"
  if (duracao.toLowerCase().includes("dia")) return "Vários Dias"
  if (!duracao) return "Sob Consulta"
  return "Bate e Volta"
}

export function getFallbackActiveTours(): TourRow[] {
  return catalog.tours
    .filter((item) => item.status === "ativo" && item.publishStatus === "PUBLISHED")
    .map((item) => {
      const slug = toSlug(item.title)
      const description =
        ("descricao" in item && item.descricao) ||
        item.obs ||
        `Roteiro privativo em veículo executivo para até 8 passageiros: ${item.title}.`
      const shortDescription =
        ("descricaoCurta" in item && item.descricaoCurta) ||
        (item.duracao ? `${item.duracao} · ${item.valorDoPasseio}` : item.valorDoPasseio)

      return {
        id: item.id,
        name: item.title,
        description,
        short_description: shortDescription,
        price: Number(item.valor ?? 0),
        price_label: item.valorDoPasseio,
        duration: parseDurationHours(item.duracao),
        duration_label: item.duracao || null,
        category: inferCategory(item.title, item.duracao),
        image_url: item.imagemUrl || null,
        is_featured: FEATURED_SLUGS.has(slug),
        is_promotion: false,
        promotion_price: null,
        is_active: true,
        status: item.status,
        publish_status: item.publishStatus,
        publicar_em: item.publicarEm,
        google_rating: 5.0,
        google_reviews_count: null,
        google_reviews_url: TRIPADVISOR_REVIEWS_URL,
        slug,
        created_at: null,
        updated_at: null,
      }
    })
    .sort((a, b) => {
      if (a.is_featured !== b.is_featured) return a.is_featured ? -1 : 1
      return a.name.localeCompare(b.name)
    })
}

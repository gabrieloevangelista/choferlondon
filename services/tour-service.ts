import type { TouristAttraction } from "../types/tourist-attraction"
import type { TourRow } from "../lib/db"

function getApiBaseUrl(): string {
  if (typeof window !== "undefined") return ""
  if (process.env.NEXT_PUBLIC_SITE_URL) return process.env.NEXT_PUBLIC_SITE_URL
  if (process.env.VERCEL_URL) return `https://${process.env.VERCEL_URL}`
  return "http://localhost:3000"
}

function mapTourRow(tour: TourRow): TouristAttraction {
  return {
    id: tour.id,
    name: tour.name,
    image: tour.image_url || "",
    duration: tour.duration_label || `${tour.duration} horas`,
    price: Number(tour.price),
    category: tour.category as TouristAttraction["category"],
    isPromotional: Boolean(tour.is_promotion),
    isHighlighted: Boolean(tour.is_featured),
    description: tour.description,
    shortDescription: tour.short_description ?? undefined,
    slug: tour.slug || "",
    rating: tour.google_rating ?? 5.0,
    reviewCount: tour.google_reviews_count ?? undefined,
    googleReviewsUrl: tour.google_reviews_url ?? undefined,
  }
}

export async function getTours(): Promise<TouristAttraction[]> {
  const response = await fetch(`${getApiBaseUrl()}/api/tours`, {
    cache: "no-store",
  })

  if (!response.ok) {
    throw new Error("Erro ao carregar tours do servidor")
  }

  const data: TourRow[] = await response.json()
  return data.filter((tour) => tour.is_active !== false).map(mapTourRow)
}

export async function getTourBySlug(slug: string): Promise<TouristAttraction | null> {
  const response = await fetch(
    `${getApiBaseUrl()}/api/tours/${encodeURIComponent(slug)}`,
    { cache: "no-store" },
  )

  if (response.status === 404) {
    return null
  }

  if (!response.ok) {
    throw new Error("Erro ao carregar detalhes do tour")
  }

  const data: TourRow = await response.json()
  return mapTourRow(data)
}

export async function getTourById(id: string): Promise<TouristAttraction | null> {
  return getTourBySlug(id)
}

export async function createBooking(bookingData: {
  tour_id: string
  tour_name: string
  customer_name: string
  customer_email: string
  customer_phone: string
  tour_date: string
  passengers: number
  luggage?: number
  hotel: string
  flight_number?: string
  total_price: number
  status?: string
}) {
  const response = await fetch(`${getApiBaseUrl()}/api/bookings/create`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(bookingData),
  })

  if (!response.ok) {
    throw new Error("Erro ao criar reserva")
  }

  const data = await response.json()
  return data.booking
}

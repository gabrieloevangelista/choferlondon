import { HomeClient } from "@/components/home-client"
import { getDb, normalizeTourRow, type TourRow } from "@/lib/db"
import { getFallbackActiveTours } from "@/lib/catalog-fallback"
import type { TouristAttraction } from "@/types/tourist-attraction"

export const revalidate = 60

function mapToAttraction(tour: TourRow): TouristAttraction {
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

async function getInitialTours(): Promise<TouristAttraction[]> {
  try {
    if (!process.env.DATABASE_URL && !process.env.POSTGRES_URL) {
      return getFallbackActiveTours().map(mapToAttraction)
    }

    const sql = getDb()
    const rows = await sql`
      SELECT *
      FROM tours
      WHERE (
        is_active = true
        OR (status = 'programado' AND publicar_em IS NOT NULL AND publicar_em <= NOW())
      )
      ORDER BY is_featured DESC, name ASC
    `
    return rows.map((row) => mapToAttraction(normalizeTourRow(row)))
  } catch (error) {
    console.error("Erro ao carregar tours iniciais no servidor (usando fallback):", error)
    return getFallbackActiveTours().map(mapToAttraction)
  }
}

export default async function Home() {
  const initialTours = await getInitialTours()
  return <HomeClient initialTours={initialTours} />
}

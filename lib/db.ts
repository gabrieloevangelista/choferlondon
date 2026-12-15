import { neon } from "@neondatabase/serverless"

export interface TourRow {
  id: string
  name: string
  description: string
  short_description: string | null
  price: number
  price_label: string | null
  duration: number
  duration_label: string | null
  category: string
  image_url: string | null
  is_featured: boolean | null
  is_promotion: boolean | null
  promotion_price: number | null
  is_active: boolean | null
  status: string | null
  publish_status: string | null
  publicar_em: string | null
  google_rating: number | null
  google_reviews_count: number | null
  google_reviews_url: string | null
  slug: string | null
  created_at: string | null
  updated_at: string | null
}

function getConnectionString(): string {
  const url = process.env.DATABASE_URL || process.env.POSTGRES_URL
  if (!url) {
    throw new Error(
      "Missing DATABASE_URL (or POSTGRES_URL) environment variable for Neon Postgres.",
    )
  }
  return url
}

export function getDb() {
  return neon(getConnectionString())
}

export function normalizeTourRow(row: Record<string, unknown>): TourRow {
  return {
    id: String(row.id),
    name: String(row.name ?? ""),
    description: String(row.description ?? ""),
    short_description:
      row.short_description != null ? String(row.short_description) : null,
    price: Number(row.price ?? 0),
    price_label: row.price_label != null ? String(row.price_label) : null,
    duration: Number(row.duration ?? 0),
    duration_label: row.duration_label != null ? String(row.duration_label) : null,
    category: String(row.category ?? "Tour"),
    image_url: row.image_url != null ? String(row.image_url) : null,
    is_featured: Boolean(row.is_featured),
    is_promotion: Boolean(row.is_promotion),
    promotion_price:
      row.promotion_price != null ? Number(row.promotion_price) : null,
    is_active: row.is_active === null ? true : Boolean(row.is_active),
    status: row.status != null ? String(row.status) : null,
    publish_status: row.publish_status != null ? String(row.publish_status) : null,
    publicar_em: row.publicar_em != null ? String(row.publicar_em) : null,
    google_rating: row.google_rating != null ? Number(row.google_rating) : null,
    google_reviews_count:
      row.google_reviews_count != null ? Number(row.google_reviews_count) : null,
    google_reviews_url:
      row.google_reviews_url != null ? String(row.google_reviews_url) : null,
    slug: row.slug != null ? String(row.slug) : null,
    created_at: row.created_at != null ? String(row.created_at) : null,
    updated_at: row.updated_at != null ? String(row.updated_at) : null,
  }
}

import { neon } from "@neondatabase/serverless"

export interface TourRow {
  id: string
  name: string
  description: string
  short_description: string | null
  price: number
  duration: number
  category: string
  image_url: string | null
  is_featured: boolean | null
  is_promotion: boolean | null
  promotion_price: number | null
  is_active: boolean | null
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
    duration: Number(row.duration ?? 0),
    category: String(row.category ?? "Tour"),
    image_url: row.image_url != null ? String(row.image_url) : null,
    is_featured: Boolean(row.is_featured),
    is_promotion: Boolean(row.is_promotion),
    promotion_price:
      row.promotion_price != null ? Number(row.promotion_price) : null,
    is_active: row.is_active === null ? true : Boolean(row.is_active),
    slug: row.slug != null ? String(row.slug) : null,
    created_at: row.created_at != null ? String(row.created_at) : null,
    updated_at: row.updated_at != null ? String(row.updated_at) : null,
  }
}

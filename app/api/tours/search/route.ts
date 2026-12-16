import { NextRequest, NextResponse } from "next/server"
import { getDb, normalizeTourRow } from "@/lib/db"
import { getFallbackActiveTours } from "@/lib/catalog-fallback"

export const dynamic = "force-dynamic"

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const query = searchParams.get("q")
    const limit = Math.min(Math.max(parseInt(searchParams.get("limit") || "8", 10) || 8, 1), 50)

    if (!query || query.trim().length < 2) {
      return NextResponse.json([])
    }

    const searchTerm = query.trim().toLowerCase()
    const pattern = `%${searchTerm}%`
    const sql = getDb()

    const rows = await sql`
      SELECT
        id, name, description, short_description, price, duration,
        category, image_url, is_featured, is_promotion, promotion_price,
        is_active, slug, created_at
      FROM tours
      WHERE is_active IS NOT FALSE
        AND (
          name ILIKE ${pattern}
          OR category ILIKE ${pattern}
          OR description ILIKE ${pattern}
          OR COALESCE(short_description, '') ILIKE ${pattern}
        )
      ORDER BY is_featured DESC, name ASC
      LIMIT ${limit}
    `

    const tours = rows.map((row) => normalizeTourRow(row))

    const sortedTours = tours.sort((a, b) => {
      const aNameMatch = a.name.toLowerCase().includes(searchTerm)
      const bNameMatch = b.name.toLowerCase().includes(searchTerm)

      if (aNameMatch && !bNameMatch) return -1
      if (!aNameMatch && bNameMatch) return 1

      if (a.is_featured && !b.is_featured) return -1
      if (!a.is_featured && b.is_featured) return 1

      if (a.is_promotion && !b.is_promotion) return -1
      if (!a.is_promotion && b.is_promotion) return 1

      return a.name.localeCompare(b.name)
    })

    return NextResponse.json(sortedTours)
  } catch (error) {
    console.error("Erro na API de busca (Neon, usando fallback):", error)
    const { searchParams } = new URL(request.url)
    const query = (searchParams.get("q") || "").trim().toLowerCase()
    const limit = Math.min(Math.max(parseInt(searchParams.get("limit") || "8", 10) || 8, 1), 50)
    const filtered = getFallbackActiveTours()
      .filter(
        (tour) =>
          tour.name.toLowerCase().includes(query) ||
          tour.category.toLowerCase().includes(query) ||
          tour.description.toLowerCase().includes(query),
      )
      .slice(0, limit)
    return NextResponse.json(filtered)
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json().catch(() => ({}))
    const limit = Math.min(Math.max(Number(body.limit) || 6, 1), 24)
    const sql = getDb()

    const rows = await sql`
      SELECT
        id, name, description, short_description, price, duration,
        category, image_url, is_featured, is_promotion, promotion_price,
        is_active, slug, created_at
      FROM tours
      WHERE is_active IS NOT FALSE
      ORDER BY is_featured DESC, is_promotion DESC, name ASC
      LIMIT ${limit}
    `

    return NextResponse.json(rows.map((row) => normalizeTourRow(row)))
  } catch (error) {
    console.error("Erro na API de sugestões (Neon, usando fallback):", error)
    return NextResponse.json(getFallbackActiveTours().slice(0, 6))
  }
}

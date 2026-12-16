import { NextResponse } from "next/server"
import { getDb, normalizeTourRow } from "@/lib/db"
import { getFallbackActiveTours } from "@/lib/catalog-fallback"

export const dynamic = "force-dynamic"

export async function GET() {
  try {
    if (!process.env.DATABASE_URL && !process.env.POSTGRES_URL) {
      console.warn("DATABASE_URL não configurada; retornando catálogo local de fallback.")
      return NextResponse.json(getFallbackActiveTours())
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

    const tours = rows.map((row) => normalizeTourRow(row))
    return NextResponse.json(tours)
  } catch (error) {
    console.error("Erro ao buscar tours no Neon (usando fallback local):", error)
    return NextResponse.json(getFallbackActiveTours())
  }
}

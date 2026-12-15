import { NextResponse } from "next/server"
import { getDb, normalizeTourRow } from "@/lib/db"

export async function GET() {
  try {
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
    console.error("Erro ao buscar tours no Neon:", error)
    return NextResponse.json(
      { error: "Erro ao buscar tours" },
      { status: 500 },
    )
  }
}

import { NextResponse } from "next/server"
import { getDb, normalizeTourRow } from "@/lib/db"

export async function GET() {
  try {
    const sql = getDb()
    const rows = await sql`
      SELECT *
      FROM tours
      WHERE is_active IS NOT FALSE
      ORDER BY name ASC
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

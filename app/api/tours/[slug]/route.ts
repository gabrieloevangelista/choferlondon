import { NextRequest, NextResponse } from "next/server"
import { getDb, normalizeTourRow } from "@/lib/db"

interface RouteParams {
  params: Promise<{ slug: string }>
}

const UUID_REGEX =
  /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i

export async function GET(_request: NextRequest, { params }: RouteParams) {
  try {
    const { slug } = await params
    const sql = getDb()

    let rows = await sql`
      SELECT *
      FROM tours
      WHERE slug = ${slug}
      LIMIT 1
    `

    if (rows.length === 0 && UUID_REGEX.test(slug)) {
      rows = await sql`
        SELECT *
        FROM tours
        WHERE id = ${slug}::uuid
        LIMIT 1
      `
    }

    if (rows.length === 0) {
      return NextResponse.json({ error: "Tour não encontrado" }, { status: 404 })
    }

    const tour = normalizeTourRow(rows[0])
    if (tour.is_active === false) {
      return NextResponse.json({ error: "Tour inativo" }, { status: 404 })
    }

    return NextResponse.json(tour)
  } catch (error) {
    console.error("Erro ao buscar tour por slug no Neon:", error)
    return NextResponse.json(
      { error: "Erro interno do servidor" },
      { status: 500 },
    )
  }
}

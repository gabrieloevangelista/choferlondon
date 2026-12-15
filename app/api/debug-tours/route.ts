import { NextResponse } from "next/server"
import { getDb } from "@/lib/db"

export async function GET() {
  try {
    const sql = getDb()
    const tours = await sql`
      SELECT id, name, slug, is_active
      FROM tours
      WHERE is_active IS NOT FALSE
      ORDER BY created_at DESC
    `

    const toursWithSlugs = tours.filter(
      (tour) => typeof tour.slug === "string" && tour.slug.trim() !== "",
    )
    const toursWithoutSlugs = tours.filter(
      (tour) => typeof tour.slug !== "string" || tour.slug.trim() === "",
    )

    return NextResponse.json({
      total: tours.length,
      withSlugs: toursWithSlugs.length,
      withoutSlugs: toursWithoutSlugs.length,
      tours,
      toursWithoutSlugs,
    })
  } catch (error) {
    console.error("Erro interno (Neon debug-tours):", error)
    return NextResponse.json(
      { error: "Erro interno do servidor" },
      { status: 500 },
    )
  }
}

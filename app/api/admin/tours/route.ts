import { NextRequest, NextResponse } from "next/server"
import { getAuthenticatedUser } from "@/lib/admin-auth"
import { getDb, normalizeTourRow } from "@/lib/db"

export async function GET() {
  try {
    const user = await getAuthenticatedUser()
    if (!user) {
      return NextResponse.json({ error: "Não autorizado" }, { status: 401 })
    }

    const sql = getDb()
    const rows = await sql`
      SELECT *
      FROM tours
      ORDER BY created_at DESC
    `

    return NextResponse.json({ tours: rows.map((row) => normalizeTourRow(row)) })
  } catch (error) {
    console.error("Erro ao buscar tours (admin Neon):", error)
    return NextResponse.json({ error: "Erro interno do servidor" }, { status: 500 })
  }
}

export async function POST(request: NextRequest) {
  try {
    const user = await getAuthenticatedUser()
    if (!user) {
      return NextResponse.json({ error: "Não autorizado" }, { status: 401 })
    }

    const body = await request.json()
    const {
      name,
      description,
      price,
      duration,
      category,
      image_url,
      short_description,
    } = body

    if (!name || !description || !price || !duration) {
      return NextResponse.json(
        { error: "Campos obrigatórios: name, description, price, duration" },
        { status: 400 },
      )
    }

    const slug = String(name)
      .toLowerCase()
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .replace(/[^\w\s-]/g, "")
      .replace(/\s+/g, "-")
      .replace(/--+/g, "-")
      .trim()

    const sql = getDb()

    const existing = await sql`
      SELECT id FROM tours WHERE slug = ${slug} LIMIT 1
    `
    if (existing.length > 0) {
      return NextResponse.json(
        { error: "Já existe um tour com este nome" },
        { status: 400 },
      )
    }

    const shortDesc = short_description || String(description).substring(0, 150)

    const inserted = await sql`
      INSERT INTO tours (
        name,
        description,
        short_description,
        price,
        duration,
        category,
        image_url,
        slug,
        is_featured,
        is_promotion,
        promotion_price,
        is_active
      )
      VALUES (
        ${String(name)},
        ${String(description)},
        ${String(shortDesc)},
        ${parseFloat(String(price))},
        ${parseInt(String(duration), 10)},
        ${String(category || "Tour")},
        ${image_url || null},
        ${slug},
        false,
        false,
        null,
        true
      )
      RETURNING *
    `

    return NextResponse.json(
      { tour: normalizeTourRow(inserted[0]) },
      { status: 201 },
    )
  } catch (error) {
    console.error("Erro ao criar tour (admin Neon):", error)
    return NextResponse.json({ error: "Erro interno do servidor" }, { status: 500 })
  }
}

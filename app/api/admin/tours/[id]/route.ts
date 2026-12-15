import { NextRequest, NextResponse } from "next/server"
import { getAuthenticatedUser } from "@/lib/admin-auth"
import { getDb, normalizeTourRow } from "@/lib/db"

interface RouteParams {
  params: Promise<{ id: string }>
}

export async function GET(_request: NextRequest, { params }: RouteParams) {
  try {
    const user = await getAuthenticatedUser()
    if (!user) {
      return NextResponse.json({ error: "Não autorizado" }, { status: 401 })
    }

    const { id } = await params
    const sql = getDb()

    const rows = await sql`
      SELECT * FROM tours WHERE id = ${id}::uuid LIMIT 1
    `

    if (rows.length === 0) {
      return NextResponse.json({ error: "Tour não encontrado" }, { status: 404 })
    }

    return NextResponse.json({ tour: normalizeTourRow(rows[0]) })
  } catch (error) {
    console.error("Erro ao buscar tour (admin Neon):", error)
    return NextResponse.json({ error: "Erro interno do servidor" }, { status: 500 })
  }
}

export async function PUT(request: NextRequest, { params }: RouteParams) {
  try {
    const user = await getAuthenticatedUser()
    if (!user) {
      return NextResponse.json({ error: "Não autorizado" }, { status: 401 })
    }

    const { id } = await params
    const body = await request.json()
    const sql = getDb()

    const existingRows = await sql`
      SELECT * FROM tours WHERE id = ${id}::uuid LIMIT 1
    `

    if (existingRows.length === 0) {
      return NextResponse.json({ error: "Tour não encontrado" }, { status: 404 })
    }

    const existingTour = normalizeTourRow(existingRows[0])

    // Atualização rápida de um único toggle
    if (Object.keys(body).length === 1) {
      let updatedRows: Record<string, unknown>[] = []

      if (body.is_active !== undefined) {
        updatedRows = await sql`
          UPDATE tours
          SET is_active = ${Boolean(body.is_active)}, updated_at = NOW()
          WHERE id = ${id}::uuid
          RETURNING *
        `
      } else if (body.is_featured !== undefined) {
        updatedRows = await sql`
          UPDATE tours
          SET is_featured = ${Boolean(body.is_featured)}, updated_at = NOW()
          WHERE id = ${id}::uuid
          RETURNING *
        `
      } else if (body.is_promotion !== undefined) {
        const promo = Boolean(body.is_promotion)
        updatedRows = promo
          ? await sql`
              UPDATE tours
              SET is_promotion = true, updated_at = NOW()
              WHERE id = ${id}::uuid
              RETURNING *
            `
          : await sql`
              UPDATE tours
              SET is_promotion = false, promotion_price = NULL, updated_at = NOW()
              WHERE id = ${id}::uuid
              RETURNING *
            `
      }

      if (updatedRows.length > 0) {
        return NextResponse.json({
          message: "Tour atualizado com sucesso",
          tour: normalizeTourRow(updatedRows[0]),
        })
      }
    }

    const {
      name,
      description,
      price,
      duration,
      category,
      image_url,
      short_description,
      is_featured,
      is_promotion,
      promotion_price,
    } = body

    if (!name || !description || !price || !duration) {
      return NextResponse.json(
        { error: "Campos obrigatórios: name, description, price, duration" },
        { status: 400 },
      )
    }

    let slug = existingTour.slug || ""
    if (name !== existingTour.name) {
      slug = String(name)
        .toLowerCase()
        .normalize("NFD")
        .replace(/[\u0300-\u036f]/g, "")
        .replace(/[^\w\s-]/g, "")
        .replace(/\s+/g, "-")
        .replace(/--+/g, "-")
        .trim()

      const slugExists = await sql`
        SELECT id FROM tours WHERE slug = ${slug} AND id <> ${id}::uuid LIMIT 1
      `
      if (slugExists.length > 0) {
        slug = `${slug}-${Date.now()}`
      }
    }

    const shortDesc = short_description || String(description).substring(0, 150)
    const promoFlag = Boolean(is_promotion)
    const promoVal =
      promoFlag && promotion_price ? parseFloat(String(promotion_price)) : null
    const activeFlag =
      body.is_active !== undefined ? Boolean(body.is_active) : true

    const updated = await sql`
      UPDATE tours
      SET
        name = ${String(name)},
        description = ${String(description)},
        short_description = ${String(shortDesc)},
        price = ${parseFloat(String(price))},
        duration = ${parseInt(String(duration), 10)},
        category = ${String(category || "Tour")},
        image_url = ${image_url || null},
        slug = ${slug},
        is_featured = ${Boolean(is_featured)},
        is_promotion = ${promoFlag},
        promotion_price = ${promoVal},
        is_active = ${activeFlag},
        updated_at = NOW()
      WHERE id = ${id}::uuid
      RETURNING *
    `

    return NextResponse.json({ tour: normalizeTourRow(updated[0]) })
  } catch (error) {
    console.error("Erro ao atualizar tour (admin Neon):", error)
    return NextResponse.json({ error: "Erro interno do servidor" }, { status: 500 })
  }
}

export async function DELETE(_request: NextRequest, { params }: RouteParams) {
  try {
    const user = await getAuthenticatedUser()
    if (!user) {
      return NextResponse.json({ error: "Não autorizado" }, { status: 401 })
    }

    const { id } = await params
    const sql = getDb()

    const existing = await sql`
      SELECT id, name FROM tours WHERE id = ${id}::uuid LIMIT 1
    `
    if (existing.length === 0) {
      return NextResponse.json({ error: "Tour não encontrado" }, { status: 404 })
    }

    const appointments = await sql`
      SELECT id FROM appointments WHERE tour_id = ${id}::uuid LIMIT 1
    `
    if (appointments.length > 0) {
      return NextResponse.json(
        { error: "Não é possível excluir um tour que possui reservas" },
        { status: 400 },
      )
    }

    await sql`DELETE FROM tours WHERE id = ${id}::uuid`

    return NextResponse.json({
      success: true,
      message: `Tour "${existing[0].name}" excluído com sucesso`,
    })
  } catch (error) {
    console.error("Erro ao excluir tour (admin Neon):", error)
    return NextResponse.json({ error: "Erro interno do servidor" }, { status: 500 })
  }
}

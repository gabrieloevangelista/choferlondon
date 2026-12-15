import { NextRequest, NextResponse } from "next/server"
import { getAuthenticatedUser } from "@/lib/admin-auth"
import { getDb } from "@/lib/db"

type BulkAction =
  | "activate"
  | "deactivate"
  | "feature"
  | "unfeature"
  | "promote"
  | "unpromote"
  | "delete"

export async function POST(request: NextRequest) {
  try {
    const user = await getAuthenticatedUser()
    if (!user) {
      return NextResponse.json({ error: "Não autorizado" }, { status: 401 })
    }

    const { action, tourIds }: { action: BulkAction; tourIds: string[] } =
      await request.json()

    if (!action || !tourIds || !Array.isArray(tourIds) || tourIds.length === 0) {
      return NextResponse.json(
        { error: "Ação e IDs dos tours são obrigatórios" },
        { status: 400 },
      )
    }

    const validActions: BulkAction[] = [
      "activate",
      "deactivate",
      "feature",
      "unfeature",
      "promote",
      "unpromote",
      "delete",
    ]
    if (!validActions.includes(action)) {
      return NextResponse.json({ error: "Ação inválida" }, { status: 400 })
    }

    const sql = getDb()

    if (action === "delete") {
      const bookings = await sql`
        SELECT id FROM appointments WHERE tour_id = ANY(${tourIds}::uuid[]) LIMIT 1
      `
      if (bookings.length > 0) {
        return NextResponse.json(
          { error: "Não é possível excluir tours que possuem reservas" },
          { status: 400 },
        )
      }

      await sql`
        DELETE FROM tours WHERE id = ANY(${tourIds}::uuid[])
      `

      return NextResponse.json({
        message: `${tourIds.length} tour(s) excluído(s) com sucesso`,
        affected: tourIds.length,
      })
    }

    let updated: Record<string, unknown>[] = []
    switch (action) {
      case "activate":
        updated = await sql`
          UPDATE tours SET is_active = true, updated_at = NOW()
          WHERE id = ANY(${tourIds}::uuid[]) RETURNING id
        `
        break
      case "deactivate":
        updated = await sql`
          UPDATE tours SET is_active = false, updated_at = NOW()
          WHERE id = ANY(${tourIds}::uuid[]) RETURNING id
        `
        break
      case "feature":
        updated = await sql`
          UPDATE tours SET is_featured = true, updated_at = NOW()
          WHERE id = ANY(${tourIds}::uuid[]) RETURNING id
        `
        break
      case "unfeature":
        updated = await sql`
          UPDATE tours SET is_featured = false, updated_at = NOW()
          WHERE id = ANY(${tourIds}::uuid[]) RETURNING id
        `
        break
      case "promote":
        updated = await sql`
          UPDATE tours SET is_promotion = true, updated_at = NOW()
          WHERE id = ANY(${tourIds}::uuid[]) RETURNING id
        `
        break
      case "unpromote":
        updated = await sql`
          UPDATE tours SET is_promotion = false, promotion_price = NULL, updated_at = NOW()
          WHERE id = ANY(${tourIds}::uuid[]) RETURNING id
        `
        break
    }

    const actionMessages: Record<Exclude<BulkAction, "delete">, string> = {
      activate: "ativado(s)",
      deactivate: "desativado(s)",
      feature: "destacado(s)",
      unfeature: "removido(s) dos destaques",
      promote: "promovido(s)",
      unpromote: "removido(s) das promoções",
    }

    return NextResponse.json({
      message: `${updated.length} tour(s) ${actionMessages[action]} com sucesso`,
      affected: updated.length,
    })
  } catch (error) {
    console.error("Erro na ação em massa (admin Neon):", error)
    return NextResponse.json(
      { error: "Erro interno do servidor" },
      { status: 500 },
    )
  }
}

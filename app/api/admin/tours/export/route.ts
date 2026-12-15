import { NextRequest, NextResponse } from "next/server"
import { getAuthenticatedUser } from "@/lib/admin-auth"
import { getDb, normalizeTourRow } from "@/lib/db"
import * as XLSX from "xlsx"

export async function GET(request: NextRequest) {
  try {
    const user = await getAuthenticatedUser()
    if (!user) {
      return NextResponse.json({ error: "Não autorizado" }, { status: 401 })
    }

    const { searchParams } = new URL(request.url)
    const format = searchParams.get("format") || "csv"

    const sql = getDb()
    const rows = await sql`
      SELECT * FROM tours ORDER BY created_at DESC
    `
    const tours = rows.map((row) => normalizeTourRow(row))

    const exportData = tours.map((tour) => ({
      Nome: tour.name || "",
      Descrição: tour.description || "",
      "Descrição Curta": tour.short_description || "",
      "Preço (£)": tour.price || 0,
      "Duração (horas)": tour.duration || 0,
      Categoria: tour.category || "",
      "URL da Imagem": tour.image_url || "",
      "Em Destaque": tour.is_featured ? "Sim" : "Não",
      "Em Promoção": tour.is_promotion ? "Sim" : "Não",
      "Preço Promocional (£)": tour.promotion_price || "",
      Ativo: tour.is_active !== false ? "Sim" : "Não",
      Slug: tour.slug || "",
      "Data de Criação": tour.created_at
        ? new Date(tour.created_at).toLocaleDateString("pt-BR")
        : "",
    }))

    if (format === "xlsx") {
      const worksheet = XLSX.utils.json_to_sheet(exportData)
      const workbook = XLSX.utils.book_new()
      XLSX.utils.book_append_sheet(workbook, worksheet, "Tours")

      worksheet["!cols"] = [
        { wch: 30 },
        { wch: 50 },
        { wch: 30 },
        { wch: 12 },
        { wch: 15 },
        { wch: 15 },
        { wch: 40 },
        { wch: 12 },
        { wch: 12 },
        { wch: 18 },
        { wch: 8 },
        { wch: 25 },
        { wch: 15 },
      ]

      const buffer = XLSX.write(workbook, { type: "buffer", bookType: "xlsx" })

      return new NextResponse(buffer, {
        headers: {
          "Content-Type":
            "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
          "Content-Disposition": `attachment; filename="tours_${new Date().toISOString().split("T")[0]}.xlsx"`,
        },
      })
    }

    const headers = Object.keys(exportData[0] || {})
    const csvContent = [
      headers.join(","),
      ...exportData.map((row) =>
        headers
          .map((header) => {
            const value = row[header as keyof typeof row]
            const escapedValue = String(value).replace(/"/g, '""')
            return `"${escapedValue}"`
          })
          .join(","),
      ),
    ].join("\n")

    return new NextResponse(csvContent, {
      headers: {
        "Content-Type": "text/csv; charset=utf-8",
        "Content-Disposition": `attachment; filename="tours_${new Date().toISOString().split("T")[0]}.csv"`,
      },
    })
  } catch (error) {
    console.error("Erro na exportação (admin Neon):", error)
    return NextResponse.json(
      { error: "Erro interno do servidor" },
      { status: 500 },
    )
  }
}

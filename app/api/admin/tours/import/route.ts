import { NextRequest, NextResponse } from "next/server"
import { getAuthenticatedUser } from "@/lib/admin-auth"
import { getDb } from "@/lib/db"
import * as XLSX from "xlsx"
import Papa from "papaparse"

interface ImportRow {
  Nome: string
  Descrição: string
  "Descrição Curta"?: string
  "Preço (£)": string | number
  "Duração (horas)": string | number
  Categoria?: string
  "URL da Imagem"?: string
  "Em Destaque"?: string
  "Em Promoção"?: string
  "Preço Promocional (£)"?: string | number
  Ativo?: string
}

interface ValidationError {
  row: number
  field: string
  message: string
  value: unknown
}

function validateRow(row: ImportRow, index: number): ValidationError[] {
  const errors: ValidationError[] = []
  const rowNumber = index + 2

  if (!row["Nome"] || String(row["Nome"]).trim() === "") {
    errors.push({
      row: rowNumber,
      field: "Nome",
      message: "Nome é obrigatório",
      value: row["Nome"],
    })
  }

  if (!row["Descrição"] || String(row["Descrição"]).trim() === "") {
    errors.push({
      row: rowNumber,
      field: "Descrição",
      message: "Descrição é obrigatória",
      value: row["Descrição"],
    })
  }

  const price = Number(row["Preço (£)"])
  if (isNaN(price) || price <= 0) {
    errors.push({
      row: rowNumber,
      field: "Preço (£)",
      message: "Preço deve ser um número maior que zero",
      value: row["Preço (£)"],
    })
  }

  const duration = Number(row["Duração (horas)"])
  if (isNaN(duration) || duration <= 0) {
    errors.push({
      row: rowNumber,
      field: "Duração (horas)",
      message: "Duração deve ser um número maior que zero",
      value: row["Duração (horas)"],
    })
  }

  if (
    row["Preço Promocional (£)"] &&
    String(row["Preço Promocional (£)"]).trim() !== ""
  ) {
    const promoPrice = Number(row["Preço Promocional (£)"])
    if (isNaN(promoPrice) || promoPrice <= 0) {
      errors.push({
        row: rowNumber,
        field: "Preço Promocional (£)",
        message: "Preço promocional deve ser um número maior que zero",
        value: row["Preço Promocional (£)"],
      })
    } else if (promoPrice >= price) {
      errors.push({
        row: rowNumber,
        field: "Preço Promocional (£)",
        message: "Preço promocional deve ser menor que o preço normal",
        value: row["Preço Promocional (£)"],
      })
    }
  }

  return errors
}

function generateSlug(name: string): string {
  return name
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^\w\s-]/g, "")
    .replace(/\s+/g, "-")
    .replace(/--+/g, "-")
    .trim()
}

export async function POST(request: NextRequest) {
  try {
    const user = await getAuthenticatedUser()
    if (!user) {
      return NextResponse.json({ error: "Não autorizado" }, { status: 401 })
    }

    const formData = await request.formData()
    const file = formData.get("file") as File

    if (!file) {
      return NextResponse.json(
        { error: "Nenhum arquivo foi enviado" },
        { status: 400 },
      )
    }

    const allowedTypes = [
      "text/csv",
      "application/vnd.ms-excel",
      "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
    ]

    if (
      !allowedTypes.includes(file.type) &&
      !file.name.match(/\.(csv|xlsx|xls)$/i)
    ) {
      return NextResponse.json(
        {
          error:
            "Tipo de arquivo não suportado. Use CSV ou Excel (.xlsx, .xls)",
        },
        { status: 400 },
      )
    }

    const buffer = await file.arrayBuffer()
    let data: ImportRow[] = []

    try {
      if (file.name.endsWith(".csv") || file.type === "text/csv") {
        const text = new TextDecoder("utf-8").decode(buffer)
        const result = Papa.parse(text, {
          header: true,
          skipEmptyLines: true,
          transformHeader: (header) => header.trim(),
        })
        data = result.data as ImportRow[]
      } else {
        const workbook = XLSX.read(buffer, { type: "buffer" })
        const sheetName = workbook.SheetNames[0]
        const worksheet = workbook.Sheets[sheetName]
        const rawRows = XLSX.utils.sheet_to_json(worksheet, {
          header: 1,
        }) as unknown[][]

        if (rawRows.length > 0) {
          const headers = rawRows[0].map((h) => String(h ?? "").trim())
          data = rawRows.slice(1).map((row) => {
            const obj: Record<string, unknown> = {}
            headers.forEach((header, idx) => {
              obj[header] = row[idx] ?? ""
            })
            return obj as unknown as ImportRow
          })
        }
      }
    } catch (parseError) {
      console.error("Erro ao processar arquivo:", parseError)
      return NextResponse.json(
        {
          error:
            "Erro ao processar arquivo. Verifique o formato e tente novamente.",
        },
        { status: 400 },
      )
    }

    if (data.length === 0) {
      return NextResponse.json(
        { error: "Arquivo vazio ou sem dados válidos" },
        { status: 400 },
      )
    }

    const allErrors: ValidationError[] = []
    data.forEach((row, index) => {
      allErrors.push(...validateRow(row, index))
    })

    if (allErrors.length > 0) {
      return NextResponse.json(
        {
          error: "Erros de validação encontrados",
          errors: allErrors,
          totalRows: data.length,
        },
        { status: 400 },
      )
    }

    const sql = getDb()
    const results = {
      success: 0,
      errors: 0,
      details: [] as Array<Record<string, unknown>>,
    }

    for (let i = 0; i < data.length; i++) {
      const row = data[i]
      const rowNumber = i + 2

      try {
        const slug = generateSlug(row["Nome"])
        const name = String(row["Nome"]).trim()
        const description = String(row["Descrição"]).trim()
        const shortDesc = row["Descrição Curta"]
          ? String(row["Descrição Curta"]).trim()
          : description.substring(0, 150)
        const price = Number(row["Preço (£)"])
        const duration = Number(row["Duração (horas)"])
        const category = row["Categoria"]
          ? String(row["Categoria"]).trim()
          : "Tour"
        const imageUrl = row["URL da Imagem"]
          ? String(row["URL da Imagem"]).trim()
          : null
        const isFeatured = row["Em Destaque"]
          ? String(row["Em Destaque"]).toLowerCase() === "sim"
          : false
        const isPromotion = row["Em Promoção"]
          ? String(row["Em Promoção"]).toLowerCase() === "sim"
          : false
        const promotionPrice =
          row["Preço Promocional (£)"] &&
          String(row["Preço Promocional (£)"]).trim() !== ""
            ? Number(row["Preço Promocional (£)"])
            : null
        const isActive = row["Ativo"]
          ? String(row["Ativo"]).toLowerCase() !== "não"
          : true

        const existing = await sql`
          SELECT id FROM tours WHERE slug = ${slug} LIMIT 1
        `

        if (existing.length > 0) {
          await sql`
            UPDATE tours
            SET
              name = ${name},
              description = ${description},
              short_description = ${shortDesc},
              price = ${price},
              duration = ${duration},
              category = ${category},
              image_url = ${imageUrl},
              is_featured = ${isFeatured},
              is_promotion = ${isPromotion},
              promotion_price = ${promotionPrice},
              is_active = ${isActive},
              updated_at = NOW()
            WHERE id = ${existing[0].id}::uuid
          `
          results.details.push({ row: rowNumber, action: "updated", name })
        } else {
          await sql`
            INSERT INTO tours (
              name, description, short_description, price, duration, category,
              image_url, is_featured, is_promotion, promotion_price, is_active, slug
            )
            VALUES (
              ${name}, ${description}, ${shortDesc}, ${price}, ${duration}, ${category},
              ${imageUrl}, ${isFeatured}, ${isPromotion}, ${promotionPrice}, ${isActive}, ${slug}
            )
          `
          results.details.push({ row: rowNumber, action: "created", name })
        }

        results.success++
      } catch (error) {
        console.error(`Erro na linha ${rowNumber}:`, error)
        results.errors++
        results.details.push({
          row: rowNumber,
          action: "error",
          name: row["Nome"],
          error: error instanceof Error ? error.message : "Erro desconhecido",
        })
      }
    }

    return NextResponse.json({
      message: "Importação concluída",
      results,
    })
  } catch (error) {
    console.error("Erro na importação (admin Neon):", error)
    return NextResponse.json(
      { error: "Erro interno do servidor" },
      { status: 500 },
    )
  }
}

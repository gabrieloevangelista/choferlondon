import { NextResponse } from "next/server"
import { getDb } from "@/lib/db"

const UUID_REGEX =
  /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i

export async function POST(request: Request) {
  try {
    const bookingData = await request.json()
    const sql = getDb()

    const tourId =
      typeof bookingData.tour_id === "string" && UUID_REGEX.test(bookingData.tour_id)
        ? bookingData.tour_id
        : null

    const specialRequests = `Hotel: ${bookingData.hotel || "N/A"}${
      bookingData.flight_number ? `, Voo: ${bookingData.flight_number}` : ""
    }`

    const rows = await sql`
      INSERT INTO appointments (
        tour_id,
        customer_name,
        customer_email,
        customer_phone,
        appointment_date,
        appointment_time,
        passengers,
        special_requests,
        status
      )
      VALUES (
        ${tourId},
        ${String(bookingData.customer_name || "")},
        ${String(bookingData.customer_email || "")},
        ${String(bookingData.customer_phone || "")},
        ${String(bookingData.tour_date || new Date().toISOString().split("T")[0])},
        '10:00:00',
        ${Number(bookingData.passengers) || 1},
        ${specialRequests},
        ${String(bookingData.status || "pending")}
      )
      RETURNING *
    `

    return NextResponse.json({
      success: true,
      booking: rows[0],
    })
  } catch (error) {
    console.error("Erro na API de reservas (Neon):", error)
    return NextResponse.json(
      { error: "Erro ao salvar reserva" },
      { status: 500 },
    )
  }
}

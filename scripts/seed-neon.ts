import "dotenv/config"
import { neon } from "@neondatabase/serverless"
import { attractions } from "../data/attractions"

function toSlug(name: string): string {
  return name
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^\w\s-]/g, "")
    .replace(/\s+/g, "-")
    .replace(/--+/g, "-")
    .trim()
}

function parseHours(duration: string): number {
  const match = String(duration).match(/\d+/)
  return match ? parseInt(match[0], 10) : 4
}

async function seed() {
  const url = process.env.DATABASE_URL || process.env.POSTGRES_URL
  if (!url) {
    console.error("Erro: defina DATABASE_URL no .env.local antes de rodar o seed.")
    process.exit(1)
  }

  const sql = neon(url)

  console.log("Criando tabelas no Neon Postgres (se não existirem)...")
  await sql`CREATE EXTENSION IF NOT EXISTS pgcrypto;`
  await sql`
    CREATE TABLE IF NOT EXISTS tours (
      id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
      name TEXT NOT NULL,
      description TEXT NOT NULL,
      short_description TEXT,
      price NUMERIC(10, 2) NOT NULL DEFAULT 0,
      duration INTEGER NOT NULL DEFAULT 4,
      category TEXT NOT NULL DEFAULT 'Tour',
      image_url TEXT,
      is_featured BOOLEAN NOT NULL DEFAULT false,
      is_promotion BOOLEAN NOT NULL DEFAULT false,
      promotion_price NUMERIC(10, 2),
      is_active BOOLEAN NOT NULL DEFAULT true,
      slug TEXT UNIQUE,
      created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
      updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
    );
  `
  await sql`
    CREATE TABLE IF NOT EXISTS appointments (
      id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
      tour_id UUID REFERENCES tours(id) ON DELETE SET NULL,
      customer_name TEXT NOT NULL,
      customer_email TEXT NOT NULL,
      customer_phone TEXT NOT NULL,
      appointment_date DATE NOT NULL,
      appointment_time TIME NOT NULL DEFAULT '10:00:00',
      passengers INTEGER NOT NULL DEFAULT 1,
      special_requests TEXT,
      status TEXT DEFAULT 'pending',
      created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
      updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
    );
  `
  await sql`
    CREATE TABLE IF NOT EXISTS contacts (
      id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
      name TEXT NOT NULL,
      email TEXT NOT NULL,
      phone TEXT,
      message TEXT NOT NULL,
      tour_id UUID REFERENCES tours(id) ON DELETE SET NULL,
      status TEXT DEFAULT 'new',
      created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
      updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
    );
  `
  await sql`
    CREATE TABLE IF NOT EXISTS transfers (
      id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
      customer_name TEXT NOT NULL,
      customer_email TEXT NOT NULL,
      customer_phone TEXT NOT NULL,
      transfer_date DATE NOT NULL,
      transfer_time TIME NOT NULL DEFAULT '10:00:00',
      airport TEXT NOT NULL,
      flight_number TEXT,
      hotel_address TEXT,
      passengers INTEGER NOT NULL DEFAULT 1,
      special_requests TEXT,
      status TEXT DEFAULT 'pending',
      created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
      updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
    );
  `

  console.log(`Inserindo ${attractions.length} tours iniciais...`)
  let inserted = 0
  for (const item of attractions) {
    const slug = item.slug || toSlug(item.name)
    const description = item.description || item.shortDescription || item.name
    const shortDescription = item.shortDescription || description.slice(0, 150)
    const duration = parseHours(item.duration)

    const rows = await sql`
      INSERT INTO tours (
        name, description, short_description, price, duration, category,
        image_url, is_featured, is_promotion, is_active, slug
      )
      VALUES (
        ${item.name},
        ${description},
        ${shortDescription},
        ${item.price},
        ${duration},
        ${item.category},
        ${item.image || null},
        ${Boolean(item.isHighlighted)},
        ${Boolean(item.isPromotional)},
        true,
        ${slug}
      )
      ON CONFLICT (slug) DO NOTHING
      RETURNING id
    `
    if (rows.length > 0) inserted++
  }

  console.log(`Seed concluído! ${inserted} novo(s) tour(s) inserido(s) no Neon.`)
}

seed().catch((err) => {
  console.error("Erro ao rodar seed no Neon:", err)
  process.exit(1)
})

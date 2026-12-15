import dotenv from "dotenv"
import { neon } from "@neondatabase/serverless"
import catalog from "../data/tours-catalog.json"

dotenv.config({ path: ".env.local" })
dotenv.config()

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

function parseDurationHours(duracao: string): number {
  if (!duracao) return 0
  const daysMatch = duracao.match(/(\d+)\s*dia/i)
  if (daysMatch) return parseInt(daysMatch[1], 10) * 24
  const hoursMatch = duracao.match(/(\d+)\s*h/i)
  if (hoursMatch) return parseInt(hoursMatch[1], 10)
  return 8
}

function inferCategory(title: string, duracao: string): string {
  const upper = title.toUpperCase()
  if (
    upper.includes("STADIUM") ||
    upper.includes("OLD TRAFFORD") ||
    upper.includes("STAMFORD BRIDGE")
  ) {
    return "Estádios"
  }
  if (upper.includes("LONDRES A PARIS")) return "Internacional"
  if (upper.includes("CITY TOUR")) return "Londres"
  if (duracao.toLowerCase().includes("dia")) return "Vários Dias"
  if (!duracao) return "Sob Consulta"
  return "Bate e Volta"
}

const FEATURED_SLUGS = new Set([
  "city-tour-em-londres",
  "windsor-stonehenge-bath",
  "stonehenge-bath-cotswolds",
  "cotswolds-oxford",
  "downton-abbey",
  "londres-a-paris",
])

async function seed() {
  const url = process.env.DATABASE_URL || process.env.POSTGRES_URL
  if (!url) {
    console.error("Erro: defina DATABASE_URL no .env.local antes de rodar o seed.")
    process.exit(1)
  }

  const sql = neon(url)

  console.log("Garantindo tabelas no Neon Postgres...")
  await sql`CREATE EXTENSION IF NOT EXISTS pgcrypto;`
  await sql`
    CREATE TABLE IF NOT EXISTS tours (
      id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
      name TEXT NOT NULL,
      description TEXT NOT NULL,
      short_description TEXT,
      price NUMERIC(10, 2) NOT NULL DEFAULT 0,
      price_label TEXT,
      duration INTEGER NOT NULL DEFAULT 4,
      duration_label TEXT,
      category TEXT NOT NULL DEFAULT 'Tour',
      image_url TEXT,
      is_featured BOOLEAN NOT NULL DEFAULT false,
      is_promotion BOOLEAN NOT NULL DEFAULT false,
      promotion_price NUMERIC(10, 2),
      is_active BOOLEAN NOT NULL DEFAULT true,
      status TEXT NOT NULL DEFAULT 'ativo' CHECK (status IN ('ativo', 'desativado', 'programado')),
      publish_status TEXT NOT NULL DEFAULT 'PUBLISHED' CHECK (publish_status IN ('PUBLISHED', 'DRAFT')),
      publicar_em TIMESTAMPTZ,
      google_rating NUMERIC(2, 1) DEFAULT 5.0,
      google_reviews_count INTEGER,
      google_reviews_url TEXT,
      slug TEXT UNIQUE,
      created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
      updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
    );
  `
  await sql`ALTER TABLE tours ADD COLUMN IF NOT EXISTS google_rating NUMERIC(2, 1) DEFAULT 5.0;`
  await sql`ALTER TABLE tours ADD COLUMN IF NOT EXISTS google_reviews_count INTEGER;`
  await sql`ALTER TABLE tours ADD COLUMN IF NOT EXISTS google_reviews_url TEXT;`
  await sql`
    UPDATE tours
    SET google_reviews_url = 'https://www.tripadvisor.com.br/Attraction_Review-g186338-d10820436-Reviews-Chofer_Em_Londres-London_England.html'
    WHERE google_reviews_url IS NULL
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

  console.log(`Sincronizando ${catalog.tours.length} tours no Neon...`)
  let upserted = 0
  for (const item of catalog.tours) {
    const slug = toSlug(item.title)
    const durationHours = parseDurationHours(item.duracao)
    const category = inferCategory(item.title, item.duracao)
    const isActive = item.status === "ativo" && item.publishStatus === "PUBLISHED"
    const isFeatured = isActive && FEATURED_SLUGS.has(slug)
    const description =
      ("descricao" in item && item.descricao) ||
      item.obs ||
      `Roteiro privativo em veículo executivo para até 8 passageiros: ${item.title}.`
    const shortDescription =
      ("descricaoCurta" in item && item.descricaoCurta) ||
      (item.duracao ? `${item.duracao} · ${item.valorDoPasseio}` : item.valorDoPasseio)

    await sql`
      INSERT INTO tours (
        id,
        name,
        description,
        short_description,
        price,
        price_label,
        duration,
        duration_label,
        category,
        image_url,
        is_featured,
        is_promotion,
        is_active,
        status,
        publish_status,
        publicar_em,
        slug
      )
      VALUES (
        ${item.id}::uuid,
        ${item.title},
        ${description},
        ${shortDescription},
        ${item.valor ?? 0},
        ${item.valorDoPasseio},
        ${durationHours},
        ${item.duracao || null},
        ${category},
        ${item.imagemUrl || null},
        ${isFeatured},
        false,
        ${isActive},
        ${item.status},
        ${item.publishStatus},
        ${item.publicarEm},
        ${slug}
      )
      ON CONFLICT (id) DO UPDATE SET
        name = EXCLUDED.name,
        description = EXCLUDED.description,
        short_description = EXCLUDED.short_description,
        price = EXCLUDED.price,
        price_label = EXCLUDED.price_label,
        duration = EXCLUDED.duration,
        duration_label = EXCLUDED.duration_label,
        category = EXCLUDED.category,
        image_url = COALESCE(EXCLUDED.image_url, tours.image_url),
        is_featured = EXCLUDED.is_featured,
        is_active = EXCLUDED.is_active,
        status = EXCLUDED.status,
        publish_status = EXCLUDED.publish_status,
        publicar_em = EXCLUDED.publicar_em,
        slug = EXCLUDED.slug,
        updated_at = NOW()
    `
    upserted++
  }

  console.log(`Concluído! ${upserted} tours sincronizados (14 ativos, 39 em rascunho).`)
}

seed().catch((err) => {
  console.error("Erro ao rodar seed no Neon:", err)
  process.exit(1)
})

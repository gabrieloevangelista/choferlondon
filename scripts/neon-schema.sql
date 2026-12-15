-- Neon Postgres Schema for Chofer em Londres
-- Run this in the Neon SQL Editor or via `pnpm tsx scripts/seed-neon.ts`

CREATE EXTENSION IF NOT EXISTS pgcrypto;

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

CREATE INDEX IF NOT EXISTS idx_tours_slug ON tours (slug);
CREATE INDEX IF NOT EXISTS idx_tours_active ON tours (is_active);
CREATE INDEX IF NOT EXISTS idx_tours_featured ON tours (is_featured);
CREATE INDEX IF NOT EXISTS idx_tours_status ON tours (status, publicar_em);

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

CREATE INDEX IF NOT EXISTS idx_appointments_tour_id ON appointments (tour_id);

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

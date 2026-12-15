"use client"

import Image from "next/image"
import Link from "next/link"
import { ArrowRight } from "lucide-react"
import { WhatsAppIcon } from "@/components/icons/whatsapp-icon"
import { useLanguage } from "@/components/language-provider"
import { buildWhatsAppUrl } from "@/lib/contact"

export default function Sobre() {
  const { t } = useLanguage()

  return (
    <div className="container-custom py-12 lg:py-16 space-y-16 lg:space-y-20">
      {/* Header + Story Split */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
        <div className="lg:col-span-5 relative aspect-[4/5] rounded-xl overflow-hidden bg-slate-100 border border-slate-200">
          <Image
            src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/bruno%20%281%29.jpg-0NUiBf9yqc9GdjkqGzIcJpd2Hg1h4p.jpeg"
            alt="Bruno Reis - Chofer em Londres"
            fill
            sizes="(max-width: 1024px) 100vw, 42vw"
            className="object-cover"
            priority
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-slate-950/15 to-transparent"
          />
          <div className="absolute bottom-0 left-0 right-0 p-6 sm:p-8">
            <p className="font-display text-2xl font-medium text-white">Bruno Reis</p>
            <p className="text-slate-200 text-sm mt-0.5">{t.aboutPage.founderRole}</p>
          </div>
        </div>

        <div className="lg:col-span-7 space-y-6">
          <p className="editorial-kicker">{t.aboutPage.kicker}</p>
          <h1 className="font-display text-4xl sm:text-5xl font-medium text-[#0B1528]">
            {t.aboutPage.title}
          </h1>

          <div className="space-y-4 text-slate-600 text-base leading-relaxed max-w-2xl">
            <p>{t.aboutPage.p1}</p>
            <p>{t.aboutPage.p2}</p>
            <p>{t.aboutPage.p3}</p>
          </div>

          <div className="pt-2 flex flex-wrap gap-3">
            <Link
              href="/tours"
              className="inline-flex items-center gap-2 min-h-[44px] px-5 py-2.5 rounded-md bg-[#0B1528] text-white text-sm font-medium hover:bg-primary transition-colors"
            >
              {t.aboutPage.ctaPrimary}
              <ArrowRight className="w-4 h-4" strokeWidth={1.5} aria-hidden="true" />
            </Link>
            <a
              href={buildWhatsAppUrl(t.nav.conciergeWhatsapp, "Site - Quem Somos")}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 min-h-[44px] px-5 py-2.5 rounded-md border border-slate-300 bg-white text-[#0B1528] text-sm font-medium hover:bg-slate-50 transition-colors"
            >
              <WhatsAppIcon className="w-4 h-4" />
              {t.aboutPage.ctaSecondary}
            </a>
          </div>
        </div>
      </section>

      {/* Architectural Highlights Strip */}
      <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 py-10 border-y border-slate-200">
        {t.aboutPage.highlights.map((item) => (
          <div key={item.label} className="space-y-1.5">
            <p className="editorial-kicker">{item.label}</p>
            <h2 className="font-sans text-lg font-semibold text-[#0B1528] tabular-nums">
              {item.value}
            </h2>
            <p className="text-sm text-slate-600 leading-relaxed">{item.detail}</p>
          </div>
        ))}
      </section>

      {/* Real Client Photos */}
      <section className="space-y-6">
        <div className="max-w-2xl">
          <h2 className="font-display text-3xl sm:text-4xl font-medium text-[#0B1528] mb-2">
            {t.aboutPage.galleryTitle}
          </h2>
          <p className="text-slate-600 text-base">{t.aboutPage.gallerySubtitle}</p>
        </div>

        <div className="relative aspect-[16/10] sm:aspect-[16/9] w-full rounded-xl overflow-hidden bg-slate-50 border border-slate-200">
          <Image
            src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/imagem%20clientes.jpg-n6vkgi2X4qRxHDJVuzgx05rorL7d5b.jpeg"
            alt={t.aboutPage.galleryTitle}
            fill
            sizes="100vw"
            className="object-contain"
          />
        </div>
      </section>
    </div>
  )
}

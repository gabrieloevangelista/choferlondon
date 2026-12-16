"use client"

import { useState, useEffect, useRef, useCallback } from "react"
import Image from "next/image"
import Link from "next/link"
import { TourCard } from "../components/tour-card"
import { TourCardSkeleton } from "../components/tour-card-skeleton"
import { WhatsAppIcon } from "../components/icons/whatsapp-icon"
import { useLanguage } from "../components/language-provider"
import { buildWhatsAppUrl } from "@/lib/contact"
import { cn } from "@/lib/utils"
import { getTours } from "../services/tour-service"
import type { TouristAttraction } from "../types/tourist-attraction"
import { ArrowRight, Volume2, VolumeX } from "lucide-react"

const thematicTourMedia: Record<string, { image: string; featured: boolean }> = {
  pubs: {
    image:
      "https://images.unsplash.com/photo-1575444758702-4a6b9222336e?q=80&w=900&auto=format&fit=crop",
    featured: true,
  },
  icons: {
    image:
      "https://images.pexels.com/photos/672532/pexels-photo-672532.jpeg?auto=compress&cs=tinysrgb&w=900",
    featured: false,
  },
  rock: {
    image:
      "https://i.pinimg.com/564x/df/78/54/df78549e841532abe9dd626495ba1dff.jpg",
    featured: false,
  },
  nottinghill: {
    image:
      "https://images.squarespace-cdn.com/content/v1/52722488e4b0adc8d4c4fc35/1719230499196-ZPCRQ8HA1RVAX24CQL2V/notting+hill+%40Canva.png",
    featured: true,
  },
}

export default function Home() {
  const { t } = useLanguage()
  const [isLoading, setIsLoading] = useState(true)
  const [loadError, setLoadError] = useState(false)
  const [attractions, setAttractions] = useState<TouristAttraction[]>([])
  const [isMuted, setIsMuted] = useState(false)
  const videoRef = useRef<HTMLVideoElement>(null)

  const loadTours = useCallback(async () => {
    setIsLoading(true)
    setLoadError(false)
    try {
      const toursData = await getTours()
      setAttractions(toursData)
    } catch (error) {
      console.error("Erro ao carregar tours:", error)
      setLoadError(true)
    } finally {
      setIsLoading(false)
    }
  }, [])

  useEffect(() => {
    loadTours()
  }, [loadTours])

  useEffect(() => {
    const video = videoRef.current
    if (!video) return

    video.volume = 0.2
    video.muted = false
    const playPromise = video.play()
    if (playPromise !== undefined) {
      playPromise.catch(() => {
        // Browsers may block unmuted autoplay before first interaction
        video.muted = true
        setIsMuted(true)
        video.play().catch(() => {})
      })
    }
  }, [])

  const toggleAudio = () => {
    if (!videoRef.current) return
    const nextMuted = !videoRef.current.muted
    videoRef.current.volume = 0.2
    videoRef.current.muted = nextMuted
    if (!nextMuted && videoRef.current.paused) {
      videoRef.current.play().catch(() => {})
    }
    setIsMuted(nextMuted)
  }

  const highlightedAttractions = attractions.filter(
    (attraction) => attraction.isHighlighted,
  )

  return (
    <div className="w-full overflow-x-hidden">
      {/* Cinematic Video Hero */}
      <section className="relative min-h-[82dvh] lg:min-h-[86dvh] max-h-[900px] flex flex-col justify-between bg-[#0B1528] overflow-hidden">
        <div className="absolute inset-0">
          <video
            ref={videoRef}
            src="/0905.mp4"
            poster="/images/wembley-stadium.png"
            className="w-full h-full object-cover"
            autoPlay
            loop
            muted={isMuted}
            playsInline
            preload="auto"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-r from-[#0B1528]/90 via-[#0B1528]/60 to-[#0B1528]/25"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-t from-[#0B1528]/80 via-transparent to-[#0B1528]/25"
          />
        </div>

        {/* Clean Glass Pill Audio Toggle — Top Right */}
        <div className="absolute top-5 right-5 sm:top-6 sm:right-6 z-20">
          <button
            type="button"
            onClick={toggleAudio}
            aria-pressed={!isMuted}
            aria-label={isMuted ? t.home.audioEnable : t.home.audioMute}
            className="w-11 h-11 rounded-full bg-white/10 backdrop-blur-md border border-white/25 text-white/90 hover:text-white hover:bg-white/20 hover:border-white/40 inline-flex items-center justify-center transition-all active:scale-[0.97]"
          >
            {isMuted ? (
              <VolumeX className="w-4 h-4" strokeWidth={1.5} aria-hidden="true" />
            ) : (
              <Volume2 className="w-4 h-4" strokeWidth={1.5} aria-hidden="true" />
            )}
          </button>
        </div>

        {/* Hero Copy */}
        <div className="relative z-10 container-custom my-auto py-20 lg:py-28">
          <div className="max-w-2xl">
            <p className="text-[11px] font-medium uppercase tracking-[0.24em] text-[#E8D8BA] mb-5">
              {t.home.heroKicker}
            </p>
            <h1 className="font-display text-4xl sm:text-6xl lg:text-[4.25rem] font-medium text-white tracking-tight leading-[1.04] mb-6">
              {t.home.heroTitlePrefix}{" "}
              <span className="italic font-normal text-[#E8D8BA]">
                {t.home.heroTitleItalic}
              </span>
            </h1>
            <p className="text-base sm:text-lg text-slate-200 max-w-xl mb-10 leading-relaxed font-normal">
              {t.home.heroSubtitle}
            </p>
            <div className="flex flex-col sm:flex-row gap-3.5">
              <Link
                href="/tours"
                className="inline-flex items-center justify-center gap-2.5 min-h-[48px] px-7 py-3 rounded-md bg-white text-[#0B1528] text-sm font-medium tracking-[0.03em] hover:bg-slate-100 active:scale-[0.98] transition-all"
              >
                {t.home.heroPrimaryCta}
                <ArrowRight className="w-4 h-4" strokeWidth={1.5} aria-hidden="true" />
              </Link>
              <a
                href={buildWhatsAppUrl(t.home.heroWhatsapp, "Site - Home Hero")}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2.5 min-h-[48px] px-7 py-3 rounded-md bg-[#0B1528]/55 backdrop-blur-sm border border-white/25 text-white text-sm font-medium tracking-[0.03em] hover:bg-white/15 hover:border-[#E8D8BA]/60 active:scale-[0.98] transition-all"
              >
                <WhatsAppIcon className="w-[18px] h-[18px] text-[#E8D8BA]" />
                {t.home.heroSecondaryCta}
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Architectural Strip */}
        <div className="relative z-10 border-t border-white/15 bg-[#0B1528]/45 backdrop-blur-sm">
          <div className="container-custom py-4 flex items-center justify-between gap-6">
            <div className="hidden md:flex items-center gap-8 text-xs text-slate-200/90 tracking-[0.04em]">
              <span>{t.home.strip1}</span>
              <span className="h-3 w-px bg-white/20" aria-hidden="true" />
              <span>{t.home.strip2}</span>
              <span className="h-3 w-px bg-white/20" aria-hidden="true" />
              <span>{t.home.strip3}</span>
            </div>
            <p className="md:hidden text-xs text-slate-200/90">
              {t.home.stripMobile}
            </p>
          </div>
        </div>
      </section>

      {/* Featured Private Tours */}
      <section id="featured" className="py-24 lg:py-28 bg-white">
        <div className="container-custom">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-14 pb-6 border-b border-slate-200">
            <div>
              <p className="editorial-kicker mb-2.5">{t.home.featuredKicker}</p>
              <h2 className="font-display text-3xl sm:text-5xl font-medium text-[#0B1528]">
                {t.home.featuredTitle}
              </h2>
            </div>
            <Link
              href="/tours"
              className="inline-flex items-center gap-2 min-h-[44px] text-sm font-medium text-[#0B1528] hover:text-primary transition-colors self-start sm:self-auto"
            >
              {t.home.featuredViewAll}
              <ArrowRight className="w-4 h-4" strokeWidth={1.5} aria-hidden="true" />
            </Link>
          </div>

          {isLoading ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              <TourCardSkeleton />
              <TourCardSkeleton />
              <TourCardSkeleton />
            </div>
          ) : loadError ? (
            <div
              role="alert"
              className="rounded-lg border border-slate-200 bg-[#F8F9FB] p-10 text-center space-y-4"
            >
              <p className="text-[#0B1528] font-medium">{t.home.featuredError}</p>
              <p className="text-sm text-slate-600">{t.home.featuredErrorHint}</p>
              <div className="flex flex-wrap items-center justify-center gap-3 pt-1">
                <button
                  type="button"
                  onClick={loadTours}
                  className="inline-flex items-center justify-center min-h-[44px] px-5 py-2.5 rounded-md bg-[#0B1528] text-white text-sm font-medium hover:bg-primary transition-colors"
                >
                  {t.home.featuredRetry}
                </button>
                <a
                  href={buildWhatsAppUrl(t.home.featuredWhatsappMsg, "Site - Home Destaques")}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 min-h-[44px] px-5 py-2.5 rounded-md border border-slate-300 bg-white text-[#0B1528] text-sm font-medium hover:bg-slate-50 transition-colors"
                >
                  <WhatsAppIcon className="w-4 h-4" />
                  {t.home.featuredWhatsappCta}
                </a>
              </div>
            </div>
          ) : highlightedAttractions.length === 0 ? (
            <div className="rounded-lg border border-slate-200 bg-[#F8F9FB] p-10 text-center space-y-4">
              <p className="text-[#0B1528] font-medium">{t.home.featuredEmpty}</p>
              <Link
                href="/tours"
                className="inline-flex items-center justify-center min-h-[44px] px-5 py-2.5 rounded-md bg-[#0B1528] text-white text-sm font-medium hover:bg-primary transition-colors"
              >
                {t.home.featuredEmptyCta}
              </Link>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {highlightedAttractions.map((attraction) => (
                <TourCard key={attraction.id} tour={attraction} />
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Thematic Tours: Asymmetric Editorial Grid */}
      <section className="py-24 lg:py-28 bg-[#F8F9FB] border-y border-slate-200/80">
        <div className="container-custom">
          <div className="max-w-2xl mb-14">
            <p className="editorial-kicker mb-2.5">{t.home.thematicKicker}</p>
            <h2 className="font-display text-3xl sm:text-5xl font-medium text-[#0B1528] mb-4">
              {t.home.thematicTitle}
            </h2>
            <p className="text-slate-600 text-base leading-relaxed">
              {t.home.thematicSubtitle}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
            {t.home.thematicTours.map((tour) => {
              const media = thematicTourMedia[tour.id]
              const whatsappUrl = buildWhatsAppUrl(
                `${t.home.thematicWhatsappPrefix} "${tour.title}". ${t.home.thematicWhatsappSuffix}`,
                `Site - Roteiro Temático (${tour.title})`,
              )
              return (
                <a
                  key={tour.id}
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={cn(
                    "relative group rounded-lg overflow-hidden bg-[#0B1528] min-h-[360px] sm:min-h-[420px] flex flex-col justify-end p-7 sm:p-9",
                    media.featured ? "md:col-span-7" : "md:col-span-5",
                  )}
                >
                  <Image
                    src={media.image}
                    alt={tour.title}
                    fill
                    sizes={
                      media.featured
                        ? "(max-width: 768px) 100vw, 58vw"
                        : "(max-width: 768px) 100vw, 42vw"
                    }
                    className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                  />
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 z-[1] transition-opacity duration-300"
                    style={{
                      background:
                        "linear-gradient(to top, rgba(11, 21, 40, 0.96) 0%, rgba(11, 21, 40, 0.82) 38%, rgba(11, 21, 40, 0.36) 70%, rgba(11, 21, 40, 0.12) 100%)",
                    }}
                  />

                  <div className="relative z-10 max-w-lg">
                    <p className="text-[11px] font-medium text-[#E8D8BA] uppercase tracking-[0.18em] mb-2.5">
                      {tour.category}
                    </p>
                    <h3 className="font-display text-2xl sm:text-3xl font-medium text-white mb-3">
                      {tour.title}
                    </h3>
                    <p className="text-sm text-slate-200/90 mb-6 leading-relaxed">
                      {tour.description}
                    </p>
                    <span className="inline-flex items-center gap-2 text-xs font-medium uppercase tracking-[0.12em] text-white group-hover:text-[#E8D8BA] transition-colors">
                      <WhatsAppIcon className="w-4 h-4 text-[#E8D8BA]" />
                      {t.home.thematicCta}
                      <ArrowRight
                        className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-1"
                        strokeWidth={1.5}
                        aria-hidden="true"
                      />
                    </span>
                  </div>
                </a>
              )
            })}
          </div>
        </div>
      </section>

      {/* How We Operate: Editorial Split */}
      <section className="py-24 lg:py-32 bg-white">
        <div className="container-custom">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
            <div className="lg:col-span-5 space-y-6">
              <p className="editorial-kicker">{t.home.aboutKicker}</p>
              <h2 className="font-display text-3xl sm:text-5xl font-medium text-[#0B1528] leading-[1.08]">
                {t.home.aboutTitle}
              </h2>
              <p className="text-slate-600 leading-relaxed text-base">
                {t.home.aboutBody}
              </p>
              <div className="pt-2">
                <Link
                  href="/sobre"
                  className="inline-flex items-center gap-2 min-h-[44px] text-sm font-medium text-[#0B1528] hover:text-primary transition-colors border-b border-[#B08D57] pb-1"
                >
                  {t.home.aboutLink}
                  <ArrowRight className="w-4 h-4" strokeWidth={1.5} aria-hidden="true" />
                </Link>
              </div>
            </div>

            <div className="lg:col-span-7 divide-y divide-slate-200 border-t border-b border-slate-200">
              {t.home.standards.map((item) => (
                <div
                  key={item.number}
                  className="py-8 grid grid-cols-1 sm:grid-cols-12 gap-3 sm:gap-6 items-baseline"
                >
                  <span className="sm:col-span-2 font-sans text-sm font-semibold tracking-wider text-[#8E6F3E] tabular-nums">
                    {item.number}
                  </span>
                  <div className="sm:col-span-10 space-y-2">
                    <h3 className="font-display text-2xl font-medium text-[#0B1528]">
                      {item.title}
                    </h3>
                    <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Bespoke Transfer / Concierge CTA Band */}
      <section className="py-20 lg:py-24 bg-[#0B1528] text-white border-t border-[#B08D57]/30">
        <div className="container-custom">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-10">
            <div className="max-w-2xl space-y-4">
              <p className="text-[11px] font-medium uppercase tracking-[0.22em] text-[#E8D8BA]">
                {t.home.ctaKicker}
              </p>
              <h2 className="font-display text-3xl sm:text-5xl font-medium text-white leading-[1.08]">
                {t.home.ctaTitle}
              </h2>
              <p className="text-slate-300 text-base leading-relaxed">
                {t.home.ctaBody}
              </p>
            </div>
            <div className="flex flex-col sm:flex-row gap-3.5 shrink-0">
              <Link
                href="/transfer"
                className="inline-flex items-center justify-center min-h-[48px] px-6 py-3 rounded-md bg-white text-[#0B1528] text-sm font-medium hover:bg-slate-100 transition-colors"
              >
                {t.home.ctaPrimary}
              </Link>
              <a
                href={buildWhatsAppUrl(t.home.ctaWhatsappMsg, "Site - Home Faixa CTA")}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2.5 min-h-[48px] px-6 py-3 rounded-md bg-white/[0.08] border border-white/20 text-white text-sm font-medium hover:bg-white/[0.15] hover:border-[#E8D8BA]/60 transition-colors"
              >
                <WhatsAppIcon className="w-[18px] h-[18px] text-[#E8D8BA]" />
                {t.home.ctaSecondary}
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}

"use client"

import { useState, useEffect, useRef } from "react"
import Image from "next/image"
import Link from "next/link"
import { TourCard } from "./tour-card"
import { WhatsAppIcon } from "./icons/whatsapp-icon"
import { useLanguage } from "./language-provider"
import { buildWhatsAppUrl } from "@/lib/contact"
import { cn } from "@/lib/utils"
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

interface HomeClientProps {
  initialTours: TouristAttraction[]
}

export function HomeClient({ initialTours }: HomeClientProps) {
  const { t } = useLanguage()
  const [isMuted, setIsMuted] = useState(false)
  const [shouldLoadVideo, setShouldLoadVideo] = useState(false)
  const [isVideoReady, setIsVideoReady] = useState(false)
  const videoRef = useRef<HTMLVideoElement>(null)

  // Defer mounting the 49MB hero video until after initial paint so LCP paints immediately
  useEffect(() => {
    const timer = window.setTimeout(() => {
      setShouldLoadVideo(true)
    }, 800)
    return () => window.clearTimeout(timer)
  }, [])

  useEffect(() => {
    if (!shouldLoadVideo) return
    const video = videoRef.current
    if (!video) return

    video.volume = 0.2
    video.muted = false
    const playPromise = video.play()
    if (playPromise !== undefined) {
      playPromise.catch(() => {
        video.muted = true
        setIsMuted(true)
        video.play().catch(() => {})
      })
    }
  }, [shouldLoadVideo])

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

  const highlightedAttractions = initialTours.filter(
    (attraction) => attraction.isHighlighted,
  )
  const featuredList =
    highlightedAttractions.length > 0
      ? highlightedAttractions
      : initialTours.slice(0, 6)

  return (
    <div className="w-full overflow-x-hidden">
      {/* Cinematic Video Hero with Instant LCP Backdrop Image */}
      <section className="relative min-h-[82dvh] lg:min-h-[86dvh] max-h-[900px] flex flex-col justify-between bg-[#0B1528] overflow-hidden">
        <div className="absolute inset-0">
          <Image
            src="/images/hero-poster.jpg"
            alt="Chofer em Londres"
            fill
            priority
            fetchPriority="high"
            sizes="100vw"
            quality={75}
            className="object-cover contrast-[1.06] saturate-[0.92] brightness-[0.97]"
          />

          {shouldLoadVideo && (
            <video
              ref={videoRef}
              src="/0905.mp4"
              className={cn(
                "absolute inset-0 w-full h-full object-cover contrast-[1.06] saturate-[0.92] brightness-[0.97] transition-opacity duration-700",
                isVideoReady ? "opacity-100" : "opacity-0",
              )}
              autoPlay
              loop
              muted={isMuted}
              playsInline
              preload="metadata"
              onCanPlay={() => setIsVideoReady(true)}
            />
          )}

          <div
            aria-hidden="true"
            className="absolute inset-0 cl-scrim-hero"
          />
        </div>

        {/* Clean Glass Circle Audio Toggle — Top Right */}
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
            <p className="editorial-kicker-dark mb-5">
              {t.home.heroKicker}
            </p>
            <h1 className="font-display text-4xl sm:text-6xl lg:text-[4.25rem] font-medium text-white tracking-tight leading-[1.04] mb-6">
              {t.home.heroTitlePrefix}{" "}
              <span className="italic font-normal text-[#E5C99B]">
                {t.home.heroTitleItalic}
              </span>
            </h1>
            <p className="text-base sm:text-lg text-slate-200 max-w-xl mb-10 leading-relaxed font-normal">
              {t.home.heroSubtitle}
            </p>
            <div className="flex flex-col sm:flex-row gap-3.5">
              <Link
                href="/tours"
                className="btn-cta-pill"
              >
                {t.home.heroPrimaryCta}
                <ArrowRight className="w-4 h-4" strokeWidth={1.5} aria-hidden="true" />
              </Link>
              <a
                href={buildWhatsAppUrl(t.home.heroWhatsapp, "Site - Home Hero")}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2.5 min-h-[48px] px-7 py-3 rounded-full bg-[#0B1528]/55 backdrop-blur-sm border border-white/25 text-white text-sm font-medium tracking-[0.03em] hover:bg-white/15 hover:border-[#E5C99B]/60 active:scale-[0.98] transition-all"
              >
                <WhatsAppIcon className="w-[18px] h-[18px] text-[#E5C99B]" />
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

          {featuredList.length === 0 ? (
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
              {featuredList.map((attraction) => (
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
                `Site - Tour Temático (${tour.title})`,
              )
              return (
                <a
                  key={tour.id}
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={cn(
                    "relative group rounded-xl overflow-hidden bg-[#0B1528] border border-[#B08D57]/25 hover:border-[#B08D57]/55 min-h-[360px] sm:min-h-[420px] flex flex-col justify-end p-7 sm:p-9 transition-colors",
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
                    quality={75}
                    className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                  />
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 z-[1] cl-scrim-card transition-opacity duration-300"
                  />

                  <div className="relative z-10 max-w-lg">
                    <p className="text-[11px] font-medium text-[#D4B483] uppercase tracking-[0.18em] mb-2.5">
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
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            <div className="lg:col-span-7 space-y-5">
              <p className="editorial-kicker-dark">
                {t.home.ctaKicker}
              </p>
              <h2 className="font-display text-3xl sm:text-5xl font-medium text-white leading-[1.08]">
                {t.home.ctaTitle}
              </h2>
              <p className="text-slate-300 text-base leading-relaxed max-w-2xl">
                {t.home.ctaBody}
              </p>
              <div className="pt-2 flex flex-col sm:flex-row gap-3.5">
                <Link
                  href="/transfer"
                  className="btn-cta-pill"
                >
                  {t.home.ctaPrimary}
                </Link>
                <a
                  href={buildWhatsAppUrl(t.home.ctaWhatsappMsg, "Site - Home Faixa CTA")}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2.5 min-h-[48px] px-7 py-3 rounded-full bg-white/[0.08] border border-white/20 text-white text-sm font-medium hover:bg-white/[0.15] hover:border-[#E5C99B]/60 active:scale-[0.98] transition-all"
                >
                  <WhatsAppIcon className="w-[18px] h-[18px] text-[#E5C99B]" />
                  {t.home.ctaSecondary}
                </a>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="cl-glass-card p-6 sm:p-7">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-4">
                  <div className="flex items-baseline justify-between gap-2 pb-3 border-b border-white/15">
                    <span className="text-sm font-medium text-slate-100">Heathrow (LHR)</span>
                    <span className="text-base font-semibold text-[#E5C99B] tabular-nums">£180</span>
                  </div>
                  <div className="flex items-baseline justify-between gap-2 pb-3 border-b border-white/15">
                    <span className="text-sm font-medium text-slate-100">Gatwick (LGW)</span>
                    <span className="text-base font-semibold text-[#E5C99B] tabular-nums">£160</span>
                  </div>
                  <div className="flex items-baseline justify-between gap-2 pb-3 border-b border-white/15">
                    <span className="text-sm font-medium text-slate-100">Stansted (STN)</span>
                    <span className="text-base font-semibold text-[#E5C99B] tabular-nums">£180</span>
                  </div>
                  <div className="flex items-baseline justify-between gap-2 pb-3 border-b border-white/15">
                    <span className="text-sm font-medium text-slate-100">Luton &amp; City</span>
                    <span className="text-base font-semibold text-[#E5C99B] tabular-nums">£150</span>
                  </div>
                </div>
                <p className="mt-4 text-xs text-[#E2D4BC]/90 leading-relaxed">
                  {t.tourDetail.priceNote}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}

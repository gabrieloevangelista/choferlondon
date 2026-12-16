"use client"

import Image from "next/image"
import Link from "next/link"
import { Clock, Users, Calendar } from "lucide-react"
import type { TouristAttraction } from "../types/tourist-attraction"
import { cn } from "@/lib/utils"
import { useLanguage } from "./language-provider"
import { GoogleRatingBadge } from "./google-rating-badge"

interface TourCardProps {
  tour: TouristAttraction
  className?: string
}

function getTourImage(tour: TouristAttraction): string {
  if (tour.id === "2") return "/images/wembley-stadium.png"
  if (tour.id === "3") return "/images/natural-history-museum.jpeg"
  if (tour.id === "4") {
    return "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/castelo-de-downton-abbey_4.jpg-CF5KB6xd97n6R0gL9NYgMhWV20zNfn.jpeg"
  }
  if (tour.id === "7") {
    return "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/stonehenge-MpQhdwutii4NK6HlAHAQZE4QHRhRWO.png"
  }
  return tour.image || "/placeholder.svg"
}

export function TourCard({ tour, className }: TourCardProps) {
  const { t } = useLanguage()
  const imageSrc = getTourImage(tour)
  const badgeLabel = tour.isPromotional
    ? t.tourCard.promoBadge
    : tour.isHighlighted
      ? t.tourCard.featuredBadge
      : null

  return (
    <article
      className={cn(
        "bg-white rounded-lg border border-slate-200/90 flex flex-col h-full overflow-hidden transition-all duration-300 hover:border-slate-300 hover:shadow-md group",
        className,
      )}
    >
      <Link
        href={`/tour/${tour.slug}`}
        className="block relative aspect-[16/10] bg-slate-100 overflow-hidden"
      >
        <Image
          src={imageSrc}
          alt={tour.name}
          fill
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          quality={75}
          className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-[#0B1528]/65 via-[#0B1528]/10 to-transparent"
        />

        {badgeLabel && (
          <span
            className={cn(
              "absolute top-3.5 left-3.5 px-2.5 py-1 rounded text-[11px] font-medium uppercase tracking-[0.12em]",
              tour.isPromotional
                ? "bg-[#9A743B] text-white"
                : "bg-[#0B1528]/85 text-[#E8D8BA] border border-[#B08D57]/35",
            )}
          >
            {badgeLabel}
          </span>
        )}

        <div className="absolute bottom-3.5 right-3.5 bg-white/95 text-[#0B1528] px-3 py-1 rounded text-sm font-semibold tabular-nums border border-slate-200/80">
          £{tour.price}
        </div>
      </Link>

      <div className="p-6 flex flex-col flex-grow">
        <div className="flex items-center justify-between gap-2 mb-2">
          <p className="text-[11px] font-medium uppercase tracking-[0.16em] text-[#8E6F3E]">
            {tour.category}
          </p>
          <GoogleRatingBadge
            rating={tour.rating}
            reviewCount={tour.reviewCount}
            reviewsUrl={tour.googleReviewsUrl}
            compact
          />
        </div>

        <h3 className="font-display text-xl font-medium text-[#0B1528] leading-snug mb-2.5 line-clamp-2 group-hover:text-primary transition-colors">
          <Link href={`/tour/${tour.slug}`} className="hover:underline underline-offset-4">
            {tour.name}
          </Link>
        </h3>

        {tour.shortDescription && (
          <p className="text-sm text-slate-600 line-clamp-2 mb-5 leading-relaxed">
            {tour.shortDescription}
          </p>
        )}

        <dl className="flex flex-wrap items-center gap-x-4 gap-y-2 text-xs text-slate-600 mb-5 mt-auto">
          <div className="flex items-center gap-1.5">
            <Clock className="w-3.5 h-3.5 text-slate-400 shrink-0" strokeWidth={1.5} aria-hidden="true" />
            <dt className="sr-only">{t.tourCard.durationLabel}</dt>
            <dd className="tabular-nums">{tour.duration}</dd>
          </div>
          <div className="flex items-center gap-1.5">
            <Users className="w-3.5 h-3.5 text-slate-400 shrink-0" strokeWidth={1.5} aria-hidden="true" />
            <dt className="sr-only">{t.tourCard.capacityLabel}</dt>
            <dd>{t.tourCard.capacityValue}</dd>
          </div>
          <div className="flex items-center gap-1.5">
            <Calendar className="w-3.5 h-3.5 text-slate-400 shrink-0" strokeWidth={1.5} aria-hidden="true" />
            <dt className="sr-only">{t.tourCard.availabilityLabel}</dt>
            <dd>{t.tourCard.availabilityValue}</dd>
          </div>
        </dl>

        <div className="pt-4 border-t border-slate-100 flex items-center justify-between gap-3">
          <Link
            href={`/tour/${tour.slug}`}
            className="inline-flex items-center min-h-[44px] text-sm font-medium text-slate-700 hover:text-[#0B1528] transition-colors"
          >
            {t.tourCard.viewItinerary}
          </Link>
          <Link
            href={`/tour/${tour.slug}/checkout`}
            className="inline-flex items-center justify-center min-h-[44px] px-4 py-2 rounded-md bg-[#0B1528] text-white text-xs font-medium uppercase tracking-[0.08em] hover:bg-primary active:scale-[0.98] transition-all"
          >
            {t.tourCard.book}
          </Link>
        </div>
      </div>
    </article>
  )
}

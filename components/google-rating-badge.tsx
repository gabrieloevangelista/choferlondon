"use client"

import { Star } from "lucide-react"
import { cn } from "@/lib/utils"
import { useLanguage } from "./language-provider"

interface GoogleRatingBadgeProps {
  rating?: number
  reviewCount?: number
  reviewsUrl?: string
  compact?: boolean
  className?: string
}

export const TRIPADVISOR_REVIEWS_URL =
  "https://www.tripadvisor.com.br/Attraction_Review-g186338-d10820436-Reviews-Chofer_Em_Londres-London_England.html"

const labelByLocale = {
  pt: {
    source: "TripAdvisor",
    reviews: "avaliações no TripAdvisor",
    aria: "Ver avaliações da Chofer em Londres no TripAdvisor",
  },
  en: {
    source: "TripAdvisor",
    reviews: "TripAdvisor reviews",
    aria: "View Chofer em Londres reviews on TripAdvisor",
  },
  es: {
    source: "TripAdvisor",
    reviews: "opiniones en TripAdvisor",
    aria: "Ver opiniones de Chofer em Londres en TripAdvisor",
  },
} as const

export function GoogleRatingBadge({
  rating = 5.0,
  reviewCount,
  reviewsUrl,
  compact = false,
  className,
}: GoogleRatingBadgeProps) {
  const { locale } = useLanguage()
  const labels = labelByLocale[locale]
  const safeRating = Math.min(5, Math.max(0, rating))
  const fullStars = Math.round(safeRating)
  const href = reviewsUrl || TRIPADVISOR_REVIEWS_URL

  const content = (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 text-xs text-slate-700",
        className,
      )}
    >
      <span className="inline-flex items-center gap-0.5" aria-hidden="true">
        {[1, 2, 3, 4, 5].map((idx) => (
          <Star
            key={idx}
            className={cn(
              "w-3.5 h-3.5",
              idx <= fullStars
                ? "text-[#D4A024] fill-[#D4A024]"
                : "text-slate-300",
            )}
            strokeWidth={1.5}
          />
        ))}
      </span>
      <span className="font-semibold text-[#0B1528] tabular-nums">
        {safeRating.toFixed(1)}
      </span>
      {typeof reviewCount === "number" && reviewCount > 0 ? (
        <span className="text-slate-500 tabular-nums">
          ({reviewCount} {compact ? labels.source : labels.reviews})
        </span>
      ) : (
        <span className="text-slate-500">{labels.source}</span>
      )}
    </span>
  )

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`${labels.aria} (${safeRating.toFixed(1)})`}
      className={cn(
        "inline-flex items-center transition-colors",
        compact
          ? "hover:opacity-80"
          : "min-h-[36px] px-2.5 py-1 rounded-md border border-slate-200/90 bg-slate-50/80 hover:border-slate-300 hover:bg-slate-100/80",
      )}
    >
      {content}
    </a>
  )
}

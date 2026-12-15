"use client"

import type React from "react"
import { useState, useEffect, use } from "react"
import Link from "next/link"
import { notFound } from "next/navigation"
import { Skeleton } from "@/components/ui/skeleton"
import { getTourBySlug } from "@/services/tour-service"
import type { TouristAttraction } from "@/types/tourist-attraction"
import {
  ArrowLeft,
  Clock,
  Users,
  MapPin,
  Share2,
  Check,
  CalendarCheck,
} from "lucide-react"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { ImageSlider } from "@/components/image-slider"
import { WhatsAppIcon } from "@/components/icons/whatsapp-icon"
import { GoogleRatingBadge } from "@/components/google-rating-badge"
import { useLanguage } from "@/components/language-provider"
import { buildWhatsAppUrl } from "@/lib/contact"

interface PageProps {
  params: Promise<{
    slug: string
  }>
}

export default function TourDetails({ params }: PageProps) {
  const { slug } = use(params)
  const { t } = useLanguage()
  const [tour, setTour] = useState<TouristAttraction | undefined>(undefined)
  const [isLoading, setIsLoading] = useState(true)
  const [copied, setCopied] = useState(false)

  useEffect(() => {
    async function loadTour() {
      try {
        const tourData = await getTourBySlug(slug)
        if (tourData) {
          setTour({
            ...tourData,
            slug: tourData.slug ?? "",
            shortDescription: tourData.shortDescription ?? undefined,
          })
        } else {
          notFound()
        }
      } catch (error) {
        console.error("Erro ao carregar tour:", error)
        notFound()
      } finally {
        setIsLoading(false)
      }
    }
    loadTour()
  }, [slug])

  if (isLoading) {
    return (
      <div className="w-full">
        <Skeleton className="w-full h-[360px] sm:h-[440px] rounded-none" />
        <div className="container-custom py-10 grid grid-cols-1 lg:grid-cols-12 gap-8">
          <div className="lg:col-span-8 space-y-4">
            <Skeleton className="h-9 w-2/3" />
            <Skeleton className="h-5 w-1/2" />
            <Skeleton className="h-40 w-full mt-6" />
          </div>
          <div className="lg:col-span-4">
            <Skeleton className="h-64 w-full rounded-xl" />
          </div>
        </div>
      </div>
    )
  }

  if (!tour) {
    return notFound()
  }

  const handleShare = async () => {
    if (navigator.share) {
      try {
        await navigator.share({
          title: tour.name,
          text: tour.shortDescription,
          url: window.location.href,
        })
      } catch {
        // User cancelled share dialog
      }
    } else if (navigator.clipboard) {
      await navigator.clipboard.writeText(window.location.href)
      setCopied(true)
      setTimeout(() => setCopied(false), 2500)
    }
  }

  const whatsappUrl = buildWhatsAppUrl(
    `${t.tourDetail.whatsappPrefix} ${tour.name} (${tour.duration} - £${tour.price}).`,
    `Site - Página do Tour (${tour.name})`,
  )

  return (
    <div className="w-full overflow-x-hidden">
      {/* Banner */}
      <div className="w-full h-[340px] sm:h-[440px] relative bg-slate-900">
        <ImageSlider images={[tour.image]} alt={tour.name} />
      </div>

      <div className="container-custom py-10 lg:py-12">
        <div className="mb-6">
          <Link
            href="/tours"
            className="inline-flex items-center gap-2 min-h-[44px] text-sm font-medium text-slate-600 hover:text-primary transition-colors"
          >
            <ArrowLeft className="w-4 h-4" strokeWidth={1.5} aria-hidden="true" />
            {t.tourDetail.backToTours}
          </Link>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
          {/* Main Column */}
          <div className="lg:col-span-8">
            <div className="flex flex-wrap items-start justify-between gap-4 mb-5">
              <div>
                <p className="editorial-kicker mb-2">{tour.category}</p>
                <h1 className="font-display text-3xl sm:text-5xl font-medium text-[#0B1528]">
                  {tour.name}
                </h1>
              </div>

              <button
                type="button"
                onClick={handleShare}
                className="inline-flex items-center gap-2 min-h-[44px] px-4 py-2 rounded-md border border-slate-200 bg-white text-sm font-medium text-slate-700 hover:bg-slate-50 hover:border-slate-300 transition-colors"
              >
                {copied ? (
                  <>
                    <Check className="w-4 h-4 text-emerald-600" strokeWidth={1.5} aria-hidden="true" />
                    {t.tourDetail.copied}
                  </>
                ) : (
                  <>
                    <Share2 className="w-4 h-4" strokeWidth={1.5} aria-hidden="true" />
                    {t.tourDetail.share}
                  </>
                )}
              </button>
            </div>

            <dl className="flex flex-wrap gap-x-6 gap-y-3 py-4 mb-8 border-y border-slate-200 text-sm text-slate-700">
              <div className="flex items-center gap-2">
                <Clock className="w-4 h-4 text-primary" strokeWidth={1.5} aria-hidden="true" />
                <dt className="sr-only">{t.tourDetail.durationLabel}</dt>
                <dd className="tabular-nums">{tour.duration}</dd>
              </div>
              <div className="flex items-center gap-2">
                <Users className="w-4 h-4 text-primary" strokeWidth={1.5} aria-hidden="true" />
                <dt className="sr-only">{t.tourDetail.capacityLabel}</dt>
                <dd>{t.tourDetail.capacityValue}</dd>
              </div>
              <div className="flex items-center gap-2">
                <MapPin className="w-4 h-4 text-primary" strokeWidth={1.5} aria-hidden="true" />
                <dt className="sr-only">{t.tourDetail.categoryLabel}</dt>
                <dd>{tour.category}</dd>
              </div>
              <div className="sm:ml-auto">
                <GoogleRatingBadge
                  rating={tour.rating}
                  reviewCount={tour.reviewCount}
                  reviewsUrl={tour.googleReviewsUrl}
                />
              </div>
            </dl>

            <Tabs defaultValue="details" className="w-full">
              <TabsList className="grid grid-cols-3 w-full gap-1">
                <TabsTrigger value="details" className="min-h-[44px]">
                  {t.tourDetail.tabDetails}
                </TabsTrigger>
                <TabsTrigger value="itinerary" className="min-h-[44px]">
                  {t.tourDetail.tabItinerary}
                </TabsTrigger>
                <TabsTrigger value="faq" className="min-h-[44px]">
                  {t.tourDetail.tabFaq}
                </TabsTrigger>
              </TabsList>

              <TabsContent value="details" className="mt-6">
                <div className="prose prose-slate max-w-none">
                  <p className="text-slate-700 leading-relaxed whitespace-pre-line">
                    {tour.description}
                  </p>
                </div>
              </TabsContent>

              <TabsContent value="itinerary" className="mt-6">
                <div className="divide-y divide-slate-200 border-t border-b border-slate-200">
                  <div className="py-5">
                    <h2 className="font-display text-xl font-medium text-[#0B1528] mb-1">
                      {t.tourDetail.meetingPointTitle}
                    </h2>
                    <p className="text-sm text-slate-600">{t.tourDetail.meetingPointDesc}</p>
                  </div>
                  <div className="py-5">
                    <h2 className="font-display text-xl font-medium text-[#0B1528] mb-1">
                      {t.tourDetail.mainStopsTitle}
                    </h2>
                    <p className="text-sm text-slate-600">
                      {tour.shortDescription || tour.description}
                    </p>
                  </div>
                </div>
              </TabsContent>

              <TabsContent value="faq" className="mt-6">
                <div className="divide-y divide-slate-200 border-t border-b border-slate-200">
                  {t.tourDetail.faq.map((item) => (
                    <div key={item.q} className="py-5">
                      <h2 className="font-display text-xl font-medium text-[#0B1528] mb-1.5">
                        {item.q}
                      </h2>
                      <p className="text-sm text-slate-600 leading-relaxed">{item.a}</p>
                    </div>
                  ))}
                </div>
              </TabsContent>
            </Tabs>
          </div>

          {/* Sticky Booking Sidebar */}
          <aside className="lg:col-span-4">
            <div className="sticky top-24 bg-white rounded-xl border border-slate-200 p-6 space-y-5">
              <div>
                <p className="text-xs font-medium text-slate-500 uppercase tracking-wider">
                  {t.tourDetail.priceNote}
                </p>
                <p className="font-sans text-3xl font-semibold text-[#0B1528] mt-1 tabular-nums">
                  £{tour.price}
                </p>
              </div>

              <div className="space-y-3">
                <Link
                  href={`/tour/${tour.slug}/checkout`}
                  className="w-full inline-flex items-center justify-center min-h-[48px] px-5 py-3 rounded-md bg-[#0B1528] text-white text-sm font-medium hover:bg-primary active:scale-[0.98] transition-all"
                >
                  {t.tourDetail.bookButton}
                </Link>

                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full inline-flex items-center justify-center gap-2 min-h-[48px] px-5 py-3 rounded-md border border-slate-300 bg-white hover:border-[#0B1528] hover:bg-slate-50 text-[#0B1528] text-sm font-medium transition-colors"
                >
                  <WhatsAppIcon className="w-[18px] h-[18px]" />
                  {t.tourDetail.whatsappButton}
                </a>
              </div>

              <div className="pt-4 border-t border-slate-100 flex items-center gap-2 text-xs text-slate-600">
                <CalendarCheck className="w-4 h-4 text-primary shrink-0" strokeWidth={1.5} aria-hidden="true" />
                <span>{t.tourDetail.confirmationNote}</span>
              </div>
            </div>
          </aside>
        </div>
      </div>
    </div>
  )
}

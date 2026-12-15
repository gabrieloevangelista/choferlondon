"use client"

import { useState, useEffect, useCallback } from "react"
import { TourCard } from "../../components/tour-card"
import { TourCardSkeleton } from "../../components/tour-card-skeleton"
import { useLanguage } from "../../components/language-provider"
import type { Category, TouristAttraction } from "../../types/tourist-attraction"
import { Search, X } from "lucide-react"
import { getTours } from "../../services/tour-service"
import { cn } from "@/lib/utils"

export default function Tours() {
  const { t } = useLanguage()
  const [isLoading, setIsLoading] = useState(true)
  const [loadError, setLoadError] = useState(false)
  const [searchQuery, setSearchQuery] = useState("")
  const [selectedCategory, setSelectedCategory] = useState<Category | null>(null)
  const [attractions, setAttractions] = useState<TouristAttraction[]>([])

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

  const categories = Array.from(new Set(attractions.map((a) => a.category)))

  const filteredAttractions = attractions.filter(
    (attraction) =>
      (selectedCategory === null || attraction.category === selectedCategory) &&
      (attraction.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        attraction.category.toLowerCase().includes(searchQuery.toLowerCase())),
  )

  const hasActiveFilters = selectedCategory !== null || searchQuery.trim() !== ""

  const clearFilters = () => {
    setSelectedCategory(null)
    setSearchQuery("")
  }

  return (
    <div className="container-custom py-12 lg:py-16">
      {/* Page Header */}
      <div className="max-w-2xl mb-12">
        <p className="editorial-kicker mb-2.5">{t.toursPage.kicker}</p>
        <h1 className="font-display text-3xl sm:text-5xl font-medium text-[#0B1528] mb-3.5">
          {t.toursPage.title}
        </h1>
        <p className="text-slate-600 text-base leading-relaxed">
          {t.toursPage.subtitle}
        </p>
      </div>

      {/* Filter & Search Bar */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pb-8 mb-10 border-b border-slate-200">
        <div
          role="group"
          aria-label={t.toursPage.filterGroupAria}
          className="flex flex-wrap gap-2"
        >
          <button
            type="button"
            aria-pressed={selectedCategory === null}
            onClick={() => setSelectedCategory(null)}
            className={cn(
              "min-h-[44px] px-4 py-2 rounded-md text-sm font-medium transition-colors",
              selectedCategory === null
                ? "bg-[#0B1528] text-white"
                : "bg-white text-slate-700 border border-slate-200 hover:border-slate-300 hover:bg-slate-50",
            )}
          >
            {t.toursPage.all}
          </button>
          {categories.map((category) => (
            <button
              type="button"
              key={category}
              aria-pressed={selectedCategory === category}
              onClick={() => setSelectedCategory(category)}
              className={cn(
                "min-h-[44px] px-4 py-2 rounded-md text-sm font-medium transition-colors",
                selectedCategory === category
                  ? "bg-[#0B1528] text-white"
                  : "bg-white text-slate-700 border border-slate-200 hover:border-slate-300 hover:bg-slate-50",
              )}
            >
              {category}
            </button>
          ))}
        </div>

        <div className="relative w-full lg:w-72 shrink-0">
          <label htmlFor="tours-catalog-search" className="sr-only">
            {t.toursPage.searchLabel}
          </label>
          <Search
            className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
            strokeWidth={1.5}
            aria-hidden="true"
          />
          <input
            id="tours-catalog-search"
            type="search"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder={t.toursPage.searchPlaceholder}
            className="w-full min-h-[44px] pl-10 pr-10 py-2 rounded-md border border-slate-300 bg-white text-sm text-slate-900 placeholder:text-slate-400 focus:border-primary focus:ring-2 focus:ring-primary/20 transition-colors"
          />
          {searchQuery && (
            <button
              type="button"
              onClick={() => setSearchQuery("")}
              aria-label={t.toursPage.clearSearchAria}
              className="w-9 h-9 flex items-center justify-center absolute right-1 top-1/2 -translate-y-1/2 text-slate-500 hover:text-slate-800 rounded"
            >
              <X className="w-4 h-4" strokeWidth={1.5} aria-hidden="true" />
            </button>
          )}
        </div>
      </div>

      {/* Results Grid / States */}
      {isLoading ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
          <TourCardSkeleton />
          <TourCardSkeleton />
          <TourCardSkeleton />
          <TourCardSkeleton />
          <TourCardSkeleton />
          <TourCardSkeleton />
        </div>
      ) : loadError ? (
        <div
          role="alert"
          className="rounded-xl border border-slate-200 bg-slate-50 p-10 text-center space-y-4"
        >
          <p className="text-slate-900 font-medium">{t.toursPage.loadError}</p>
          <p className="text-sm text-slate-600">{t.toursPage.loadErrorHint}</p>
          <button
            type="button"
            onClick={loadTours}
            className="inline-flex items-center justify-center min-h-[44px] px-5 py-2.5 rounded-md bg-[#0B1528] text-white text-sm font-medium hover:bg-primary transition-colors"
          >
            {t.toursPage.retry}
          </button>
        </div>
      ) : filteredAttractions.length === 0 ? (
        <div className="rounded-xl border border-slate-200 bg-slate-50 p-10 text-center space-y-4">
          <p className="text-slate-900 font-medium">{t.toursPage.emptyTitle}</p>
          <p className="text-sm text-slate-600">{t.toursPage.emptyHint}</p>
          {hasActiveFilters && (
            <button
              type="button"
              onClick={clearFilters}
              className="inline-flex items-center justify-center min-h-[44px] px-5 py-2.5 rounded-md bg-[#0B1528] text-white text-sm font-medium hover:bg-primary transition-colors"
            >
              {t.toursPage.clearFilters}
            </button>
          )}
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
          {filteredAttractions.map((attraction) => (
            <TourCard key={attraction.id} tour={attraction} />
          ))}
        </div>
      )}
    </div>
  )
}

"use client"

import type React from "react"
import { useState, useEffect, useRef, useCallback } from "react"
import { Search, X } from "lucide-react"
import Link from "next/link"
import Image from "next/image"
import { ClientOnly } from "./client-only"
import { useLanguage } from "./language-provider"

interface Tour {
  id: string
  name: string
  description: string
  short_description: string
  price: number
  duration: number
  category: string
  image_url: string | null
  is_featured: boolean
  is_promotion: boolean
  promotion_price: number | null
  is_active: boolean
  slug: string
  created_at: string
}

interface SearchModalProps {
  isOpen: boolean
  onClose: () => void
}

function SearchModalContent({ isOpen, onClose }: SearchModalProps) {
  const { t } = useLanguage()
  const [searchQuery, setSearchQuery] = useState("")
  const [tours, setTours] = useState<Tour[]>([])
  const [results, setResults] = useState<Tour[]>([])
  const [isLoading, setIsLoading] = useState(false)
  const [loadError, setLoadError] = useState(false)
  const modalRef = useRef<HTMLDivElement>(null)
  const inputRef = useRef<HTMLInputElement>(null)

  const loadTours = useCallback(async () => {
    setIsLoading(true)
    setLoadError(false)
    try {
      const response = await fetch("/api/tours")
      if (!response.ok) {
        throw new Error("Failed to fetch tours")
      }
      const data = await response.json()
      const activeTours = Array.isArray(data)
        ? data.filter((tour: Tour) => tour.is_active)
        : []
      setTours(activeTours)

      const featuredTours = activeTours.filter((tour: Tour) => tour.is_featured)
      setResults(featuredTours.length > 0 ? featuredTours : activeTours.slice(0, 6))
    } catch (error) {
      console.error("Erro ao carregar tours:", error)
      setLoadError(true)
    } finally {
      setIsLoading(false)
    }
  }, [])

  useEffect(() => {
    if (isOpen && tours.length === 0 && !loadError) {
      loadTours()
    }
  }, [isOpen, tours.length, loadError, loadTours])

  useEffect(() => {
    if (typeof document === "undefined") return

    if (isOpen) {
      document.body.style.overflow = "hidden"
      const timer = setTimeout(() => {
        inputRef.current?.focus()
      }, 50)
      return () => {
        clearTimeout(timer)
        document.body.style.overflow = ""
      }
    } else {
      document.body.style.overflow = ""
    }
  }, [isOpen])

  useEffect(() => {
    if (!isOpen) return

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        onClose()
      }
    }

    const handleClickOutside = (event: MouseEvent) => {
      if (modalRef.current && !modalRef.current.contains(event.target as Node)) {
        onClose()
      }
    }

    document.addEventListener("keydown", handleKeyDown)
    document.addEventListener("mousedown", handleClickOutside)
    return () => {
      document.removeEventListener("keydown", handleKeyDown)
      document.removeEventListener("mousedown", handleClickOutside)
    }
  }, [isOpen, onClose])

  useEffect(() => {
    if (searchQuery.trim() === "") {
      const featuredTours = tours.filter((tour) => tour.is_featured)
      setResults(featuredTours.length > 0 ? featuredTours : tours.slice(0, 6))
    } else {
      const query = searchQuery.toLowerCase()
      const filtered = tours.filter(
        (tour) =>
          tour.name.toLowerCase().includes(query) ||
          tour.category.toLowerCase().includes(query) ||
          tour.description.toLowerCase().includes(query),
      )
      setResults(filtered)
    }
  }, [searchQuery, tours])

  if (!isOpen) return null

  return (
    <div
      className="fixed inset-0 bg-[#0B1528]/60 backdrop-blur-sm z-50 flex items-start justify-center pt-16 sm:pt-24 px-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="search-modal-title"
    >
      <div
        ref={modalRef}
        className="bg-white rounded-xl border border-slate-200 shadow-xl w-full max-w-2xl max-h-[78vh] overflow-hidden flex flex-col"
      >
        <div className="p-4 border-b border-slate-200 flex items-center gap-3 focus-within:bg-slate-50/70 transition-colors">
          <Search className="w-5 h-5 text-slate-500 shrink-0" strokeWidth={1.5} aria-hidden="true" />
          <label htmlFor="tour-search-input" id="search-modal-title" className="sr-only">
            {t.search.label}
          </label>
          <input
            id="tour-search-input"
            ref={inputRef}
            type="search"
            placeholder={t.search.placeholder}
            className="flex-1 bg-transparent text-slate-900 placeholder:text-slate-400 text-base py-1 focus:outline-none"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
          <button
            type="button"
            onClick={onClose}
            aria-label={t.search.closeAria}
            className="w-11 h-11 flex items-center justify-center rounded-lg text-slate-600 hover:text-slate-900 hover:bg-slate-100 transition-colors shrink-0"
          >
            <X className="w-5 h-5" strokeWidth={1.5} aria-hidden="true" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-4 sm:p-5">
          {isLoading ? (
            <div className="space-y-3 py-4" aria-live="polite">
              <p className="text-sm text-slate-600">{t.search.loading}</p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {[1, 2, 3, 4].map((item) => (
                  <div
                    key={item}
                    className="h-24 rounded-lg border border-slate-200 bg-slate-50 animate-pulse"
                  />
                ))}
              </div>
            </div>
          ) : loadError ? (
            <div className="text-center py-8 space-y-3" role="alert">
              <p className="text-sm text-slate-700">{t.search.error}</p>
              <button
                type="button"
                onClick={loadTours}
                className="inline-flex items-center justify-center min-h-[44px] px-4 py-2 rounded-md bg-[#0B1528] text-white text-sm font-medium hover:bg-primary transition-colors"
              >
                {t.search.retry}
              </button>
            </div>
          ) : (
            <>
              {searchQuery.trim() === "" && results.length > 0 && (
                <div className="mb-4">
                  <h2 className="text-sm font-semibold text-slate-900">
                    {t.search.featuredTitle}
                  </h2>
                  <p className="text-xs text-slate-600 mt-0.5">
                    {t.search.featuredSubtitle}
                  </p>
                </div>
              )}

              {results.length === 0 ? (
                <div className="text-center py-10 space-y-3">
                  <p className="text-sm text-slate-700">
                    {t.search.emptyPrefix} &ldquo;{searchQuery}&rdquo;.
                  </p>
                  {searchQuery.trim() !== "" && (
                    <button
                      type="button"
                      onClick={() => setSearchQuery("")}
                      className="inline-flex items-center justify-center min-h-[44px] px-4 py-2 rounded-md border border-slate-300 text-slate-800 text-sm font-medium hover:bg-slate-50 transition-colors"
                    >
                      {t.search.clearSearch}
                    </button>
                  )}
                </div>
              ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {results.map((tour) => (
                    <Link
                      key={tour.id}
                      href={
                        tour.slug && tour.slug.trim() !== ""
                          ? `/tour/${tour.slug}`
                          : `/tour/${tour.id}`
                      }
                      className="group flex items-start gap-3 p-3 rounded-lg border border-slate-200 hover:border-[#0B1528] hover:bg-slate-50/70 transition-colors"
                      onClick={onClose}
                    >
                      <div className="relative w-16 h-16 rounded-md overflow-hidden shrink-0 bg-slate-100">
                        {tour.image_url ? (
                          <Image
                            src={tour.image_url}
                            alt={tour.name}
                            fill
                            sizes="64px"
                            className="object-cover"
                          />
                        ) : (
                          <div className="w-full h-full flex items-center justify-center text-slate-400">
                            <Search className="w-5 h-5" strokeWidth={1.5} aria-hidden="true" />
                          </div>
                        )}
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-start justify-between gap-2">
                          <h3 className="font-sans font-semibold text-sm text-slate-900 group-hover:text-primary transition-colors truncate">
                            {tour.name}
                          </h3>
                          {tour.is_featured && (
                            <span className="shrink-0 text-[11px] font-medium px-1.5 py-0.5 rounded bg-amber-50 text-amber-800 border border-amber-200">
                              {t.search.featuredBadge}
                            </span>
                          )}
                        </div>
                        <p className="text-xs text-slate-600 mt-0.5 truncate">
                          {tour.category}
                        </p>
                        <div className="flex items-center gap-3 mt-2 text-xs text-slate-700 tabular-nums">
                          <span>{tour.duration}h</span>
                          <span className="text-slate-300" aria-hidden="true">
                            |
                          </span>
                          <span className="font-semibold text-slate-900">
                            £{tour.price}
                          </span>
                        </div>
                      </div>
                    </Link>
                  ))}
                </div>
              )}
            </>
          )}
        </div>
      </div>
    </div>
  )
}

export function SearchModal({ isOpen, onClose }: SearchModalProps) {
  return (
    <ClientOnly fallback={null}>
      <SearchModalContent isOpen={isOpen} onClose={onClose} />
    </ClientOnly>
  )
}

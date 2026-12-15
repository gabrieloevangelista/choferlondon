"use client"

import type React from "react"
import { createContext, useContext, useState, useEffect, useCallback } from "react"
import { LOCALES, translations, type Locale, type Translations } from "@/lib/i18n"

const STORAGE_KEY = "choferlondon_lang"

interface LanguageContextValue {
  locale: Locale
  setLocale: (next: Locale) => void
  t: Translations
}

const LanguageContext = createContext<LanguageContextValue>({
  locale: "pt",
  setLocale: () => {},
  t: translations.pt,
})

function isValidLocale(value: string | null): value is Locale {
  return value === "pt" || value === "en" || value === "es"
}

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const [locale, setLocaleState] = useState<Locale>("pt")

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY)
      if (isValidLocale(saved)) {
        setLocaleState(saved)
      }
    } catch {
      // Ignore storage errors in restricted environments
    }
  }, [])

  useEffect(() => {
    const match = LOCALES.find((item) => item.code === locale)
    if (match && typeof document !== "undefined") {
      document.documentElement.lang = match.htmlLang
    }
  }, [locale])

  const setLocale = useCallback((next: Locale) => {
    setLocaleState(next)
    try {
      window.localStorage.setItem(STORAGE_KEY, next)
    } catch {
      // Ignore storage errors
    }
  }, [])

  return (
    <LanguageContext.Provider value={{ locale, setLocale, t: translations[locale] }}>
      {children}
    </LanguageContext.Provider>
  )
}

export function useLanguage() {
  return useContext(LanguageContext)
}

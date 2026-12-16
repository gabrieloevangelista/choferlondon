"use client"

import { useState, useEffect } from "react"
import Link from "next/link"
import { useLanguage } from "./language-provider"

const CONSENT_KEY = "choferlondon_lgpd_consent"

const copyByLocale = {
  pt: {
    regionAria: "Aviso de privacidade e cookies (LGPD)",
    title: "Privacidade e Cookies (LGPD)",
    body: "Utilizamos cookies essenciais e de preferência para melhorar sua navegação e proteger seus dados pessoais conforme a LGPD e o UK GDPR.",
    privacy: "Política de Privacidade",
    cookies: "Política de Cookies",
    essential: "Apenas essenciais",
    accept: "Aceitar",
  },
  en: {
    regionAria: "Privacy and cookies notice",
    title: "Privacy & Cookies (GDPR / LGPD)",
    body: "We use essential and preference cookies to improve your experience and protect your personal data in line with UK GDPR and LGPD.",
    privacy: "Privacy Policy",
    cookies: "Cookie Policy",
    essential: "Essential only",
    accept: "Accept",
  },
  es: {
    regionAria: "Aviso de privacidad y cookies",
    title: "Privacidad y Cookies (LGPD / GDPR)",
    body: "Utilizamos cookies esenciales y de preferencia para mejorar tu navegación y proteger tus datos personales conforme a la LGPD y UK GDPR.",
    privacy: "Política de Privacidad",
    cookies: "Política de Cookies",
    essential: "Solo esenciales",
    accept: "Aceptar",
  },
} as const

export function LgpdConsentBanner() {
  const { locale } = useLanguage()
  const copy = copyByLocale[locale]
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    try {
      const stored = window.localStorage.getItem(CONSENT_KEY)
      if (!stored) {
        setVisible(true)
      }
    } catch {
      setVisible(true)
    }
  }, [])

  const saveChoice = (level: "all" | "essential") => {
    try {
      window.localStorage.setItem(
        CONSENT_KEY,
        JSON.stringify({
          level,
          acceptedAt: new Date().toISOString(),
        }),
      )
    } catch {
      // Ignore storage restrictions
    }
    setVisible(false)
  }

  if (!visible) return null

  return (
    <div
      role="region"
      aria-label={copy.regionAria}
      className="fixed bottom-24 md:bottom-6 left-4 right-4 md:right-auto md:max-w-md z-50"
    >
      <div className="rounded-xl bg-[#0B1528]/95 backdrop-blur-xl text-white border border-white/15 shadow-2xl p-5 space-y-4">
        <div className="space-y-1.5">
          <p className="text-[11px] font-medium uppercase tracking-[0.16em] text-[#E8D8BA]">
            {copy.title}
          </p>
          <p className="text-xs sm:text-sm text-slate-200 leading-relaxed">
            {copy.body}{" "}
            <Link
              href="/legal/politica-de-privacidade"
              className="underline underline-offset-2 text-white hover:text-[#E8D8BA] transition-colors"
            >
              {copy.privacy}
            </Link>{" "}
            ·{" "}
            <Link
              href="/legal/politica-de-cookies"
              className="underline underline-offset-2 text-white hover:text-[#E8D8BA] transition-colors"
            >
              {copy.cookies}
            </Link>
            .
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <button
            type="button"
            onClick={() => saveChoice("all")}
            className="flex-1 min-h-[44px] px-4 py-2 rounded-md bg-white text-[#0B1528] text-xs font-semibold tracking-[0.03em] hover:bg-slate-100 transition-colors"
          >
            {copy.accept}
          </button>
          <button
            type="button"
            onClick={() => saveChoice("essential")}
            className="flex-1 min-h-[44px] px-4 py-2 rounded-md bg-white/10 border border-white/20 text-white text-xs font-medium hover:bg-white/15 transition-colors"
          >
            {copy.essential}
          </button>
        </div>
      </div>
    </div>
  )
}

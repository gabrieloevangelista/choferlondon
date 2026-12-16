"use client"

import type React from "react"
import { usePathname } from "next/navigation"
import { Header } from "./header"
import { Footer } from "./footer"
import { MobileTabbar } from "./mobile-tabbar"
import { FloatingContactButton } from "./floating-contact-button"
import { LgpdConsentBanner } from "./lgpd-consent-banner"
import { ClientOnly } from "./client-only"
import { LanguageProvider, useLanguage } from "./language-provider"

interface LayoutWrapperProps {
  children: React.ReactNode
  noPaddingTop?: boolean
}

function LayoutShell({ children, noPaddingTop = false }: LayoutWrapperProps) {
  const pathname = usePathname()
  const isAdminRoute = pathname?.startsWith("/admin")
  const { t } = useLanguage()

  return (
    <div className="flex flex-col min-h-screen bg-white overflow-x-hidden" suppressHydrationWarning>
      {!isAdminRoute && (
        <a href="#main-content" className="skip-link">
          {t.brand.skipToContent}
        </a>
      )}
      {!isAdminRoute && <Header />}
      <main
        id="main-content"
        className={`flex-grow w-full ${noPaddingTop || isAdminRoute ? "pt-0" : "pt-20"} ${isAdminRoute ? "pb-0" : "pb-28 md:pb-0"} overflow-x-hidden`}
      >
        {children}
      </main>

      {!isAdminRoute && <Footer />}
      {!isAdminRoute && (
        <ClientOnly>
          <MobileTabbar />
          <FloatingContactButton />
          <LgpdConsentBanner />
        </ClientOnly>
      )}
    </div>
  )
}

export function LayoutWrapper({ children, noPaddingTop = false }: LayoutWrapperProps) {
  return (
    <LanguageProvider>
      <LayoutShell noPaddingTop={noPaddingTop}>{children}</LayoutShell>
    </LanguageProvider>
  )
}

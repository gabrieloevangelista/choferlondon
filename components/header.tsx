"use client"

import { useState, useEffect, useCallback } from "react"
import { usePathname } from "next/navigation"
import Link from "next/link"
import { Search } from "lucide-react"
import { cn } from "@/lib/utils"
import { SearchModal } from "./search-modal"
import { Logo } from "./logo"
import { WhatsAppIcon } from "./icons/whatsapp-icon"
import { useLanguage } from "./language-provider"
import { LOCALES } from "@/lib/i18n"

export function Header() {
  const [isScrolled, setIsScrolled] = useState(false)
  const [isSearchOpen, setIsSearchOpen] = useState(false)
  const pathname = usePathname()
  const { locale, setLocale, t } = useLanguage()

  const navItems = [
    { name: t.nav.home, href: "/" },
    { name: t.nav.tours, href: "/tours" },
    { name: t.nav.transfer, href: "/transfer" },
    { name: t.nav.about, href: "/sobre" },
    { name: t.nav.contact, href: "/contato" },
  ]

  const handleScroll = useCallback(() => {
    setIsScrolled(window.scrollY > 12)
  }, [])

  useEffect(() => {
    handleScroll()
    window.addEventListener("scroll", handleScroll, { passive: true })
    return () => window.removeEventListener("scroll", handleScroll)
  }, [handleScroll])

  const handleSearchOpen = useCallback(() => {
    setIsSearchOpen(true)
  }, [])

  const handleSearchClose = useCallback(() => {
    setIsSearchOpen(false)
  }, [])

  return (
    <>
      <header
        className={cn(
          "fixed top-0 left-0 right-0 z-40 w-full bg-white/95 backdrop-blur-md transition-all duration-300 border-b",
          isScrolled ? "border-slate-200/90 shadow-sm" : "border-slate-200/50",
        )}
      >
        <div className="container-custom">
          <div className="flex items-center justify-between h-20 gap-3">
            {/* Brand */}
            <Link
              href="/"
              className="flex items-center gap-3 group shrink-0"
              aria-label={t.brand.homeAria}
            >
              <div className="relative w-12 h-12 sm:w-14 sm:h-14 transition-transform duration-300 group-hover:scale-[1.02]">
                <Logo />
              </div>
              <div className="hidden sm:flex flex-col">
                <span className="font-display text-xl font-semibold tracking-tight text-[#0B1528] leading-none">
                  {t.brand.name}
                </span>
                <span className="text-[10px] font-medium uppercase tracking-[0.2em] text-slate-500 mt-1">
                  {t.brand.subtitle}
                </span>
              </div>
            </Link>

            {/* Desktop Navigation */}
            <nav aria-label={t.nav.mainAria} className="hidden md:block">
              <ul className="flex items-center gap-1 lg:gap-2">
                {navItems.map((item) => {
                  const isActive =
                    item.href === "/"
                      ? pathname === "/"
                      : pathname?.startsWith(item.href)
                  return (
                    <li key={item.href}>
                      <Link
                        href={item.href}
                        aria-current={isActive ? "page" : undefined}
                        className={cn(
                          "relative inline-flex items-center px-3 py-2.5 min-h-[44px] text-[13px] tracking-[0.04em] transition-colors whitespace-nowrap",
                          isActive
                            ? "text-[#0B1528] font-semibold"
                            : "text-slate-600 font-medium hover:text-[#0B1528]",
                        )}
                      >
                        {item.name}
                        {isActive && (
                          <span
                            aria-hidden="true"
                            className="absolute bottom-1.5 left-3 right-3 h-[1.5px] bg-[#B08D57]"
                          />
                        )}
                      </Link>
                    </li>
                  )
                })}
              </ul>
            </nav>

            {/* Actions + Language Switcher */}
            <div className="flex items-center gap-2">
              <div
                role="group"
                aria-label={t.nav.languageAria}
                className="inline-flex items-center rounded-md border border-slate-200/90 bg-slate-50/70 p-0.5"
              >
                {LOCALES.map((item) => {
                  const active = locale === item.code
                  return (
                    <button
                      key={item.code}
                      type="button"
                      onClick={() => setLocale(item.code)}
                      aria-pressed={active}
                      aria-label={item.name}
                      className={cn(
                        "min-h-[36px] min-w-[34px] px-2 text-[11px] font-semibold tracking-[0.08em] rounded transition-colors",
                        active
                          ? "bg-[#0B1528] text-white"
                          : "text-slate-600 hover:text-[#0B1528]",
                      )}
                    >
                      {item.label}
                    </button>
                  )
                })}
              </div>

              <button
                type="button"
                onClick={handleSearchOpen}
                className="w-11 h-11 rounded-md border border-slate-200/90 bg-white flex items-center justify-center text-slate-700 hover:text-[#0B1528] hover:border-slate-300 hover:bg-slate-50 active:scale-[0.98] transition-all shrink-0"
                aria-label={t.nav.searchAria}
              >
                <Search className="w-[18px] h-[18px]" strokeWidth={1.5} aria-hidden="true" />
              </button>

              <a
                href={`https://wa.me/447753144044?text=${encodeURIComponent(t.nav.conciergeWhatsapp)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="hidden lg:inline-flex items-center justify-center gap-2 min-h-[44px] px-4 py-2 rounded-md bg-[#0B1528] text-white text-[13px] font-medium tracking-[0.02em] hover:bg-primary active:scale-[0.98] transition-all shrink-0"
              >
                <WhatsAppIcon className="w-4 h-4 text-[#E8D8BA]" />
                {t.nav.concierge}
              </a>
            </div>
          </div>
        </div>
      </header>

      <SearchModal isOpen={isSearchOpen} onClose={handleSearchClose} />
    </>
  )
}

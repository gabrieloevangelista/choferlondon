"use client"

import { Home, MapIcon, Plane, Phone, Info } from "lucide-react"
import Link from "next/link"
import { cn } from "@/lib/utils"
import { ClientOnly } from "./client-only"
import { useSafePathname } from "../hooks/use-safe-pathname"
import { useLanguage } from "./language-provider"

export function MobileTabbar() {
  const currentPath = useSafePathname()
  const { t } = useLanguage()

  const navItems = [
    { name: t.nav.home, href: "/", icon: Home },
    { name: t.nav.tours, href: "/tours", icon: MapIcon },
    { name: t.nav.transfer, href: "/transfer", icon: Plane },
    { name: t.nav.about, href: "/sobre", icon: Info },
    { name: t.nav.contact, href: "/contato", icon: Phone },
  ]

  return (
    <ClientOnly>
      <div className="md:hidden fixed bottom-3 left-3 right-3 z-40 pointer-events-none">
        <nav
          aria-label={t.nav.mobileAria}
          className="pointer-events-auto mx-auto max-w-md flex items-center justify-between gap-1 px-2 py-1.5 rounded-2xl bg-white/75 backdrop-blur-xl border border-white/60 shadow-[0_10px_30px_-8px_rgba(11,21,40,0.22)] ring-1 ring-slate-900/5"
        >
          {navItems.map((item) => {
            const isActive =
              item.href === "/"
                ? currentPath === "/"
                : Boolean(currentPath?.startsWith(item.href))
            return (
              <Link
                key={item.href}
                href={item.href}
                aria-current={isActive ? "page" : undefined}
                className={cn(
                  "flex flex-col items-center justify-center min-h-[48px] py-1.5 px-2 rounded-xl transition-all min-w-0 flex-1",
                  isActive
                    ? "bg-[#0B1528] text-white"
                    : "text-slate-600 hover:text-[#0B1528] hover:bg-slate-900/5",
                )}
                prefetch={false}
              >
                <item.icon
                  className={cn(
                    "w-[18px] h-[18px] mb-0.5 shrink-0",
                    isActive ? "text-[#E8D8BA]" : "text-slate-600",
                  )}
                  strokeWidth={1.5}
                  aria-hidden="true"
                />
                <span className="text-[10px] font-medium truncate max-w-full">
                  {item.name}
                </span>
              </Link>
            )
          })}
        </nav>
      </div>
    </ClientOnly>
  )
}

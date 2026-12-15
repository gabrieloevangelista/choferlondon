"use client"

import { WhatsAppIcon } from "./icons/whatsapp-icon"
import { useLanguage } from "./language-provider"

export function FloatingContactButton() {
  const phoneNumber = "447753144044"
  const { t } = useLanguage()

  return (
    <a
      href={`https://wa.me/${phoneNumber}?text=${encodeURIComponent(t.nav.conciergeWhatsapp)}`}
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-24 right-4 md:bottom-7 md:right-7 z-40 inline-flex items-center justify-center gap-2.5 w-14 h-14 sm:w-auto sm:h-12 sm:px-5 rounded-full bg-[#0B1528] text-white border border-[#B08D57]/45 shadow-lg hover:bg-primary hover:border-white/30 transition-all active:scale-[0.97]"
      aria-label={`${t.nav.concierge} WhatsApp`}
    >
      <WhatsAppIcon className="w-5 h-5 text-[#E8D8BA] shrink-0" />
      <span className="hidden sm:inline text-xs font-medium tracking-[0.06em] uppercase">
        {t.nav.concierge}
      </span>
    </a>
  )
}

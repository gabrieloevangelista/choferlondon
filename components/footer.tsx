"use client"

import Link from "next/link"
import Image from "next/image"
import { Mail, Phone, MapPin } from "lucide-react"
import { WhatsAppIcon } from "./icons/whatsapp-icon"
import { useLanguage } from "./language-provider"
import { buildWhatsAppUrl, CONTACT_EMAIL, PHONE_DISPLAY, PHONE_HREF } from "@/lib/contact"

export function Footer() {
  const currentYear = new Date().getFullYear()
  const { t } = useLanguage()

  return (
    <footer className="bg-[#0B1528] text-slate-200 border-t border-white/10">
      <div className="container-custom py-16 md:py-20">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 pb-14 border-b border-white/10">
          {/* Brand Column */}
          <div className="md:col-span-5 space-y-6">
            <div className="flex items-center gap-4">
              <div className="relative w-16 h-16 shrink-0">
                <Image
                  src="/LogoMain.png"
                  alt={t.brand.name}
                  fill
                  sizes="64px"
                  className="object-contain"
                />
              </div>
              <div>
                <h2 className="font-display text-2xl font-medium text-white tracking-tight">
                  {t.brand.name}
                </h2>
                <p className="text-[11px] uppercase tracking-[0.2em] text-[#D4BC91] mt-1">
                  {t.brand.since}
                </p>
              </div>
            </div>
            <p className="text-slate-300 text-sm leading-relaxed max-w-md">
              {t.footer.description}
            </p>
          </div>

          {/* Navigation Column */}
          <div className="md:col-span-3">
            <h3 className="text-[11px] font-medium text-[#D4BC91] uppercase tracking-[0.2em] mb-6">
              {t.footer.navigationTitle}
            </h3>
            <ul className="space-y-3">
              <li>
                <Link
                  href="/"
                  className="inline-flex items-center min-h-[36px] text-sm text-slate-300 hover:text-white transition-colors"
                >
                  {t.nav.home}
                </Link>
              </li>
              <li>
                <Link
                  href="/tours"
                  className="inline-flex items-center min-h-[36px] text-sm text-slate-300 hover:text-white transition-colors"
                >
                  {t.footer.toursLink}
                </Link>
              </li>
              <li>
                <Link
                  href="/transfer"
                  className="inline-flex items-center min-h-[36px] text-sm text-slate-300 hover:text-white transition-colors"
                >
                  {t.footer.transferLink}
                </Link>
              </li>
              <li>
                <Link
                  href="/sobre"
                  className="inline-flex items-center min-h-[36px] text-sm text-slate-300 hover:text-white transition-colors"
                >
                  {t.footer.aboutLink}
                </Link>
              </li>
              <li>
                <Link
                  href="/contato"
                  className="inline-flex items-center min-h-[36px] text-sm text-slate-300 hover:text-white transition-colors"
                >
                  {t.footer.contactLink}
                </Link>
              </li>
            </ul>
          </div>

          {/* Direct Contact Column */}
          <div className="md:col-span-4">
            <h3 className="text-[11px] font-medium text-[#D4BC91] uppercase tracking-[0.2em] mb-6">
              {t.footer.directTitle}
            </h3>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <WhatsAppIcon className="w-4 h-4 text-[#D4BC91] mt-1 shrink-0" />
                <div>
                  <p className="text-xs text-slate-400">WhatsApp</p>
                  <a
                    href={buildWhatsAppUrl(t.nav.conciergeWhatsapp, "Site - Rodapé")}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm text-white hover:text-[#E8D8BA] transition-colors tabular-nums"
                  >
                    {PHONE_DISPLAY}
                  </a>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <Phone className="w-4 h-4 text-[#D4BC91] mt-1 shrink-0" strokeWidth={1.5} aria-hidden="true" />
                <div>
                  <p className="text-xs text-slate-400">{t.contactPage.phoneLabel}</p>
                  <a
                    href={PHONE_HREF}
                    className="text-sm text-white hover:text-[#E8D8BA] transition-colors tabular-nums"
                  >
                    {PHONE_DISPLAY}
                  </a>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <Mail className="w-4 h-4 text-[#D4BC91] mt-1 shrink-0" strokeWidth={1.5} aria-hidden="true" />
                <div>
                  <p className="text-xs text-slate-400">{t.footer.emailLabel}</p>
                  <a
                    href={`mailto:${CONTACT_EMAIL}`}
                    className="text-sm text-white hover:text-[#E8D8BA] transition-colors break-all"
                  >
                    {CONTACT_EMAIL}
                  </a>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <MapPin className="w-4 h-4 text-[#D4BC91] mt-1 shrink-0" strokeWidth={1.5} aria-hidden="true" />
                <div>
                  <p className="text-xs text-slate-400">{t.footer.baseLabel}</p>
                  <p className="text-sm text-slate-300">
                    94 Burrows Rd, London NW10 5SH, UK
                  </p>
                </div>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Legal Bar */}
        <div className="pt-8 flex flex-col sm:flex-row justify-between items-center gap-4 text-xs text-slate-400">
          <p>
            &copy; {currentYear} {t.brand.name}. {t.footer.rights}
          </p>
          <div className="flex flex-wrap items-center justify-center gap-6">
            <Link
              href="/legal/termos-de-uso"
              className="hover:text-white transition-colors"
            >
              {t.footer.terms}
            </Link>
            <Link
              href="/legal/politica-de-privacidade"
              className="hover:text-white transition-colors"
            >
              {t.footer.privacy}
            </Link>
            <Link
              href="/legal/politica-de-cancelamento"
              className="hover:text-white transition-colors"
            >
              {t.footer.cancellation}
            </Link>
          </div>
        </div>
      </div>
    </footer>
  )
}

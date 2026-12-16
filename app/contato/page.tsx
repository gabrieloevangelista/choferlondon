"use client"

import { useState, useEffect, type FormEvent } from "react"
import { useSearchParams } from "next/navigation"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Button } from "@/components/ui/button"
import { attractions } from "../../data/attractions"
import { Mail, Phone, MapPin, CheckCircle2 } from "lucide-react"
import { WhatsAppIcon } from "@/components/icons/whatsapp-icon"
import { LgpdConsentCheckbox } from "@/components/lgpd-consent-checkbox"
import { useLanguage } from "@/components/language-provider"
import { buildWhatsAppUrl, CONTACT_EMAIL, PHONE_DISPLAY, PHONE_HREF } from "@/lib/contact"

export default function Contato() {
  const { t } = useLanguage()
  const searchParams = useSearchParams()
  const tourId = searchParams.get("tour")
  const [selectedTour, setSelectedTour] = useState("")

  const [name, setName] = useState("")
  const [email, setEmail] = useState("")
  const [whatsapp, setWhatsapp] = useState("")
  const [message, setMessage] = useState("")
  const [lgpdAccepted, setLgpdAccepted] = useState(false)
  const [submitted, setSubmitted] = useState(false)

  useEffect(() => {
    if (tourId) {
      const tour = attractions.find((a) => a.id === tourId)
      if (tour) {
        setSelectedTour(tour.name)
      }
    }
  }, [tourId])

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault()

    let messageText = `${t.contactPage.nameLabel}: ${name}\n`

    if (selectedTour) {
      messageText += `${t.contactPage.selectedTourLabel}: ${selectedTour}\n`
    }

    messageText += `\n${message}\n\n`
    messageText += `${t.contactPage.emailLabel}: ${email}\nWhatsApp: ${whatsapp}`

    const whatsappUrl = buildWhatsAppUrl(messageText, "Site - Formulário de Contato")
    window.open(whatsappUrl, "_blank", "noopener,noreferrer")
    setSubmitted(true)
  }

  return (
    <div className="container-custom py-12 lg:py-16">
      <div className="max-w-2xl mb-12">
        <p className="editorial-kicker mb-2.5">{t.contactPage.kicker}</p>
        <h1 className="font-display text-3xl sm:text-5xl font-medium text-[#0B1528] mb-3.5">
          {t.contactPage.title}
        </h1>
        <p className="text-slate-600 text-base leading-relaxed">
          {t.contactPage.subtitle}
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
        {/* Contact Form */}
        <div className="lg:col-span-7 bg-white p-6 sm:p-8 rounded-xl border border-slate-200">
          {submitted && (
            <div
              role="status"
              className="mb-6 flex items-start gap-3 p-4 rounded-lg border border-emerald-200 bg-emerald-50 text-emerald-900 text-sm"
            >
              <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" aria-hidden="true" />
              <span>{t.contactPage.submittedMsg}</span>
            </div>
          )}

          <form className="space-y-5" onSubmit={handleSubmit}>
            <div>
              <label htmlFor="name" className="block text-sm font-medium text-slate-700 mb-1.5">
                {t.contactPage.nameLabel}
              </label>
              <Input
                type="text"
                id="name"
                name="name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder={t.contactPage.namePlaceholder}
                required
                className="w-full min-h-[44px] border-slate-300"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label htmlFor="email" className="block text-sm font-medium text-slate-700 mb-1.5">
                  {t.contactPage.emailLabel}
                </label>
                <Input
                  type="email"
                  id="email"
                  name="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder={t.contactPage.emailPlaceholder}
                  required
                  className="w-full min-h-[44px] border-slate-300"
                />
              </div>
              <div>
                <label htmlFor="whatsapp" className="block text-sm font-medium text-slate-700 mb-1.5">
                  {t.contactPage.whatsappLabel}
                </label>
                <Input
                  type="tel"
                  id="whatsapp"
                  name="whatsapp"
                  value={whatsapp}
                  onChange={(e) => setWhatsapp(e.target.value)}
                  placeholder="+55 11 98765-4321"
                  required
                  className="w-full min-h-[44px] border-slate-300 tabular-nums"
                />
              </div>
            </div>

            {selectedTour && (
              <div>
                <label htmlFor="tour" className="block text-sm font-medium text-slate-700 mb-1.5">
                  {t.contactPage.selectedTourLabel}
                </label>
                <Input
                  type="text"
                  id="tour"
                  name="tour"
                  value={selectedTour}
                  readOnly
                  className="w-full min-h-[44px] border-slate-200 bg-slate-50 text-slate-700"
                />
              </div>
            )}

            <div>
              <label htmlFor="message" className="block text-sm font-medium text-slate-700 mb-1.5">
                {t.contactPage.messageLabel}
              </label>
              <Textarea
                id="message"
                name="message"
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder={t.contactPage.messagePlaceholder}
                required
                className="w-full border-slate-300"
                rows={5}
              />
            </div>

            <LgpdConsentCheckbox
              id="contact-lgpd"
              checked={lgpdAccepted}
              onChange={setLgpdAccepted}
            />

            <Button
              type="submit"
              className="w-full min-h-[48px] bg-[#0B1528] hover:bg-primary text-white text-sm font-medium rounded-md tracking-[0.02em]"
            >
              <WhatsAppIcon className="w-[18px] h-[18px] mr-2 text-[#E8D8BA]" />
              {t.contactPage.submit}
            </Button>
          </form>
        </div>

        {/* Contact Information */}
        <aside className="lg:col-span-5 space-y-6">
          <div className="bg-slate-50 p-6 sm:p-7 rounded-xl border border-slate-200">
            <h2 className="font-display text-xl font-medium text-[#0B1528] mb-5">
              {t.contactPage.channelsTitle}
            </h2>
            <div className="space-y-4">
              <div className="flex items-start gap-3">
                <WhatsAppIcon className="w-5 h-5 text-[#0B1528] mt-0.5 shrink-0" />
                <div>
                  <h3 className="text-sm font-medium text-slate-900">WhatsApp</h3>
                  <a
                    href={buildWhatsAppUrl(t.nav.conciergeWhatsapp, "Site - Página Contato")}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm text-slate-700 hover:text-primary transition-colors tabular-nums"
                  >
                    {PHONE_DISPLAY}
                  </a>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Phone className="w-5 h-5 text-[#0B1528] mt-0.5 shrink-0" strokeWidth={1.5} aria-hidden="true" />
                <div>
                  <h3 className="text-sm font-medium text-slate-900">{t.contactPage.phoneLabel}</h3>
                  <a
                    href={PHONE_HREF}
                    className="text-sm text-slate-700 hover:text-primary transition-colors tabular-nums"
                  >
                    {PHONE_DISPLAY}
                  </a>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Mail className="w-5 h-5 text-[#0B1528] mt-0.5 shrink-0" strokeWidth={1.5} aria-hidden="true" />
                <div>
                  <h3 className="text-sm font-medium text-slate-900">{t.contactPage.emailLabel}</h3>
                  <a
                    href={`mailto:${CONTACT_EMAIL}`}
                    className="text-sm text-slate-700 hover:text-primary transition-colors break-all"
                  >
                    {CONTACT_EMAIL}
                  </a>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-[#0B1528] mt-0.5 shrink-0" strokeWidth={1.5} aria-hidden="true" />
                <div>
                  <h3 className="text-sm font-medium text-slate-900">{t.contactPage.addressLabel}</h3>
                  <p className="text-sm text-slate-700">
                    94 Burrows Rd, London NW10 5SH, UK
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-white p-6 sm:p-7 rounded-xl border border-slate-200">
            <h2 className="font-display text-xl font-medium text-[#0B1528] mb-4">
              {t.contactPage.hoursTitle}
            </h2>
            <dl className="divide-y divide-slate-100 text-sm">
              <div className="flex justify-between py-2.5">
                <dt className="text-slate-600">{t.contactPage.monFri}</dt>
                <dd className="text-slate-900 font-medium tabular-nums">09:00 - 18:00</dd>
              </div>
              <div className="flex justify-between py-2.5">
                <dt className="text-slate-600">{t.contactPage.saturday}</dt>
                <dd className="text-slate-900 font-medium tabular-nums">10:00 - 16:00</dd>
              </div>
              <div className="flex justify-between py-2.5">
                <dt className="text-slate-600">{t.contactPage.sunday}</dt>
                <dd className="text-slate-900 font-medium">{t.contactPage.byAppointment}</dd>
              </div>
            </dl>
          </div>
        </aside>
      </div>
    </div>
  )
}

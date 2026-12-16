"use client"

import { use, useState, useEffect, type FormEvent } from "react"
import Link from "next/link"
import Image from "next/image"
import { notFound } from "next/navigation"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { Skeleton } from "@/components/ui/skeleton"
import { getTourBySlug } from "@/services/tour-service"
import type { TouristAttraction } from "@/types/tourist-attraction"
import { WhatsAppIcon } from "@/components/icons/whatsapp-icon"
import { LgpdConsentCheckbox } from "@/components/lgpd-consent-checkbox"
import { useLanguage } from "@/components/language-provider"
import { buildWhatsAppUrl } from "@/lib/contact"
import {
  ArrowLeft,
  Clock,
  Users,
  CalendarCheck,
  CheckCircle2,
  AlertCircle,
} from "lucide-react"

interface PageProps {
  params: Promise<{
    slug: string
  }>
}

const WHATSAPP_NUMBER = "447753144044"

const copyByLocale = {
  pt: {
    back: "Voltar ao roteiro",
    kicker: "Reserva Privativa",
    title: "Confirmar roteiro",
    subtitle:
      "Preencha os dados da sua viagem. Ao enviar, abrimos uma conversa no WhatsApp com o resumo completo pronto para nossa equipe em Londres.",
    name: "Nome completo",
    namePlaceholder: "Seu nome completo",
    email: "E-mail",
    emailPlaceholder: "seu.email@exemplo.com",
    phone: "WhatsApp com DDI",
    phonePlaceholder: "+55 11 98765-4321",
    date: "Data desejada",
    passengers: "Passageiros",
    passengerSingular: "passageiro",
    passengerPlural: "passageiros",
    luggage: "Malas",
    noLuggage: "Sem malas",
    luggageSingular: "mala",
    luggagePlural: "malas",
    hotel: "Hotel ou endereço de embarque em Londres",
    hotelPlaceholder: "Nome do hotel ou endereço",
    notes: "Observações ou preferências (opcional)",
    notesPlaceholder: "Horário preferido, crianças, paradas especiais ou número de voo...",
    submit: "Enviar reserva",
    sending: "Preparando reserva...",
    summaryLabel: "Resumo do roteiro",
    vehicleNote: "Valor por veículo (até 8 passageiros)",
    reassurance1: "Motorista brasileiro particular em veículo executivo",
    reassurance2: "Cancelamento gratuito até 24h antes do passeio",
    reassurance3: "Confirmação direta com nosso concierge em Londres",
    successTitle: "Resumo enviado para o WhatsApp",
    successBody:
      "Sua solicitação foi registrada e preparada no WhatsApp. Se a janela não abriu automaticamente, clique no botão abaixo.",
    openWhatsappAgain: "Abrir conversa no WhatsApp",
    requiredError: "Preencha os campos obrigatórios para continuar.",
  },
  en: {
    back: "Back to itinerary",
    kicker: "Private Reservation",
    title: "Confirm your itinerary",
    subtitle:
      "Complete your trip details below. Upon submitting, WhatsApp opens directly with your full summary ready for our London concierge.",
    name: "Full name",
    namePlaceholder: "Your full name",
    email: "Email",
    emailPlaceholder: "your.email@example.com",
    phone: "WhatsApp with country code",
    phonePlaceholder: "+44 7700 900123",
    date: "Preferred date",
    passengers: "Passengers",
    passengerSingular: "passenger",
    passengerPlural: "passengers",
    luggage: "Luggage",
    noLuggage: "No luggage",
    luggageSingular: "bag",
    luggagePlural: "bags",
    hotel: "Hotel or pick-up address in London",
    hotelPlaceholder: "Hotel name or London address",
    notes: "Notes or preferences (optional)",
    notesPlaceholder: "Preferred pick-up time, child seats, special stops, or flight number...",
    submit: "Send booking",
    sending: "Preparing booking...",
    summaryLabel: "Itinerary summary",
    vehicleNote: "Price per vehicle (up to 8 passengers)",
    reassurance1: "Dedicated private chauffeur in an executive vehicle",
    reassurance2: "Free cancellation up to 24 hours before the tour",
    reassurance3: "Direct confirmation with our London concierge",
    successTitle: "Summary sent to WhatsApp",
    successBody:
      "Your request has been logged and prepared in WhatsApp. If the window did not open automatically, use the button below.",
    openWhatsappAgain: "Open WhatsApp conversation",
    requiredError: "Please fill in all required fields to continue.",
  },
  es: {
    back: "Volver a la ruta",
    kicker: "Reserva Privada",
    title: "Confirmar ruta",
    subtitle:
      "Completa los datos de tu viaje. Al enviar, se abre WhatsApp con el resumen completo listo para nuestro concierge en Londres.",
    name: "Nombre completo",
    namePlaceholder: "Tu nombre completo",
    email: "Correo electrónico",
    emailPlaceholder: "tu.correo@ejemplo.com",
    phone: "WhatsApp con código de país",
    phonePlaceholder: "+34 612 345 678",
    date: "Fecha deseada",
    passengers: "Pasajeros",
    passengerSingular: "pasajero",
    passengerPlural: "pasajeros",
    luggage: "Maletas",
    noLuggage: "Sin maletas",
    luggageSingular: "maleta",
    luggagePlural: "maletas",
    hotel: "Hotel o dirección de recogida en Londres",
    hotelPlaceholder: "Nombre del hotel o dirección",
    notes: "Notas o preferencias (opcional)",
    notesPlaceholder: "Hora preferida, niños, paradas especiales o número de vuelo...",
    submit: "Enviar reserva",
    sending: "Preparando reserva...",
    summaryLabel: "Resumen de la ruta",
    vehicleNote: "Tarifa por vehículo (hasta 8 pasajeros)",
    reassurance1: "Chofer privado en vehículo ejecutivo",
    reassurance2: "Cancelación gratuita hasta 24 horas antes del tour",
    reassurance3: "Confirmación directa con nuestro concierge en Londres",
    successTitle: "Resumen enviado a WhatsApp",
    successBody:
      "Tu solicitud fue registrada y preparada en WhatsApp. Si la ventana no se abrió automáticamente, haz clic abajo.",
    openWhatsappAgain: "Abrir conversación en WhatsApp",
    requiredError: "Completa los campos obligatorios para continuar.",
  },
} as const

export default function CheckoutPage({ params }: PageProps) {
  const { slug } = use(params)
  const { locale, t } = useLanguage()
  const copy = copyByLocale[locale]

  const [tour, setTour] = useState<TouristAttraction | null>(null)
  const [isLoading, setIsLoading] = useState(true)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [errorMsg, setErrorMsg] = useState<string | null>(null)
  const [whatsappUrl, setWhatsappUrl] = useState<string | null>(null)

  const [name, setName] = useState("")
  const [email, setEmail] = useState("")
  const [phone, setPhone] = useState("")
  const [date, setDate] = useState("")
  const [passengers, setPassengers] = useState("2")
  const [luggage, setLuggage] = useState("0")
  const [hotel, setHotel] = useState("")
  const [notes, setNotes] = useState("")
  const [lgpdAccepted, setLgpdAccepted] = useState(false)

  const minDate = new Date().toISOString().split("T")[0]

  useEffect(() => {
    const loadTour = async () => {
      try {
        const tourData = await getTourBySlug(slug)
        if (tourData) {
          setTour(tourData)
        } else {
          notFound()
        }
      } catch (error) {
        console.error("Erro ao carregar tour:", error)
        notFound()
      } finally {
        setIsLoading(false)
      }
    }
    loadTour()
  }, [slug])

  if (isLoading) {
    return (
      <div className="container-custom py-12 lg:py-16">
        <Skeleton className="h-5 w-36 mb-8" />
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          <div className="lg:col-span-7 space-y-4">
            <Skeleton className="h-10 w-2/3" />
            <Skeleton className="h-[460px] w-full rounded-xl" />
          </div>
          <div className="lg:col-span-5">
            <Skeleton className="h-[420px] w-full rounded-xl" />
          </div>
        </div>
      </div>
    )
  }

  if (!tour) {
    return notFound()
  }

  const buildBookingWhatsappUrl = () => {
    const lines = [
      `*${copy.kicker} - ${tour.name}*`,
      ``,
      `• Roteiro: ${tour.name}`,
      `• Duração: ${tour.duration}`,
      `• Tarifa: £${tour.price}`,
      `• Data: ${date}`,
      `• Passageiros: ${passengers}`,
      Number(luggage) > 0 ? `• Malas: ${luggage}` : null,
      `• Hotel / Embarque: ${hotel}`,
      notes.trim() ? `• Observações: ${notes.trim()}` : null,
      ``,
      `*Dados do passageiro:*`,
      `• Nome: ${name}`,
      `• E-mail: ${email}`,
      `• WhatsApp: ${phone}`,
    ].filter(Boolean)

    return buildWhatsAppUrl(lines.join("\n"), `Site - Reserva do Tour (${tour.name})`)
  }

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault()
    setErrorMsg(null)

    if (!name.trim() || !email.trim() || !phone.trim() || !date || !hotel.trim()) {
      setErrorMsg(copy.requiredError)
      return
    }

    setIsSubmitting(true)
    const targetUrl = buildBookingWhatsappUrl()
    setWhatsappUrl(targetUrl)

    // Abre o WhatsApp imediatamente no gesto do usuário (evita bloqueio de popup em iOS/Safari)
    window.open(targetUrl, "_blank", "noopener,noreferrer")

    // Registra a solicitação em segundo plano no Neon Postgres
    try {
      await fetch("/api/bookings/create", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          tour_id: tour.id,
          tour_name: tour.name,
          customer_name: name.trim(),
          customer_email: email.trim(),
          customer_phone: phone.trim(),
          tour_date: date,
          passengers: parseInt(passengers, 10) || 1,
          luggage: parseInt(luggage, 10) || 0,
          hotel: hotel.trim(),
          flight_number: notes.trim() || null,
          total_price: tour.price,
          status: "whatsapp_sent",
        }),
      })
    } catch (err) {
      console.error("Falha silenciosa ao registrar reserva no banco:", err)
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <div className="container-custom py-10 lg:py-16">
      <div className="mb-8">
        <Link
          href={`/tour/${tour.slug || slug}`}
          className="inline-flex items-center gap-2 min-h-[44px] text-sm font-medium text-slate-600 hover:text-[#0B1528] transition-colors"
        >
          <ArrowLeft className="w-4 h-4" strokeWidth={1.5} aria-hidden="true" />
          {copy.back}
        </Link>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
        {/* Form Column */}
        <div className="lg:col-span-7">
          <div className="mb-8">
            <p className="editorial-kicker mb-2">{copy.kicker}</p>
            <h1 className="font-display text-3xl sm:text-5xl font-medium text-[#0B1528] mb-3">
              {copy.title}
            </h1>
            <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
              {copy.subtitle}
            </p>
          </div>

          <div className="bg-white rounded-xl border border-slate-200 p-6 sm:p-8">
            {errorMsg && (
              <div
                role="alert"
                className="mb-6 flex items-start gap-3 p-4 rounded-lg border border-red-200 bg-red-50 text-red-800 text-sm"
              >
                <AlertCircle className="w-5 h-5 shrink-0 mt-0.5" strokeWidth={1.5} aria-hidden="true" />
                <span>{errorMsg}</span>
              </div>
            )}

            {whatsappUrl && (
              <div
                role="status"
                className="mb-6 p-5 rounded-lg border border-emerald-200 bg-emerald-50/70 space-y-3"
              >
                <div className="flex items-start gap-3 text-emerald-950">
                  <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" strokeWidth={1.5} aria-hidden="true" />
                  <div>
                    <p className="font-medium text-sm">{copy.successTitle}</p>
                    <p className="text-xs text-emerald-900/80 mt-1 leading-relaxed">
                      {copy.successBody}
                    </p>
                  </div>
                </div>
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 min-h-[44px] px-4 py-2 rounded-md bg-[#0B1528] text-white text-xs font-medium hover:bg-primary transition-colors"
                >
                  <WhatsAppIcon className="w-4 h-4 text-[#E8D8BA]" />
                  {copy.openWhatsappAgain}
                </a>
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-5">
              <div>
                <label htmlFor="booking-name" className="block text-sm font-medium text-slate-700 mb-1.5">
                  {copy.name}
                </label>
                <Input
                  id="booking-name"
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder={copy.namePlaceholder}
                  required
                  className="w-full min-h-[44px] border-slate-300"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="booking-email" className="block text-sm font-medium text-slate-700 mb-1.5">
                    {copy.email}
                  </label>
                  <Input
                    id="booking-email"
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder={copy.emailPlaceholder}
                    required
                    className="w-full min-h-[44px] border-slate-300"
                  />
                </div>
                <div>
                  <label htmlFor="booking-phone" className="block text-sm font-medium text-slate-700 mb-1.5">
                    {copy.phone}
                  </label>
                  <Input
                    id="booking-phone"
                    type="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder={copy.phonePlaceholder}
                    required
                    className="w-full min-h-[44px] border-slate-300 tabular-nums"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div>
                  <label htmlFor="booking-date" className="block text-sm font-medium text-slate-700 mb-1.5">
                    {copy.date}
                  </label>
                  <Input
                    id="booking-date"
                    type="date"
                    min={minDate}
                    value={date}
                    onChange={(e) => setDate(e.target.value)}
                    required
                    className="w-full min-h-[44px] border-slate-300 tabular-nums"
                  />
                </div>
                <div>
                  <label htmlFor="booking-passengers" className="block text-sm font-medium text-slate-700 mb-1.5">
                    {copy.passengers}
                  </label>
                  <Select value={passengers} onValueChange={setPassengers}>
                    <SelectTrigger
                      id="booking-passengers"
                      className="w-full min-h-[44px] border-slate-300 bg-white tabular-nums"
                    >
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent className="bg-white">
                      {[1, 2, 3, 4, 5, 6, 7, 8].map((n) => (
                        <SelectItem key={n} value={String(n)}>
                          {n} {n === 1 ? copy.passengerSingular : copy.passengerPlural}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
                <div>
                  <label htmlFor="booking-luggage" className="block text-sm font-medium text-slate-700 mb-1.5">
                    {copy.luggage}
                  </label>
                  <Select value={luggage} onValueChange={setLuggage}>
                    <SelectTrigger
                      id="booking-luggage"
                      className="w-full min-h-[44px] border-slate-300 bg-white tabular-nums"
                    >
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent className="bg-white">
                      <SelectItem value="0">{copy.noLuggage}</SelectItem>
                      {[1, 2, 3, 4, 5, 6, 7, 8, 9].map((n) => (
                        <SelectItem key={n} value={String(n)}>
                          {n} {n === 1 ? copy.luggageSingular : copy.luggagePlural}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <div>
                <label htmlFor="booking-hotel" className="block text-sm font-medium text-slate-700 mb-1.5">
                  {copy.hotel}
                </label>
                <Input
                  id="booking-hotel"
                  type="text"
                  value={hotel}
                  onChange={(e) => setHotel(e.target.value)}
                  placeholder={copy.hotelPlaceholder}
                  required
                  className="w-full min-h-[44px] border-slate-300"
                />
              </div>

              <div>
                <label htmlFor="booking-notes" className="block text-sm font-medium text-slate-700 mb-1.5">
                  {copy.notes}
                </label>
                <Textarea
                  id="booking-notes"
                  rows={3}
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder={copy.notesPlaceholder}
                  className="w-full border-slate-300"
                />
              </div>

              <LgpdConsentCheckbox
                id="booking-lgpd"
                checked={lgpdAccepted}
                onChange={setLgpdAccepted}
              />

              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full inline-flex items-center justify-center gap-2.5 min-h-[50px] px-6 py-3 rounded-md bg-[#0B1528] text-white text-sm font-medium tracking-[0.02em] hover:bg-primary active:scale-[0.99] transition-all disabled:opacity-60"
              >
                <WhatsAppIcon className="w-[18px] h-[18px] text-[#E8D8BA]" />
                {isSubmitting ? copy.sending : copy.submit}
              </button>
            </form>
          </div>
        </div>

        {/* Sticky Tour Summary Column */}
        <aside className="lg:col-span-5">
          <div className="sticky top-24 bg-[#F8F9FB] rounded-xl border border-slate-200 overflow-hidden">
            {tour.image && (
              <div className="relative aspect-[16/10] bg-slate-200">
                <Image
                  src={tour.image}
                  alt={tour.name}
                  fill
                  sizes="(max-width: 1024px) 100vw, 40vw"
                  className="object-cover"
                />
              </div>
            )}

            <div className="p-6 sm:p-7 space-y-5">
              <div>
                <p className="editorial-kicker mb-1.5">{copy.summaryLabel}</p>
                <h2 className="font-display text-2xl font-medium text-[#0B1528]">
                  {tour.name}
                </h2>
              </div>

              <div className="flex flex-wrap gap-x-5 gap-y-2 text-xs text-slate-600 pb-5 border-b border-slate-200">
                <span className="inline-flex items-center gap-1.5 tabular-nums">
                  <Clock className="w-3.5 h-3.5 text-slate-400" strokeWidth={1.5} aria-hidden="true" />
                  {tour.duration}
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <Users className="w-3.5 h-3.5 text-slate-400" strokeWidth={1.5} aria-hidden="true" />
                  {t.tourDetail.capacityValue}
                </span>
              </div>

              <div className="flex items-baseline justify-between gap-4">
                <span className="text-xs text-slate-600">{copy.vehicleNote}</span>
                <span className="font-sans text-2xl font-semibold text-[#0B1528] tabular-nums">
                  £{tour.price}
                </span>
              </div>

              <ul className="pt-5 border-t border-slate-200 space-y-2.5 text-xs text-slate-600">
                <li className="flex items-start gap-2">
                  <CalendarCheck className="w-4 h-4 text-[#8E6F3E] shrink-0 mt-0.5" strokeWidth={1.5} aria-hidden="true" />
                  <span>{copy.reassurance1}</span>
                </li>
                <li className="flex items-start gap-2">
                  <CalendarCheck className="w-4 h-4 text-[#8E6F3E] shrink-0 mt-0.5" strokeWidth={1.5} aria-hidden="true" />
                  <span>{copy.reassurance2}</span>
                </li>
                <li className="flex items-start gap-2">
                  <CalendarCheck className="w-4 h-4 text-[#8E6F3E] shrink-0 mt-0.5" strokeWidth={1.5} aria-hidden="true" />
                  <span>{copy.reassurance3}</span>
                </li>
              </ul>
            </div>
          </div>
        </aside>
      </div>
    </div>
  )
}

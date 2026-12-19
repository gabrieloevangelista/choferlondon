"use client"

import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Button } from "@/components/ui/button"
import { Plane, Calendar, Users, Luggage, CreditCard, AlertCircle } from "lucide-react"
import { WhatsAppIcon } from "@/components/icons/whatsapp-icon"
import { LgpdConsentCheckbox } from "@/components/lgpd-consent-checkbox"
import { useLanguage } from "@/components/language-provider"
import { buildWhatsAppUrl } from "@/lib/contact"
import { useState, type FormEvent } from "react"
import { loadStripe } from "@stripe/stripe-js"
import { Elements } from "@stripe/react-stripe-js"
import { StripePaymentForm } from "@/components/stripe-payment-form"
import { cn } from "@/lib/utils"

const stripePromise = loadStripe(process.env.NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY || "")

const airports = [
  { value: "heathrow", label: "Heathrow (LHR)", price: 180 },
  { value: "gatwick", label: "Gatwick (LGW)", price: 160 },
  { value: "stansted", label: "Stansted (STN)", price: 180 },
  { value: "luton", label: "Luton (LTN)", price: 150 },
  { value: "city", label: "London City (LCY)", price: 150 },
]

export default function Transfer() {
  const { locale, t } = useLanguage()
  const unitLabels =
    locale === "en"
      ? { p1: "passenger", pN: "passengers", l0: "No luggage", l1: "bag", lN: "bags" }
      : locale === "es"
        ? { p1: "pasajero", pN: "pasajeros", l0: "Sin maletas", l1: "maleta", lN: "maletas" }
        : { p1: "passageiro", pN: "passageiros", l0: "Sem malas", l1: "mala", lN: "malas" }
  const [name, setName] = useState("")
  const [email, setEmail] = useState("")
  const [airport, setAirport] = useState("")
  const [flightNumber, setFlightNumber] = useState("")
  const [hotel, setHotel] = useState("")
  const [date, setDate] = useState("")
  const [passengers, setPassengers] = useState("1")
  const [luggage, setLuggage] = useState("1")
  const [whatsapp, setWhatsapp] = useState("")

  const [paymentMethod, setPaymentMethod] = useState<"whatsapp" | "stripe">("whatsapp")
  const [showPaymentForm, setShowPaymentForm] = useState(false)
  const [clientSecret, setClientSecret] = useState<string | null>(null)
  const [isProcessing, setIsProcessing] = useState(false)
  const [lgpdAccepted, setLgpdAccepted] = useState(false)
  const [formError, setFormError] = useState<string | null>(null)

  const selectedAirportData = airports.find((a) => a.value === airport)
  const transferPrice = selectedAirportData?.price || 150

  const handleStripePayment = async (e: FormEvent) => {
    e.preventDefault()
    setFormError(null)

    if (!airport) {
      setFormError(t.transferPage.selectAirportPaymentError)
      return
    }

    setIsProcessing(true)
    try {
      const paymentIntentData = {
        amount: transferPrice * 100,
        currency: "gbp",
        email,
        metadata: {
          service_type: "transfer",
          customer_name: name,
          customer_email: email,
          customer_phone: whatsapp,
          airport,
          flight_number: flightNumber,
          hotel,
          transfer_date: date,
          passengers,
          luggage,
        },
      }

      const response = await fetch("/api/stripe/create-payment-intent", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(paymentIntentData),
      })

      if (!response.ok) {
        throw new Error("Payment intent failed")
      }

      const data = await response.json()
      setClientSecret(data.clientSecret)
      setShowPaymentForm(true)
    } catch (error) {
      console.error("Erro no pagamento:", error)
      setFormError(t.transferPage.paymentInitError)
    } finally {
      setIsProcessing(false)
    }
  }

  const handleWhatsAppSubmit = (e: FormEvent) => {
    e.preventDefault()
    setFormError(null)

    if (!airport) {
      setFormError(t.transferPage.selectAirportWhatsappError)
      return
    }

    const phoneNumber = "447753144044"
    const selectedAirport = selectedAirportData?.label || airport

    let messageText = `${t.transferPage.title}\n\n`
    messageText += `${t.transferPage.nameLabel}: ${name}\n`
    messageText += `${t.transferPage.emailLabel}: ${email}\n`
    messageText += `${t.transferPage.airportLabel}: ${selectedAirport}\n`
    messageText += `${t.transferPage.flightLabel}: ${flightNumber}\n`
    messageText += `${t.transferPage.hotelLabel}: ${hotel}\n`
    messageText += `${t.transferPage.dateLabel}: ${date}\n`
    messageText += `${t.transferPage.passengersLabel}: ${passengers}\n`
    messageText += `${t.transferPage.luggageLabel}: ${luggage}\n`
    messageText += `WhatsApp: ${whatsapp}\n`
    messageText += `£${transferPrice}\n`

    const whatsappUrl = buildWhatsAppUrl(messageText, `Site - Transfer (${selectedAirport})`)
    window.open(whatsappUrl, "_blank", "noopener,noreferrer")
  }

  const handlePaymentSuccess = () => {
    window.location.href = `/transfer/success?service=transfer&price=${transferPrice}`
  }

  const handlePaymentError = (errorMessage: string) => {
    setFormError(`${t.transferPage.paymentErrorPrefix} ${errorMessage}`)
  }

  return (
    <div className="container-custom py-12 lg:py-16">
      <div className="max-w-2xl mb-12">
        <p className="editorial-kicker mb-2.5">{t.transferPage.kicker}</p>
        <h1 className="font-display text-3xl sm:text-5xl font-medium text-[#0B1528] mb-3.5">
          {t.transferPage.title}
        </h1>
        <p className="text-slate-600 text-base leading-relaxed">
          {t.transferPage.subtitle}
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
        {/* Transfer Form */}
        <div className="lg:col-span-8">
          <div className="bg-white p-6 sm:p-8 rounded-xl border border-slate-200">
            {formError && (
              <div
                role="alert"
                className="mb-6 flex items-start gap-3 p-4 rounded-lg border border-red-200 bg-red-50 text-red-800 text-sm"
              >
                <AlertCircle className="w-5 h-5 shrink-0 mt-0.5" aria-hidden="true" />
                <span>{formError}</span>
              </div>
            )}

            {!showPaymentForm ? (
              <form
                className="space-y-6"
                onSubmit={paymentMethod === "stripe" ? handleStripePayment : handleWhatsAppSubmit}
              >
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="name" className="block text-sm font-medium text-slate-700 mb-1.5">
                      {t.transferPage.nameLabel}
                    </label>
                    <Input
                      type="text"
                      id="name"
                      name="name"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder={t.transferPage.namePlaceholder}
                      required
                      className="w-full min-h-[44px] border-slate-300"
                    />
                  </div>
                  <div>
                    <label htmlFor="email" className="block text-sm font-medium text-slate-700 mb-1.5">
                      {t.transferPage.emailLabel}
                    </label>
                    <Input
                      type="email"
                      id="email"
                      name="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder={t.transferPage.emailPlaceholder}
                      required
                      className="w-full min-h-[44px] border-slate-300"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="airport" className="block text-sm font-medium text-slate-700 mb-1.5">
                      {t.transferPage.airportLabel}
                    </label>
                    <Select name="airport" value={airport} onValueChange={setAirport} required>
                      <SelectTrigger
                        id="airport"
                        className="w-full min-h-[44px] border-slate-300 bg-white"
                      >
                        <SelectValue placeholder={t.transferPage.airportPlaceholder} />
                      </SelectTrigger>
                      <SelectContent className="bg-white">
                        {airports.map((item) => (
                          <SelectItem key={item.value} value={item.value}>
                            {item.label} (£{item.price})
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                  <div>
                    <label htmlFor="flightNumber" className="block text-sm font-medium text-slate-700 mb-1.5">
                      {t.transferPage.flightLabel}
                    </label>
                    <Input
                      type="text"
                      id="flightNumber"
                      name="flightNumber"
                      value={flightNumber}
                      onChange={(e) => setFlightNumber(e.target.value)}
                      placeholder={t.transferPage.flightPlaceholder}
                      required
                      className="w-full min-h-[44px] border-slate-300"
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="hotel" className="block text-sm font-medium text-slate-700 mb-1.5">
                    {t.transferPage.hotelLabel}
                  </label>
                  <Input
                    type="text"
                    id="hotel"
                    name="hotel"
                    value={hotel}
                    onChange={(e) => setHotel(e.target.value)}
                    placeholder={t.transferPage.hotelPlaceholder}
                    required
                    className="w-full min-h-[44px] border-slate-300"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <div>
                    <label htmlFor="date" className="block text-sm font-medium text-slate-700 mb-1.5">
                      {t.transferPage.dateLabel}
                    </label>
                    <Input
                      type="date"
                      id="date"
                      name="date"
                      value={date}
                      onChange={(e) => setDate(e.target.value)}
                      required
                      className="w-full min-h-[44px] border-slate-300"
                    />
                  </div>
                  <div>
                    <label htmlFor="passengers" className="block text-sm font-medium text-slate-700 mb-1.5">
                      {t.transferPage.passengersLabel}
                    </label>
                    <Select name="passengers" value={passengers} onValueChange={setPassengers}>
                      <SelectTrigger
                        id="passengers"
                        className="w-full min-h-[44px] border-slate-300 bg-white tabular-nums"
                      >
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent className="bg-white">
                        {[1, 2, 3, 4, 5, 6, 7, 8].map((n) => (
                          <SelectItem key={n} value={String(n)}>
                            {n} {n === 1 ? unitLabels.p1 : unitLabels.pN}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                  <div>
                    <label htmlFor="luggage" className="block text-sm font-medium text-slate-700 mb-1.5">
                      {t.transferPage.luggageLabel}
                    </label>
                    <Select name="luggage" value={luggage} onValueChange={setLuggage}>
                      <SelectTrigger
                        id="luggage"
                        className="w-full min-h-[44px] border-slate-300 bg-white tabular-nums"
                      >
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent className="bg-white">
                        <SelectItem value="0">{unitLabels.l0}</SelectItem>
                        {[1, 2, 3, 4, 5, 6, 7, 8, 9].map((n) => (
                          <SelectItem key={n} value={String(n)}>
                            {n} {n === 1 ? unitLabels.l1 : unitLabels.lN}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                <div>
                  <label htmlFor="whatsapp" className="block text-sm font-medium text-slate-700 mb-1.5">
                    {t.transferPage.whatsappLabel}
                  </label>
                  <Input
                    type="tel"
                    id="whatsapp"
                    name="whatsapp"
                    value={whatsapp}
                    onChange={(e) => setWhatsapp(e.target.value)}
                    placeholder={t.transferPage.whatsappPlaceholder}
                    required
                    className="w-full min-h-[44px] border-slate-300 tabular-nums"
                  />
                </div>

                {/* Price Summary */}
                <div className="bg-slate-50 p-5 rounded-lg border border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                  <div>
                    <p className="text-sm font-medium text-slate-900">{t.transferPage.priceTitle}</p>
                    <p className="text-xs text-slate-600 mt-0.5">
                      {selectedAirportData
                        ? `${t.transferPage.priceFixedFor} ${selectedAirportData.label}`
                        : t.transferPage.priceSelectHint}
                    </p>
                  </div>
                  <p className="font-sans text-xl sm:text-2xl font-semibold text-[#0B1528] tabular-nums">
                    {selectedAirportData ? `£${transferPrice}` : t.transferPage.priceFrom}
                  </p>
                </div>

                {/* Payment Method Selection */}
                <fieldset className="space-y-3">
                  <legend className="text-sm font-semibold text-slate-900">
                    {t.transferPage.methodLegend}
                  </legend>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <button
                      type="button"
                      aria-pressed={paymentMethod === "whatsapp"}
                      onClick={() => setPaymentMethod("whatsapp")}
                      className={cn(
                        "text-left p-4 rounded-lg border transition-colors flex items-start gap-3 min-h-[72px]",
                        paymentMethod === "whatsapp"
                          ? "border-primary bg-blue-50/70"
                          : "border-slate-200 bg-white hover:border-slate-300",
                      )}
                    >
                      <WhatsAppIcon className="w-5 h-5 text-[#0B1528] mt-0.5 shrink-0" />
                      <div>
                        <span className="block text-sm font-semibold text-slate-900">
                          {t.transferPage.methodWhatsappTitle}
                        </span>
                        <span className="block text-xs text-slate-600 mt-0.5">
                          {t.transferPage.methodWhatsappDesc}
                        </span>
                      </div>
                    </button>

                    <button
                      type="button"
                      aria-pressed={paymentMethod === "stripe"}
                      onClick={() => setPaymentMethod("stripe")}
                      className={cn(
                        "text-left p-4 rounded-lg border transition-colors flex items-start gap-3 min-h-[72px]",
                        paymentMethod === "stripe"
                          ? "border-primary bg-blue-50/70"
                          : "border-slate-200 bg-white hover:border-slate-300",
                      )}
                    >
                      <CreditCard
                        className="w-5 h-5 text-primary mt-0.5 shrink-0"
                        strokeWidth={1.5}
                        aria-hidden="true"
                      />
                      <div>
                        <span className="block text-sm font-semibold text-slate-900">
                          {t.transferPage.methodStripeTitle}
                        </span>
                        <span className="block text-xs text-slate-600 mt-0.5">
                          {t.transferPage.methodStripeDesc}
                        </span>
                      </div>
                    </button>
                  </div>
                </fieldset>

                <LgpdConsentCheckbox
                  id="transfer-lgpd"
                  checked={lgpdAccepted}
                  onChange={setLgpdAccepted}
                />

                <Button
                  type="submit"
                  disabled={isProcessing}
                  className={cn(
                    "w-full min-h-[48px] text-sm font-medium rounded-md tracking-[0.02em]",
                    paymentMethod === "whatsapp"
                      ? "bg-[#0B1528] hover:bg-primary text-white"
                      : "bg-primary hover:bg-blue-800 text-white",
                  )}
                >
                  {isProcessing ? (
                    t.transferPage.processing
                  ) : paymentMethod === "whatsapp" ? (
                    <>
                      <WhatsAppIcon className="mr-2 h-5 w-5 text-[#E8D8BA]" />
                      {t.transferPage.submitWhatsapp}
                    </>
                  ) : (
                    <>
                      <CreditCard className="mr-2 h-5 w-5" strokeWidth={1.5} aria-hidden="true" />
                      {t.transferPage.submitStripe} (£{transferPrice})
                    </>
                  )}
                </Button>
              </form>
            ) : (
              <div className="space-y-6">
                <div>
                  <h2 className="font-display text-2xl font-medium text-[#0B1528] mb-1">
                    {t.transferPage.paymentHeading}
                  </h2>
                  <p className="text-sm text-slate-600">
                    {selectedAirportData?.label} · Total:{" "}
                    <strong className="tabular-nums">£{transferPrice}</strong>
                  </p>
                </div>

                {clientSecret && (
                  <Elements
                    stripe={stripePromise}
                    options={{
                      clientSecret,
                      appearance: {
                        theme: "stripe",
                        variables: {
                          colorPrimary: "#1e40af",
                        },
                      },
                    }}
                  >
                    <StripePaymentForm
                      clientSecret={clientSecret}
                      total={transferPrice}
                      onSuccess={handlePaymentSuccess}
                      onError={handlePaymentError}
                    />
                  </Elements>
                )}

                <Button
                  type="button"
                  onClick={() => setShowPaymentForm(false)}
                  variant="outline"
                  className="w-full min-h-[44px]"
                >
                  {t.transferPage.backToForm}
                </Button>
              </div>
            )}
          </div>
        </div>

        {/* Sidebar Info */}
        <aside className="lg:col-span-4 space-y-6">
          <div className="cl-glass-card bg-[#0B1528] text-white p-6 sm:p-7">
            <div className="flex items-center gap-2.5 mb-5 pb-3.5 border-b border-[#B08D57]/35">
              <Plane className="h-5 w-5 text-[#D4B483]" strokeWidth={1.5} aria-hidden="true" />
              <h2 className="font-display text-xl font-medium text-white">
                {t.transferPage.faresTitle}
              </h2>
            </div>

            <ul className="divide-y divide-white/15">
              {airports.map((item) => (
                <li
                  key={item.value}
                  className="flex items-center justify-between py-2.5 text-sm"
                >
                  <span className="text-slate-100">{item.label}</span>
                  <span className="font-semibold text-[#E5C99B] tabular-nums">
                    £{item.price}
                  </span>
                </li>
              ))}
            </ul>

            <p className="mt-4 pt-4 border-t border-white/15 text-xs text-[#E2D4BC]/90 leading-relaxed">
              {t.transferPage.faresNote}
            </p>
          </div>

          <div className="bg-white p-6 rounded-xl border border-slate-200 space-y-4">
            <h2 className="font-display text-xl font-medium text-[#0B1528]">
              {t.transferPage.vehicleTitle}
            </h2>

            <div className="flex items-start gap-3">
              <Users className="w-4 h-4 text-primary mt-1 shrink-0" strokeWidth={1.5} aria-hidden="true" />
              <div>
                <h3 className="text-sm font-medium text-slate-900">{t.transferPage.capacityTitle}</h3>
                <p className="text-xs text-slate-600">{t.transferPage.capacityDesc}</p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <Luggage className="w-4 h-4 text-primary mt-1 shrink-0" strokeWidth={1.5} aria-hidden="true" />
              <div>
                <h3 className="text-sm font-medium text-slate-900">{t.transferPage.luggageTitle}</h3>
                <p className="text-xs text-slate-600">{t.transferPage.luggageDesc}</p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <Calendar className="w-4 h-4 text-primary mt-1 shrink-0" strokeWidth={1.5} aria-hidden="true" />
              <div>
                <h3 className="text-sm font-medium text-slate-900">{t.transferPage.operationTitle}</h3>
                <p className="text-xs text-slate-600">{t.transferPage.operationDesc}</p>
              </div>
            </div>
          </div>
        </aside>
      </div>
    </div>
  )
}

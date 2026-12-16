"use client"

import Link from "next/link"
import { useLanguage } from "./language-provider"

interface LgpdConsentCheckboxProps {
  id: string
  checked: boolean
  onChange: (checked: boolean) => void
}

const copyByLocale = {
  pt: {
    prefix: "Concordo com o tratamento dos meus dados pessoais para fins de atendimento e reserva, conforme a ",
    privacy: "Política de Privacidade",
    and: " e os ",
    terms: "Termos de Uso",
    suffix: " (LGPD).",
  },
  en: {
    prefix: "I agree to the processing of my personal data for concierge and booking purposes in accordance with the ",
    privacy: "Privacy Policy",
    and: " and ",
    terms: "Terms of Use",
    suffix: " (GDPR / LGPD).",
  },
  es: {
    prefix: "Acepto el tratamiento de mis datos personales para atención y reserva conforme a la ",
    privacy: "Política de Privacidad",
    and: " y los ",
    terms: "Términos de Uso",
    suffix: " (LGPD / GDPR).",
  },
} as const

export function LgpdConsentCheckbox({
  id,
  checked,
  onChange,
}: LgpdConsentCheckboxProps) {
  const { locale } = useLanguage()
  const copy = copyByLocale[locale]

  return (
    <div className="flex items-start gap-3 pt-1">
      <input
        id={id}
        type="checkbox"
        required
        checked={checked}
        onChange={(e) => onChange(e.target.checked)}
        className="mt-1 h-4 w-4 rounded border-slate-300 text-[#0B1528] focus:ring-primary shrink-0"
      />
      <label
        htmlFor={id}
        className="text-xs text-slate-600 leading-relaxed cursor-pointer"
      >
        {copy.prefix}
        <Link
          href="/legal/politica-de-privacidade"
          target="_blank"
          className="text-[#0B1528] font-medium underline underline-offset-2 hover:text-primary"
        >
          {copy.privacy}
        </Link>
        {copy.and}
        <Link
          href="/legal/termos-de-uso"
          target="_blank"
          className="text-[#0B1528] font-medium underline underline-offset-2 hover:text-primary"
        >
          {copy.terms}
        </Link>
        {copy.suffix}
      </label>
    </div>
  )
}

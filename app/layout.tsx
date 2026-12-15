import type React from "react"
import type { Metadata } from "next"
import { Cormorant_Garamond, DM_Sans } from "next/font/google"
import { siteConfig } from "../lib/site-config"
import "./globals.css"
import { LayoutWrapper } from "../components/layout-wrapper"
import { Analytics } from "@vercel/analytics/next"

const dmSans = DM_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
  variable: "--font-sans",
})

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
  display: "swap",
  variable: "--font-display",
})

export const metadata: Metadata = {
  title: "Chofer em Londres | Motorista Particular Brasileiro e Concierge Privativo",
  description:
    "Serviço exclusivo de chauffeur brasileiro em Londres. Transfers privativos de aeroporto e roteiros sob medida para até 8 passageiros.",
  icons: {
    icon: "/LogoMain.png",
  },
  metadataBase: new URL(siteConfig.url),
  alternates: {
    canonical: "/",
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html
      lang="pt-BR"
      className={`${dmSans.variable} ${cormorant.variable}`}
      suppressHydrationWarning
    >
      <body className="font-sans antialiased bg-white text-slate-900" suppressHydrationWarning>
        <LayoutWrapper>{children}</LayoutWrapper>
        <Analytics />
      </body>
    </html>
  )
}

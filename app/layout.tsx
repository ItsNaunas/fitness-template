import type { Metadata } from "next"
import { Archivo } from "next/font/google"
import "./globals.css"
import { env } from "@/lib/env"
import NavbarDemo from "@/components/resizable-navbar-demo"
import Footer4Col from "@/components/footer"

const archivo = Archivo({ 
  subsets: ["latin"],
  weight: ["400"],
  variable: "--font-archivo"
})

export const metadata: Metadata = {
  title: env.NEXT_PUBLIC_SITE_NAME || "Landing Page",
  description: "Convert visitors into leads with our proven framework",
  robots: "index, follow",
  viewport: "width=device-width, initial-scale=1",
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" suppressHydrationWarning className="dark">
      <body className={archivo.className}>
        <NavbarDemo />
        {children}
        <Footer4Col />
      </body>
    </html>
  )
}


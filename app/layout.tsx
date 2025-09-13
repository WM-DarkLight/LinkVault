import type React from "react"
import "./globals.css"
import type { Metadata } from "next"
import { Inter } from "next/font/google"

const inter = Inter({ subsets: ["latin"], display: "swap" })

export const metadata: Metadata = {
  title: "LinkVault | Your Personal Link Encyclopedia",
  description:
    "Store, organize, and access all your important links in one beautiful place. Your personal link encyclopedia with categories, search, and offline storage.",
  generator: "v0.app",
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className={inter.className}>
      <head></head>
      <body>
        <div className="min-h-screen bg-black text-white">{children}</div>
      </body>
    </html>
  )
}

"use client"

import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Menu, LinkIcon, Search, Plus, Grid, Bookmark } from "lucide-react"
import { useState } from "react"

export function SiteHeader() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  const links = [
    { href: "/", label: "All Links", icon: Grid },
    { href: "#search", label: "Search", icon: Search },
    { href: "#categories", label: "Categories", icon: Bookmark },
    { href: "#add", label: "Add Link", icon: Plus },
  ]

  return (
    <header className="sticky top-0 z-50 p-4">
      <div className="container mx-auto max-w-6xl">
        <div className="flex h-14 items-center justify-between px-6 liquid-glass-header rounded-full">
          {/* Brand Logo */}
          <Link href="/" className="flex items-center gap-1.5">
            <LinkIcon className="h-5 w-5 text-lime-300" />
            <span className="font-semibold tracking-wide text-white">LinkVault</span>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden items-center gap-6 text-sm text-gray-300 md:flex">
            {links.map((l) => (
              <Link
                key={l.href}
                href={l.href}
                className="hover:text-lime-300 transition-colors flex items-center gap-2"
              >
                <l.icon className="h-4 w-4" />
                {l.label}
              </Link>
            ))}
          </nav>

          {/* Desktop CTA */}
          <div className="hidden md:flex">
            <Button
              className="bg-lime-400 text-black font-medium rounded-lg px-6 py-2.5
                         hover:bg-lime-300 hover:shadow-md hover:scale-[1.02]
                         transition-all"
              onClick={() => {
                const addSection = document.getElementById("add-link-section")
                addSection?.scrollIntoView({ behavior: "smooth" })
              }}
            >
              <Plus className="h-4 w-4 mr-2" />
              Add Link
            </Button>
          </div>

          <div className="md:hidden">
            <Button
              variant="outline"
              size="icon"
              className="border-gray-700 bg-gray-900/80 text-gray-200 hover:bg-gray-800"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            >
              <Menu className="h-5 w-5" />
              <span className="sr-only">Open menu</span>
            </Button>

            {/* Mobile Menu Dropdown */}
            {mobileMenuOpen && (
              <div className="absolute top-16 right-4 w-64 liquid-glass border border-gray-800 rounded-lg p-4 z-50">
                <nav className="flex flex-col gap-2">
                  {links.map((l) => (
                    <Link
                      key={l.href}
                      href={l.href}
                      className="flex items-center gap-3 px-3 py-2 hover:bg-gray-900 hover:text-lime-300 transition-colors rounded-lg"
                      onClick={() => setMobileMenuOpen(false)}
                    >
                      <l.icon className="h-4 w-4" />
                      <span className="text-sm">{l.label}</span>
                    </Link>
                  ))}
                </nav>

                <div className="mt-4 pt-4 border-t border-gray-800">
                  <Button
                    className="w-full bg-lime-400 text-black font-medium rounded-lg px-6 py-2.5
                               hover:bg-lime-300 hover:shadow-md hover:scale-[1.02]
                               transition-all"
                    onClick={() => {
                      const addSection = document.getElementById("add-link-section")
                      addSection?.scrollIntoView({ behavior: "smooth" })
                      setMobileMenuOpen(false)
                    }}
                  >
                    <Plus className="h-4 w-4 mr-2" />
                    Add Link
                  </Button>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </header>
  )
}

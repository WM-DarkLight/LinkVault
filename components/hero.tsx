"use client"

import type React from "react"

import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Search, LinkIcon, Plus, Grid } from "lucide-react"
import { useState } from "react"

interface HeroProps {
  onSearch: (query: string) => void
  onAddLink: () => void
  totalLinks: number
}

export function Hero({ onSearch, onAddLink, totalLinks }: HeroProps) {
  const [searchQuery, setSearchQuery] = useState("")

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault()
    onSearch(searchQuery)
  }

  return (
    <section className="relative isolate overflow-hidden">
      <div className="container mx-auto px-4">
        <div className="flex flex-col items-center justify-center py-14 sm:py-20">
          <div className="mb-5 flex items-center gap-2">
            <LinkIcon className="h-8 w-8 text-lime-300" />
            <p className="text-sm uppercase tracking-[0.25em] text-lime-300/80">LinkVault</p>
          </div>

          <h1 className="mt-3 text-center text-4xl font-extrabold tracking-tight sm:text-5xl md:text-6xl">
            <span className="block">YOUR PERSONAL</span>
            <span className="block text-lime-300 drop-shadow-[0_0_20px_rgba(132,204,22,0.35)]">LINK ENCYCLOPEDIA</span>
            <span className="block">ORGANIZED & ACCESSIBLE</span>
          </h1>

          <p className="mt-6 text-center text-lg text-gray-300 max-w-2xl">
            Store, organize, and access all your important links in one beautiful place. No more lost bookmarks or
            forgotten URLs.
          </p>

          {/* Search Bar */}
          <form onSubmit={handleSearch} className="mt-8 w-full max-w-md">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
              <Input
                type="text"
                placeholder="Search your links..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10 pr-4 py-3 w-full bg-gray-900/50 border-gray-700 text-white placeholder-gray-400 rounded-lg focus:ring-2 focus:ring-lime-300 focus:border-transparent"
              />
            </div>
          </form>

          {/* Action Buttons */}
          <div className="mt-6 flex gap-4">
            <Button
              onClick={onAddLink}
              className="bg-lime-400 text-black font-medium rounded-lg px-6 py-3
                         hover:bg-lime-300 hover:shadow-md hover:scale-[1.02]
                         transition-all flex items-center gap-2"
            >
              <Plus className="h-5 w-5" />
              Add New Link
            </Button>

            <Button
              variant="outline"
              className="border-gray-700 bg-gray-900/50 text-gray-200 hover:bg-gray-800 rounded-lg px-6 py-3 flex items-center gap-2"
              onClick={() => {
                const linksSection = document.getElementById("links-section")
                linksSection?.scrollIntoView({ behavior: "smooth" })
              }}
            >
              <Grid className="h-5 w-5" />
              View All ({totalLinks})
            </Button>
          </div>

          {/* Stats */}
          <div className="mt-10 grid grid-cols-1 sm:grid-cols-3 gap-6 w-full max-w-2xl">
            <div className="text-center glass-border-subtle rounded-lg p-4">
              <div className="text-2xl font-bold text-lime-300">{totalLinks}</div>
              <div className="text-sm text-gray-400">Total Links</div>
            </div>
            <div className="text-center glass-border-subtle rounded-lg p-4">
              <div className="text-2xl font-bold text-lime-300">∞</div>
              <div className="text-sm text-gray-400">Categories</div>
            </div>
            <div className="text-center glass-border-subtle rounded-lg p-4">
              <div className="text-2xl font-bold text-lime-300">100%</div>
              <div className="text-sm text-gray-400">Private</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

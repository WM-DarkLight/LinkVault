"use client"

import type { LinkItem } from "@/lib/indexeddb"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { ExternalLink, Edit, Trash2, Copy, Globe } from "lucide-react"
import { useState } from "react"

interface LinkCardProps {
  link: LinkItem
  onEdit: (link: LinkItem) => void
  onDelete: (id: string) => void
  categoryColor?: string
}

export function LinkCard({ link, onEdit, onDelete, categoryColor = "#3b82f6" }: LinkCardProps) {
  const [copied, setCopied] = useState(false)

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(link.url)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch (err) {
      console.error("Failed to copy:", err)
    }
  }

  const getFaviconUrl = (url: string) => {
    try {
      const domain = new URL(url).hostname
      return `https://www.google.com/s2/favicons?domain=${domain}&sz=32`
    } catch {
      return null
    }
  }

  const formatDate = (date: Date) => {
    return new Intl.DateTimeFormat("en-US", {
      month: "short",
      day: "numeric",
      year: "numeric",
    }).format(date)
  }

  return (
    <div className="glass-border rounded-lg p-4 hover:glass-border-enhanced transition-all duration-200 group">
      <div className="flex items-start justify-between mb-3">
        <div className="flex items-center gap-3 flex-1 min-w-0">
          {link.favicon || getFaviconUrl(link.url) ? (
            <img
              src={link.favicon || getFaviconUrl(link.url)!}
              alt=""
              className="w-6 h-6 rounded flex-shrink-0"
              onError={(e) => {
                const target = e.target as HTMLImageElement
                target.style.display = "none"
                target.nextElementSibling?.classList.remove("hidden")
              }}
            />
          ) : null}
          <Globe className="w-6 h-6 text-gray-400 flex-shrink-0 hidden" />

          <div className="min-w-0 flex-1">
            <h3 className="font-semibold text-white truncate group-hover:text-lime-300 transition-colors">
              {link.title}
            </h3>
            <p className="text-sm text-gray-400 truncate">{link.url}</p>
          </div>
        </div>

        <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
          <Button size="sm" variant="ghost" onClick={handleCopy} className="h-8 w-8 p-0 hover:bg-gray-800">
            <Copy className="h-4 w-4" />
          </Button>
          <Button size="sm" variant="ghost" onClick={() => onEdit(link)} className="h-8 w-8 p-0 hover:bg-gray-800">
            <Edit className="h-4 w-4" />
          </Button>
          <Button
            size="sm"
            variant="ghost"
            onClick={() => onDelete(link.id)}
            className="h-8 w-8 p-0 hover:bg-red-900/50 hover:text-red-400"
          >
            <Trash2 className="h-4 w-4" />
          </Button>
        </div>
      </div>

      {link.description && <p className="text-sm text-gray-300 mb-3 line-clamp-2">{link.description}</p>}

      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2 flex-wrap">
          <Badge
            variant="secondary"
            className="text-xs"
            style={{ backgroundColor: `${categoryColor}20`, color: categoryColor, borderColor: `${categoryColor}40` }}
          >
            {link.category}
          </Badge>
          {link.tags.slice(0, 2).map((tag, index) => (
            <Badge key={index} variant="outline" className="text-xs border-gray-600 text-gray-300">
              {tag}
            </Badge>
          ))}
          {link.tags.length > 2 && (
            <Badge variant="outline" className="text-xs border-gray-600 text-gray-400">
              +{link.tags.length - 2}
            </Badge>
          )}
        </div>

        <div className="flex items-center gap-2">
          <span className="text-xs text-gray-500">{formatDate(link.createdAt)}</span>
          <Button
            size="sm"
            variant="ghost"
            onClick={() => window.open(link.url, "_blank")}
            className="h-8 w-8 p-0 hover:bg-lime-900/20 hover:text-lime-300"
          >
            <ExternalLink className="h-4 w-4" />
          </Button>
        </div>
      </div>

      {copied && (
        <div className="absolute top-2 right-2 bg-green-600 text-white text-xs px-2 py-1 rounded">Copied!</div>
      )}
    </div>
  )
}

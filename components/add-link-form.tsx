"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Badge } from "@/components/ui/badge"
import type { LinkItem, Category } from "@/lib/indexeddb"
import { Plus, X, LinkIcon } from "lucide-react"

interface AddLinkFormProps {
  categories: Category[]
  onSubmit: (linkData: Omit<LinkItem, "id" | "createdAt" | "updatedAt">) => void
  onCancel: () => void
  editingLink?: LinkItem | null
}

export function AddLinkForm({ categories, onSubmit, onCancel, editingLink }: AddLinkFormProps) {
  const [formData, setFormData] = useState({
    title: editingLink?.title || "",
    url: editingLink?.url || "",
    description: editingLink?.description || "",
    category: editingLink?.category || "",
    tags: editingLink?.tags || [],
  })
  const [newTag, setNewTag] = useState("")
  const [loading, setLoading] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!formData.title || !formData.url || !formData.category) return

    setLoading(true)
    try {
      // Auto-fetch title if not provided
      let title = formData.title
      if (!title.trim() && formData.url) {
        try {
          // In a real app, you'd want to use a CORS proxy or backend service
          title = new URL(formData.url).hostname
        } catch {
          title = formData.url
        }
      }

      await onSubmit({
        title: title.trim(),
        url: formData.url.trim(),
        description: formData.description.trim(),
        category: formData.category,
        tags: formData.tags,
      })

      // Reset form if not editing
      if (!editingLink) {
        setFormData({
          title: "",
          url: "",
          description: "",
          category: "",
          tags: [],
        })
      }
    } catch (error) {
      console.error("Error saving link:", error)
    } finally {
      setLoading(false)
    }
  }

  const addTag = () => {
    if (newTag.trim() && !formData.tags.includes(newTag.trim())) {
      setFormData((prev) => ({
        ...prev,
        tags: [...prev.tags, newTag.trim()],
      }))
      setNewTag("")
    }
  }

  const removeTag = (tagToRemove: string) => {
    setFormData((prev) => ({
      ...prev,
      tags: prev.tags.filter((tag) => tag !== tagToRemove),
    }))
  }

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === "Enter") {
      e.preventDefault()
      addTag()
    }
  }

  return (
    <div className="glass-border rounded-lg p-6 max-w-2xl mx-auto">
      <div className="flex items-center gap-2 mb-6">
        <LinkIcon className="h-6 w-6 text-lime-300" />
        <h2 className="text-xl font-semibold text-white">{editingLink ? "Edit Link" : "Add New Link"}</h2>
      </div>

      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="block text-sm font-medium text-gray-300 mb-2">URL *</label>
          <Input
            type="url"
            value={formData.url}
            onChange={(e) => setFormData((prev) => ({ ...prev, url: e.target.value }))}
            placeholder="https://example.com"
            className="bg-gray-900/50 border-gray-700 text-white placeholder-gray-400"
            required
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-300 mb-2">Title *</label>
          <Input
            type="text"
            value={formData.title}
            onChange={(e) => setFormData((prev) => ({ ...prev, title: e.target.value }))}
            placeholder="Link title"
            className="bg-gray-900/50 border-gray-700 text-white placeholder-gray-400"
            required
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-300 mb-2">Description</label>
          <Textarea
            value={formData.description}
            onChange={(e) => setFormData((prev) => ({ ...prev, description: e.target.value }))}
            placeholder="Optional description..."
            className="bg-gray-900/50 border-gray-700 text-white placeholder-gray-400 resize-none"
            rows={3}
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-300 mb-2">Category *</label>
          <Select
            value={formData.category}
            onValueChange={(value) => setFormData((prev) => ({ ...prev, category: value }))}
          >
            <SelectTrigger className="bg-gray-900/50 border-gray-700 text-white">
              <SelectValue placeholder="Select a category" />
            </SelectTrigger>
            <SelectContent className="bg-gray-900 border-gray-700">
              {categories.map((category) => (
                <SelectItem key={category.id} value={category.name} className="text-white hover:bg-gray-800">
                  <div className="flex items-center gap-2">
                    <div className="w-3 h-3 rounded-full" style={{ backgroundColor: category.color }} />
                    {category.name}
                  </div>
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-300 mb-2">Tags</label>
          <div className="flex gap-2 mb-2">
            <Input
              type="text"
              value={newTag}
              onChange={(e) => setNewTag(e.target.value)}
              onKeyPress={handleKeyPress}
              placeholder="Add a tag..."
              className="bg-gray-900/50 border-gray-700 text-white placeholder-gray-400 flex-1"
            />
            <Button
              type="button"
              onClick={addTag}
              variant="outline"
              className="border-gray-700 hover:bg-gray-800 bg-transparent"
            >
              <Plus className="h-4 w-4" />
            </Button>
          </div>
          <div className="flex flex-wrap gap-2">
            {formData.tags.map((tag, index) => (
              <Badge key={index} variant="secondary" className="flex items-center gap-1">
                {tag}
                <button type="button" onClick={() => removeTag(tag)} className="ml-1 hover:text-red-400">
                  <X className="h-3 w-3" />
                </button>
              </Badge>
            ))}
          </div>
        </div>

        <div className="flex gap-3 pt-4">
          <Button
            type="submit"
            disabled={loading || !formData.title || !formData.url || !formData.category}
            className="bg-lime-400 text-black font-medium hover:bg-lime-300 flex-1"
          >
            {loading ? "Saving..." : editingLink ? "Update Link" : "Add Link"}
          </Button>
          <Button
            type="button"
            variant="outline"
            onClick={onCancel}
            className="border-gray-700 hover:bg-gray-800 bg-transparent"
          >
            Cancel
          </Button>
        </div>
      </form>
    </div>
  )
}

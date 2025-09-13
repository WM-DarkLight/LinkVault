"use client"

import { SiteHeader } from "@/components/site-header"
import { Hero } from "@/components/hero"
import { LinkCard } from "@/components/link-card"
import { AddLinkForm } from "@/components/add-link-form"
import { CategoryManager } from "@/components/category-manager"
import { useLinks } from "@/hooks/use-links"
import { useState, useMemo } from "react"
import type { LinkItem } from "@/lib/indexeddb"
import { Button } from "@/components/ui/button"
import { Loader2, Grid, List } from "lucide-react"

export default function Page() {
  const {
    links,
    categories,
    loading,
    error,
    addLink,
    updateLink,
    deleteLink,
    addCategory,
    updateCategory,
    deleteCategory,
  } = useLinks()
  const [searchQuery, setSearchQuery] = useState("")
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null)
  const [showAddForm, setShowAddForm] = useState(false)
  const [editingLink, setEditingLink] = useState<LinkItem | null>(null)
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid")

  const filteredLinks = useMemo(() => {
    let filtered = links

    if (searchQuery) {
      const query = searchQuery.toLowerCase()
      filtered = filtered.filter(
        (link) =>
          link.title.toLowerCase().includes(query) ||
          link.url.toLowerCase().includes(query) ||
          link.description?.toLowerCase().includes(query) ||
          link.tags.some((tag) => tag.toLowerCase().includes(query)),
      )
    }

    if (selectedCategory) {
      filtered = filtered.filter((link) => link.category === selectedCategory)
    }

    return filtered
  }, [links, searchQuery, selectedCategory])

  const handleAddLink = async (linkData: Omit<LinkItem, "id" | "createdAt" | "updatedAt">) => {
    if (editingLink) {
      await updateLink(editingLink.id, linkData)
      setEditingLink(null)
    } else {
      await addLink(linkData)
    }
    setShowAddForm(false)
  }

  const handleEditLink = (link: LinkItem) => {
    setEditingLink(link)
    setShowAddForm(true)
  }

  const handleDeleteLink = async (id: string) => {
    if (confirm("Are you sure you want to delete this link?")) {
      await deleteLink(id)
    }
  }

  const getCategoryColor = (categoryName: string) => {
    const category = categories.find((cat) => cat.name === categoryName)
    return category?.color || "#3b82f6"
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-black flex items-center justify-center">
        <div className="text-center">
          <Loader2 className="h-8 w-8 animate-spin text-lime-300 mx-auto mb-4" />
          <p className="text-gray-300">Loading your links...</p>
        </div>
      </div>
    )
  }

  if (error) {
    return (
      <div className="min-h-screen bg-black flex items-center justify-center">
        <div className="text-center">
          <p className="text-red-400 mb-4">Error: {error}</p>
          <Button onClick={() => window.location.reload()}>Retry</Button>
        </div>
      </div>
    )
  }

  return (
    <main className="min-h-screen bg-black text-white">
      <SiteHeader />

      <Hero onSearch={setSearchQuery} onAddLink={() => setShowAddForm(true)} totalLinks={links.length} />

      {/* Add/Edit Link Form */}
      {showAddForm && (
        <section id="add-link-section" className="py-12">
          <div className="container mx-auto px-4">
            <AddLinkForm
              categories={categories}
              onSubmit={handleAddLink}
              onCancel={() => {
                setShowAddForm(false)
                setEditingLink(null)
              }}
              editingLink={editingLink}
            />
          </div>
        </section>
      )}

      {/* Categories Filter */}
      <section className="py-8">
        <div className="container mx-auto px-4">
          <div className="flex flex-wrap items-center gap-3 justify-center mb-4">
            <Button
              variant={selectedCategory === null ? "default" : "outline"}
              onClick={() => setSelectedCategory(null)}
              className={
                selectedCategory === null ? "bg-lime-400 text-black" : "border-gray-700 hover:bg-gray-800 text-white"
              }
            >
              All ({links.length})
            </Button>
            {categories.map((category) => {
              const count = links.filter((link) => link.category === category.name).length
              return (
                <Button
                  key={category.id}
                  variant={selectedCategory === category.name ? "default" : "outline"}
                  onClick={() => setSelectedCategory(selectedCategory === category.name ? null : category.name)}
                  className={
                    selectedCategory === category.name
                      ? "bg-lime-400 text-black"
                      : "border-gray-700 hover:bg-gray-800 text-white bg-gray-900/50"
                  }
                >
                  <div className="w-3 h-3 rounded-full mr-2" style={{ backgroundColor: category.color }} />
                  {category.name} ({count})
                </Button>
              )
            })}
          </div>

          {/* Category Manager */}
          <div className="flex justify-center">
            <CategoryManager
              categories={categories}
              onAddCategory={addCategory}
              onUpdateCategory={updateCategory}
              onDeleteCategory={deleteCategory}
            />
          </div>
        </div>
      </section>

      {/* Links Section */}
      <section id="links-section" className="py-12">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between mb-8">
            <div>
              <h2 className="text-2xl font-bold text-white mb-2">
                {selectedCategory ? `${selectedCategory} Links` : "All Links"}
              </h2>
              <p className="text-gray-400">
                {filteredLinks.length} {filteredLinks.length === 1 ? "link" : "links"}
                {searchQuery && ` matching "${searchQuery}"`}
              </p>
            </div>

            <div className="flex items-center gap-2">
              <Button
                variant={viewMode === "grid" ? "default" : "outline"}
                size="sm"
                onClick={() => setViewMode("grid")}
                className={viewMode === "grid" ? "bg-lime-400 text-black" : "border-gray-700 hover:bg-gray-800"}
              >
                <Grid className="h-4 w-4" />
              </Button>
              <Button
                variant={viewMode === "list" ? "default" : "outline"}
                size="sm"
                onClick={() => setViewMode("list")}
                className={viewMode === "list" ? "bg-lime-400 text-black" : "border-gray-700 hover:bg-gray-800"}
              >
                <List className="h-4 w-4" />
              </Button>
            </div>
          </div>

          {filteredLinks.length === 0 ? (
            <div className="text-center py-12">
              <p className="text-gray-400 mb-4">
                {searchQuery || selectedCategory
                  ? "No links found matching your criteria."
                  : "No links yet. Add your first link!"}
              </p>
              {!searchQuery && !selectedCategory && (
                <Button
                  onClick={() => setShowAddForm(true)}
                  className="bg-lime-400 text-black font-medium hover:bg-lime-300"
                >
                  Add Your First Link
                </Button>
              )}
            </div>
          ) : (
            <div className={viewMode === "grid" ? "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6" : "space-y-4"}>
              {filteredLinks.map((link) => (
                <LinkCard
                  key={link.id}
                  link={link}
                  onEdit={handleEditLink}
                  onDelete={handleDeleteLink}
                  categoryColor={getCategoryColor(link.category)}
                />
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Footer */}
      <footer className="py-8 border-t border-gray-800">
        <div className="container mx-auto px-4 text-center">
          <p className="text-gray-400">
            LinkVault - Your personal link encyclopedia. All data stored locally in your browser.
          </p>
        </div>
      </footer>
    </main>
  )
}

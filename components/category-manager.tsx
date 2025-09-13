"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog"
import type { Category } from "@/lib/indexeddb"
import { Plus, Settings, Trash2, Edit2, Check, X } from "lucide-react"

interface CategoryManagerProps {
  categories: Category[]
  onAddCategory: (categoryData: Omit<Category, "id">) => void
  onDeleteCategory?: (categoryId: string) => void
  onUpdateCategory?: (categoryId: string, updates: Partial<Category>) => void
}

const PRESET_COLORS = [
  "#3b82f6", // blue
  "#ef4444", // red
  "#10b981", // emerald
  "#f59e0b", // amber
  "#8b5cf6", // violet
  "#ec4899", // pink
  "#06b6d4", // cyan
  "#84cc16", // lime
  "#f97316", // orange
  "#6366f1", // indigo
]

export function CategoryManager({
  categories,
  onAddCategory,
  onDeleteCategory,
  onUpdateCategory,
}: CategoryManagerProps) {
  const [isOpen, setIsOpen] = useState(false)
  const [newCategoryName, setNewCategoryName] = useState("")
  const [selectedColor, setSelectedColor] = useState(PRESET_COLORS[0])
  const [editingCategory, setEditingCategory] = useState<string | null>(null)
  const [editName, setEditName] = useState("")

  const handleAddCategory = () => {
    if (!newCategoryName.trim()) return

    onAddCategory({
      name: newCategoryName.trim(),
      color: selectedColor,
    })

    setNewCategoryName("")
    setSelectedColor(PRESET_COLORS[0])
  }

  const handleEditCategory = (category: Category) => {
    setEditingCategory(category.id)
    setEditName(category.name)
  }

  const handleSaveEdit = (categoryId: string) => {
    if (!editName.trim() || !onUpdateCategory) return

    onUpdateCategory(categoryId, { name: editName.trim() })
    setEditingCategory(null)
    setEditName("")
  }

  const handleCancelEdit = () => {
    setEditingCategory(null)
    setEditName("")
  }

  const handleDeleteCategory = (categoryId: string) => {
    if (!onDeleteCategory) return
    if (
      confirm("Are you sure you want to delete this category? Links in this category will need to be recategorized.")
    ) {
      onDeleteCategory(categoryId)
    }
  }

  return (
    <Dialog open={isOpen} onOpenChange={setIsOpen}>
      <DialogTrigger asChild>
        <Button variant="outline" size="sm" className="border-gray-700 hover:bg-gray-800 bg-transparent text-gray-300">
          <Settings className="h-4 w-4 mr-2" />
          Manage Categories
        </Button>
      </DialogTrigger>
      <DialogContent className="bg-gray-900 border-gray-700 text-white max-w-md">
        <DialogHeader>
          <DialogTitle className="text-lime-300">Manage Categories</DialogTitle>
        </DialogHeader>

        <div className="space-y-4">
          {/* Add New Category */}
          <div className="space-y-3">
            <h3 className="text-sm font-medium text-gray-300">Add New Category</h3>
            <div className="space-y-2">
              <Input
                value={newCategoryName}
                onChange={(e) => setNewCategoryName(e.target.value)}
                placeholder="Category name"
                className="bg-gray-800 border-gray-600 text-white"
                onKeyPress={(e) => e.key === "Enter" && handleAddCategory()}
              />

              <div className="flex flex-wrap gap-2">
                {PRESET_COLORS.map((color) => (
                  <button
                    key={color}
                    type="button"
                    onClick={() => setSelectedColor(color)}
                    className={`w-6 h-6 rounded-full border-2 ${
                      selectedColor === color ? "border-white" : "border-gray-600"
                    }`}
                    style={{ backgroundColor: color }}
                  />
                ))}
              </div>

              <Button
                onClick={handleAddCategory}
                disabled={!newCategoryName.trim()}
                className="w-full bg-lime-400 text-black hover:bg-lime-300"
              >
                <Plus className="h-4 w-4 mr-2" />
                Add Category
              </Button>
            </div>
          </div>

          {/* Existing Categories */}
          <div className="space-y-3">
            <h3 className="text-sm font-medium text-gray-300">Existing Categories</h3>
            <div className="space-y-2 max-h-48 overflow-y-auto">
              {categories.map((category) => (
                <div
                  key={category.id}
                  className="flex items-center justify-between p-2 rounded-lg bg-gray-800 border border-gray-700"
                >
                  <div className="flex items-center gap-2 flex-1">
                    <div className="w-4 h-4 rounded-full" style={{ backgroundColor: category.color }} />
                    {editingCategory === category.id ? (
                      <Input
                        value={editName}
                        onChange={(e) => setEditName(e.target.value)}
                        className="bg-gray-700 border-gray-600 text-white text-sm h-8"
                        onKeyPress={(e) => {
                          if (e.key === "Enter") handleSaveEdit(category.id)
                          if (e.key === "Escape") handleCancelEdit()
                        }}
                        autoFocus
                      />
                    ) : (
                      <span className="text-white text-sm">{category.name}</span>
                    )}
                  </div>

                  <div className="flex items-center gap-1">
                    {editingCategory === category.id ? (
                      <>
                        <Button
                          size="sm"
                          variant="ghost"
                          onClick={() => handleSaveEdit(category.id)}
                          className="h-8 w-8 p-0 hover:bg-gray-700"
                        >
                          <Check className="h-3 w-3 text-green-400" />
                        </Button>
                        <Button
                          size="sm"
                          variant="ghost"
                          onClick={handleCancelEdit}
                          className="h-8 w-8 p-0 hover:bg-gray-700"
                        >
                          <X className="h-3 w-3 text-red-400" />
                        </Button>
                      </>
                    ) : (
                      <>
                        {onUpdateCategory && (
                          <Button
                            size="sm"
                            variant="ghost"
                            onClick={() => handleEditCategory(category)}
                            className="h-8 w-8 p-0 hover:bg-gray-700"
                          >
                            <Edit2 className="h-3 w-3 text-gray-400" />
                          </Button>
                        )}
                        {onDeleteCategory && (
                          <Button
                            size="sm"
                            variant="ghost"
                            onClick={() => handleDeleteCategory(category.id)}
                            className="h-8 w-8 p-0 hover:bg-gray-700"
                          >
                            <Trash2 className="h-3 w-3 text-red-400" />
                          </Button>
                        )}
                      </>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  )
}

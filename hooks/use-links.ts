"use client"

import { useState, useEffect } from "react"
import { dbManager, type LinkItem, type Category } from "@/lib/indexeddb"

export function useLinks() {
  const [links, setLinks] = useState<LinkItem[]>([])
  const [categories, setCategories] = useState<Category[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    initializeDB()
  }, [])

  const initializeDB = async () => {
    try {
      await dbManager.init()
      await loadData()
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to initialize database")
    } finally {
      setLoading(false)
    }
  }

  const loadData = async () => {
    try {
      const [linksData, categoriesData] = await Promise.all([dbManager.getAllLinks(), dbManager.getAllCategories()])
      setLinks(linksData.sort((a, b) => b.createdAt.getTime() - a.createdAt.getTime()))
      setCategories(categoriesData)
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to load data")
    }
  }

  const addLink = async (linkData: Omit<LinkItem, "id" | "createdAt" | "updatedAt">) => {
    try {
      await dbManager.addLink(linkData)
      await loadData()
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to add link")
    }
  }

  const updateLink = async (id: string, updates: Partial<LinkItem>) => {
    try {
      await dbManager.updateLink(id, updates)
      await loadData()
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to update link")
    }
  }

  const deleteLink = async (id: string) => {
    try {
      await dbManager.deleteLink(id)
      await loadData()
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to delete link")
    }
  }

  const addCategory = async (categoryData: Omit<Category, "id">) => {
    try {
      await dbManager.addCategory(categoryData)
      await loadData()
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to add category")
    }
  }

  const updateCategory = async (id: string, updates: Partial<Category>) => {
    try {
      await dbManager.updateCategory(id, updates)
      await loadData()
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to update category")
    }
  }

  const deleteCategory = async (id: string) => {
    try {
      await dbManager.deleteCategory(id)
      await loadData()
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to delete category")
    }
  }

  const getLinksByCategory = (categoryId: string) => {
    return links.filter((link) => link.category === categoryId)
  }

  const searchLinks = (query: string) => {
    const lowercaseQuery = query.toLowerCase()
    return links.filter(
      (link) =>
        link.title.toLowerCase().includes(lowercaseQuery) ||
        link.url.toLowerCase().includes(lowercaseQuery) ||
        link.description?.toLowerCase().includes(lowercaseQuery) ||
        link.tags.some((tag) => tag.toLowerCase().includes(lowercaseQuery)),
    )
  }

  return {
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
    getLinksByCategory,
    searchLinks,
    refreshData: loadData,
  }
}

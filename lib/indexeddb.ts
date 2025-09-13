// IndexedDB utilities for storing links
export interface LinkItem {
  id: string
  title: string
  url: string
  description?: string
  category: string
  tags: string[]
  favicon?: string
  createdAt: Date
  updatedAt: Date
}

export interface Category {
  id: string
  name: string
  color: string
}

const DB_NAME = "LinkEncyclopedia"
const DB_VERSION = 1
const LINKS_STORE = "links"
const CATEGORIES_STORE = "categories"

class IndexedDBManager {
  private db: IDBDatabase | null = null

  async init(): Promise<void> {
    return new Promise((resolve, reject) => {
      const request = indexedDB.open(DB_NAME, DB_VERSION)

      request.onerror = () => reject(request.error)
      request.onsuccess = () => {
        this.db = request.result
        resolve()
      }

      request.onupgradeneeded = (event) => {
        const db = (event.target as IDBOpenDBRequest).result

        // Create links store
        if (!db.objectStoreNames.contains(LINKS_STORE)) {
          const linksStore = db.createObjectStore(LINKS_STORE, { keyPath: "id" })
          linksStore.createIndex("category", "category", { unique: false })
          linksStore.createIndex("createdAt", "createdAt", { unique: false })
        }

        // Create categories store
        if (!db.objectStoreNames.contains(CATEGORIES_STORE)) {
          const categoriesStore = db.createObjectStore(CATEGORIES_STORE, { keyPath: "id" })

          // Add default categories
          const defaultCategories: Category[] = [
            { id: "1", name: "Work", color: "#3b82f6" },
            { id: "2", name: "Social", color: "#ec4899" },
            { id: "3", name: "Learning", color: "#10b981" },
            { id: "4", name: "Tools", color: "#f59e0b" },
            { id: "5", name: "Entertainment", color: "#8b5cf6" },
          ]

          defaultCategories.forEach((category) => {
            categoriesStore.add(category)
          })
        }
      }
    })
  }

  async addLink(link: Omit<LinkItem, "id" | "createdAt" | "updatedAt">): Promise<string> {
    if (!this.db) throw new Error("Database not initialized")

    const id = crypto.randomUUID()
    const now = new Date()
    const newLink: LinkItem = {
      ...link,
      id,
      createdAt: now,
      updatedAt: now,
    }

    return new Promise((resolve, reject) => {
      const transaction = this.db!.transaction([LINKS_STORE], "readwrite")
      const store = transaction.objectStore(LINKS_STORE)
      const request = store.add(newLink)

      request.onerror = () => reject(request.error)
      request.onsuccess = () => resolve(id)
    })
  }

  async updateLink(id: string, updates: Partial<LinkItem>): Promise<void> {
    if (!this.db) throw new Error("Database not initialized")

    return new Promise((resolve, reject) => {
      const transaction = this.db!.transaction([LINKS_STORE], "readwrite")
      const store = transaction.objectStore(LINKS_STORE)
      const getRequest = store.get(id)

      getRequest.onsuccess = () => {
        const existingLink = getRequest.result
        if (!existingLink) {
          reject(new Error("Link not found"))
          return
        }

        const updatedLink = {
          ...existingLink,
          ...updates,
          updatedAt: new Date(),
        }

        const putRequest = store.put(updatedLink)
        putRequest.onerror = () => reject(putRequest.error)
        putRequest.onsuccess = () => resolve()
      }

      getRequest.onerror = () => reject(getRequest.error)
    })
  }

  async deleteLink(id: string): Promise<void> {
    if (!this.db) throw new Error("Database not initialized")

    return new Promise((resolve, reject) => {
      const transaction = this.db!.transaction([LINKS_STORE], "readwrite")
      const store = transaction.objectStore(LINKS_STORE)
      const request = store.delete(id)

      request.onerror = () => reject(request.error)
      request.onsuccess = () => resolve()
    })
  }

  async getAllLinks(): Promise<LinkItem[]> {
    if (!this.db) throw new Error("Database not initialized")

    return new Promise((resolve, reject) => {
      const transaction = this.db!.transaction([LINKS_STORE], "readonly")
      const store = transaction.objectStore(LINKS_STORE)
      const request = store.getAll()

      request.onerror = () => reject(request.error)
      request.onsuccess = () => resolve(request.result)
    })
  }

  async getLinksByCategory(category: string): Promise<LinkItem[]> {
    if (!this.db) throw new Error("Database not initialized")

    return new Promise((resolve, reject) => {
      const transaction = this.db!.transaction([LINKS_STORE], "readonly")
      const store = transaction.objectStore(LINKS_STORE)
      const index = store.index("category")
      const request = index.getAll(category)

      request.onerror = () => reject(request.error)
      request.onsuccess = () => resolve(request.result)
    })
  }

  async getAllCategories(): Promise<Category[]> {
    if (!this.db) throw new Error("Database not initialized")

    return new Promise((resolve, reject) => {
      const transaction = this.db!.transaction([CATEGORIES_STORE], "readonly")
      const store = transaction.objectStore(CATEGORIES_STORE)
      const request = store.getAll()

      request.onerror = () => reject(request.error)
      request.onsuccess = () => resolve(request.result)
    })
  }

  async addCategory(category: Omit<Category, "id">): Promise<string> {
    if (!this.db) throw new Error("Database not initialized")

    const id = crypto.randomUUID()
    const newCategory: Category = { ...category, id }

    return new Promise((resolve, reject) => {
      const transaction = this.db!.transaction([CATEGORIES_STORE], "readwrite")
      const store = transaction.objectStore(CATEGORIES_STORE)
      const request = store.add(newCategory)

      request.onerror = () => reject(request.error)
      request.onsuccess = () => resolve(id)
    })
  }

  async updateCategory(id: string, updates: Partial<Category>): Promise<void> {
    if (!this.db) throw new Error("Database not initialized")

    return new Promise((resolve, reject) => {
      const transaction = this.db!.transaction([CATEGORIES_STORE], "readwrite")
      const store = transaction.objectStore(CATEGORIES_STORE)
      const getRequest = store.get(id)

      getRequest.onsuccess = () => {
        const existingCategory = getRequest.result
        if (!existingCategory) {
          reject(new Error("Category not found"))
          return
        }

        const updatedCategory = {
          ...existingCategory,
          ...updates,
        }

        const putRequest = store.put(updatedCategory)
        putRequest.onerror = () => reject(putRequest.error)
        putRequest.onsuccess = () => resolve()
      }

      getRequest.onerror = () => reject(getRequest.error)
    })
  }

  async deleteCategory(id: string): Promise<void> {
    if (!this.db) throw new Error("Database not initialized")

    return new Promise((resolve, reject) => {
      const transaction = this.db!.transaction([CATEGORIES_STORE], "readwrite")
      const store = transaction.objectStore(CATEGORIES_STORE)
      const request = store.delete(id)

      request.onerror = () => reject(request.error)
      request.onsuccess = () => resolve()
    })
  }
}

export const dbManager = new IndexedDBManager()

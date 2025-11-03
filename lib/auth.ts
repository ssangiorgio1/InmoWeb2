// Simple authentication utilities using localStorage
import type { User } from "./types"

const STORAGE_KEY = "property_management_user"

// Mock user for demo
const DEMO_USER: User = {
  id: "1",
  email: "admin@propiedades.com",
  name: "Administrador",
  createdAt: new Date().toISOString(),
}

export function login(email: string, password: string): User | null {
  // Simple mock authentication
  if (email === "admin@propiedades.com" && password === "admin123") {
    if (typeof window !== "undefined") {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(DEMO_USER))
    }
    return DEMO_USER
  }
  return null
}

export function logout(): void {
  if (typeof window !== "undefined") {
    localStorage.removeItem(STORAGE_KEY)
  }
}

export function getCurrentUser(): User | null {
  if (typeof window !== "undefined") {
    const stored = localStorage.getItem(STORAGE_KEY)
    if (stored) {
      try {
        return JSON.parse(stored)
      } catch {
        return null
      }
    }
  }
  return null
}

export function isAuthenticated(): boolean {
  return getCurrentUser() !== null
}

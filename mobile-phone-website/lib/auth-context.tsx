"use client"

import { createContext, useContext, useState, useEffect, type ReactNode } from "react"
import type { User } from "./types"

interface AuthContextType {
  user: User | null
  login: (email: string, password: string) => Promise<boolean>
  register: (email: string, password: string, name: string) => Promise<boolean>
  logout: () => void
  addToFavorites: (phoneId: string) => void
  removeFromFavorites: (phoneId: string) => void
  isFavorite: (phoneId: string) => boolean
  addPriceAlert: (phoneId: string, targetPrice: number) => void
  removePriceAlert: (phoneId: string) => void
  isLoading: boolean
}

const AuthContext = createContext<AuthContextType | undefined>(undefined)

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null)
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    // Load user from localStorage on mount
    const savedUser = localStorage.getItem("mobile-phones-user")
    if (savedUser) {
      setUser(JSON.parse(savedUser))
    }
    setIsLoading(false)
  }, [])

  useEffect(() => {
    // Save user to localStorage whenever user changes
    if (user) {
      localStorage.setItem("mobile-phones-user", JSON.stringify(user))
    } else {
      localStorage.removeItem("mobile-phones-user")
    }
  }, [user])

  const login = async (email: string, password: string): Promise<boolean> => {
    setIsLoading(true)

    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 1000))

    // Mock authentication - in real app, this would validate against backend
    if (email && password.length >= 6) {
      const mockUser: User = {
        id: `user-${Date.now()}`,
        email,
        name: email.split("@")[0],
        favorites: [],
        priceAlerts: [],
      }
      setUser(mockUser)
      setIsLoading(false)
      return true
    }

    setIsLoading(false)
    return false
  }

  const register = async (email: string, password: string, name: string): Promise<boolean> => {
    setIsLoading(true)

    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 1000))

    // Mock registration - in real app, this would create user in backend
    if (email && password.length >= 6 && name) {
      const mockUser: User = {
        id: `user-${Date.now()}`,
        email,
        name,
        favorites: [],
        priceAlerts: [],
      }
      setUser(mockUser)
      setIsLoading(false)
      return true
    }

    setIsLoading(false)
    return false
  }

  const logout = () => {
    setUser(null)
  }

  const addToFavorites = (phoneId: string) => {
    if (!user) return

    setUser((prev) =>
      prev
        ? {
            ...prev,
            favorites: [...prev.favorites, phoneId],
          }
        : null,
    )
  }

  const removeFromFavorites = (phoneId: string) => {
    if (!user) return

    setUser((prev) =>
      prev
        ? {
            ...prev,
            favorites: prev.favorites.filter((id) => id !== phoneId),
          }
        : null,
    )
  }

  const isFavorite = (phoneId: string): boolean => {
    return user?.favorites.includes(phoneId) || false
  }

  const addPriceAlert = (phoneId: string, targetPrice: number) => {
    if (!user) return

    setUser((prev) =>
      prev
        ? {
            ...prev,
            priceAlerts: [...prev.priceAlerts, { phoneId, targetPrice }],
          }
        : null,
    )
  }

  const removePriceAlert = (phoneId: string) => {
    if (!user) return

    setUser((prev) =>
      prev
        ? {
            ...prev,
            priceAlerts: prev.priceAlerts.filter((alert) => alert.phoneId !== phoneId),
          }
        : null,
    )
  }

  return (
    <AuthContext.Provider
      value={{
        user,
        login,
        register,
        logout,
        addToFavorites,
        removeFromFavorites,
        isFavorite,
        addPriceAlert,
        removePriceAlert,
        isLoading,
      }}
    >
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  const context = useContext(AuthContext)
  if (context === undefined) {
    throw new Error("useAuth must be used within an AuthProvider")
  }
  return context
}

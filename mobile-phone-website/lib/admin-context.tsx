"use client"

import { createContext, useContext, useState, useEffect, type ReactNode } from "react"
import { useAuth } from "./auth-context"

interface AdminContextType {
  isAdmin: boolean
  checkAdminAccess: () => boolean
}

const AdminContext = createContext<AdminContextType | undefined>(undefined)

// Mock admin emails - in real app, this would be checked against database
const ADMIN_EMAILS = ["admin@mobilephones.com", "demo@admin.com"]

export function AdminProvider({ children }: { children: ReactNode }) {
  const { user } = useAuth()
  const [isAdmin, setIsAdmin] = useState(false)

  useEffect(() => {
    if (user && ADMIN_EMAILS.includes(user.email)) {
      setIsAdmin(true)
    } else {
      setIsAdmin(false)
    }
  }, [user])

  const checkAdminAccess = () => {
    return user ? ADMIN_EMAILS.includes(user.email) : false
  }

  return <AdminContext.Provider value={{ isAdmin, checkAdminAccess }}>{children}</AdminContext.Provider>
}

export function useAdmin() {
  const context = useContext(AdminContext)
  if (context === undefined) {
    throw new Error("useAdmin must be used within an AdminProvider")
  }
  return context
}

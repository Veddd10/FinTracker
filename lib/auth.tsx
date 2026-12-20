"use client"

import type React from "react"
import { createContext, useContext, useEffect, useState } from "react"
import { toast } from "@/components/ui/use-toast"

// User type
export type User = {
  id: string
  name: string
  email: string
  profilePicture?: string
  createdAt: string
  lastLoginAt: string
  preferences: {
    currency: string
    theme: "light" | "dark" | "system"
    notifications: boolean
  }
}

type AuthContextType = {
  user: User | null
  isLoading: boolean
  login: (email: string, password: string) => Promise<boolean>
  register: (name: string, email: string, password: string) => Promise<boolean>
  logout: () => void
  updateUserProfile: (name: string, email: string) => Promise<boolean>
}

const AuthContext = createContext<AuthContextType | undefined>(undefined)

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null)
  const [isLoading, setIsLoading] = useState(true)

  // Load user from storage
  useEffect(() => {
    try {
      const storedUser =
        localStorage.getItem("fintrack_user") ||
        sessionStorage.getItem("fintrack_user")

      if (storedUser) {
        setUser(JSON.parse(storedUser))
      }
    } catch (err) {
      console.error(err)
    } finally {
      setIsLoading(false)
    }
  }, [])

  // ================= REGISTER =================
  const register = async (
    name: string,
    email: string,
    password: string
  ): Promise<boolean> => {
    setIsLoading(true)

    try {
      const res = await fetch("/api/register", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ name, email, password }),
      })

      const data = await res.json()

      if (!res.ok) {
        toast({
          title: "Registration failed",
          description: data.error || "Something went wrong",
          variant: "destructive",
        })
        return false
      }

      const userData = data.user

      setUser(userData)

      localStorage.setItem("fintrack_user", JSON.stringify(userData))
      sessionStorage.setItem("fintrack_user", JSON.stringify(userData))

      toast({
        title: "Account created",
        description: "Welcome to FinTrack!",
      })

      return true
    } catch (error) {
      console.error(error)
      toast({
        title: "Error",
        description: "Registration failed",
        variant: "destructive",
      })
      return false
    } finally {
      setIsLoading(false)
    }
  }

  // ================= LOGIN =================
  const login = async (
    email: string,
    password: string
  ): Promise<boolean> => {
    setIsLoading(true)

    try {
      const res = await fetch("/api/login", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ email, password }),
      })

      const data = await res.json()

      if (!res.ok) {
        toast({
          title: "Login failed",
          description: data.error || "Invalid credentials",
          variant: "destructive",
        })
        return false
      }

      const userData = data.user

      setUser(userData)

      localStorage.setItem("fintrack_user", JSON.stringify(userData))
      sessionStorage.setItem("fintrack_user", JSON.stringify(userData))

      toast({
        title: "Welcome back!",
        description: `Hello ${userData.name}!`,
      })

      return true
    } catch (error) {
      console.error(error)
      toast({
        title: "Error",
        description: "Login failed",
        variant: "destructive",
      })
      return false
    } finally {
      setIsLoading(false)
    }
  }

  // ================= LOGOUT =================
  const logout = () => {
    localStorage.removeItem("fintrack_user")
    sessionStorage.removeItem("fintrack_user")
    setUser(null)

    toast({
      title: "Logged out",
    })
  }

  // ================= UPDATE PROFILE =================
  const updateUserProfile = async (
    name: string,
    email: string
  ): Promise<boolean> => {
    if (!user) return false

    const updatedUser = { ...user, name, email }

    setUser(updatedUser)

    localStorage.setItem("fintrack_user", JSON.stringify(updatedUser))
    sessionStorage.setItem("fintrack_user", JSON.stringify(updatedUser))

    toast({
      title: "Profile updated",
    })

    return true
  }

  return (
    <AuthContext.Provider
      value={{ user, isLoading, login, register, logout, updateUserProfile }}
    >
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  const context = useContext(AuthContext)
  if (!context) {
    throw new Error("useAuth must be used within AuthProvider")
  }
  return context
}
"use client"

import type React from "react"

import { createContext, useContext, useState, useEffect } from "react"
import { useRouter } from "next/navigation"
import { toast } from "@/components/ui/use-toast"

type ClientUser = {
  id: string
  name: string
  email: string
  accountNumber: string
  portfolioId: string
}

type ClientAuthContextType = {
  user: ClientUser | null
  isLoading: boolean
  login: (email: string, password: string) => Promise<boolean>
  logout: () => void
  register: (name: string, email: string, password: string) => Promise<boolean>
}

const ClientAuthContext = createContext<ClientAuthContextType | undefined>(undefined)

export function ClientAuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<ClientUser | null>(null)
  const [isLoading, setIsLoading] = useState(true)
  const router = useRouter()

  useEffect(() => {
    // Initialize demo client users if they don't exist
    const clientUsersKey = "fintrack_client_users"
    if (!localStorage.getItem(clientUsersKey)) {
      const demoClients = [
        {
          id: "client_1",
          name: "John Smith",
          email: "john@example.com",
          password: "password",
          accountNumber: "ACT-10045678",
          portfolioId: "PF-10045678",
          createdAt: new Date().toISOString(),
        },
        {
          id: "client_2",
          name: "Sarah Johnson",
          email: "sarah@example.com",
          password: "password",
          accountNumber: "ACT-20056789",
          portfolioId: "PF-20056789",
          createdAt: new Date().toISOString(),
        },
      ]
      localStorage.setItem(clientUsersKey, JSON.stringify(demoClients))
    }

    // Initialize demo portfolio data if it doesn't exist
    initializeDemoPortfolioData()

    // Check if user is already logged in
    const storedUser = localStorage.getItem("fintrack_client_user")
    if (storedUser) {
      setUser(JSON.parse(storedUser))
    }
    setIsLoading(false)
  }, [])

  const initializeDemoPortfolioData = () => {
    // Portfolio data for client 1
    if (!localStorage.getItem("portfolio_PF-10045678")) {
      const portfolioData = {
        totalValue: 1250000,
        initialInvestment: 1000000,
        startDate: "2022-01-15",
        returns: {
          ytd: 8.5,
          oneYear: 12.3,
          threeYear: 28.7,
          fiveYear: 42.1,
          sinceInception: 25.0,
        },
        allocation: [
          { name: "US Equities", value: 45, color: "#0ea5e9" },
          { name: "International Equities", value: 25, color: "#22c55e" },
          { name: "Fixed Income", value: 20, color: "#eab308" },
          { name: "Alternatives", value: 7, color: "#ec4899" },
          { name: "Cash", value: 3, color: "#8b5cf6" },
        ],
        monthlyPerformance: [
          { month: "Jan", value: 1050000 },
          { month: "Feb", value: 1075000 },
          { month: "Mar", value: 1060000 },
          { month: "Apr", value: 1090000 },
          { month: "May", value: 1110000 },
          { month: "Jun", value: 1135000 },
          { month: "Jul", value: 1160000 },
          { month: "Aug", value: 1190000 },
          { month: "Sep", value: 1210000 },
          { month: "Oct", value: 1225000 },
          { month: "Nov", value: 1240000 },
          { month: "Dec", value: 1250000 },
        ],
        transactions: [
          {
            id: "tx1",
            date: "2023-12-15",
            type: "Deposit",
            description: "Quarterly contribution",
            amount: 25000,
          },
          {
            id: "tx2",
            date: "2023-11-01",
            type: "Dividend",
            description: "ETF dividend payment",
            amount: 3750,
          },
          {
            id: "tx3",
            date: "2023-10-15",
            type: "Rebalance",
            description: "Portfolio rebalancing",
            amount: 0,
          },
        ],
        documents: [
          {
            id: "doc1",
            name: "Q4 2023 Portfolio Statement",
            date: "2024-01-05",
            type: "statement",
            size: "1.2 MB",
          },
          {
            id: "doc2",
            name: "2023 Tax Documents",
            date: "2024-01-31",
            type: "tax",
            size: "3.5 MB",
          },
          {
            id: "doc3",
            name: "Investment Policy Statement",
            date: "2023-02-10",
            type: "policy",
            size: "0.8 MB",
          },
        ],
      }
      localStorage.setItem("portfolio_PF-10045678", JSON.stringify(portfolioData))
    }

    // Portfolio data for client 2
    if (!localStorage.getItem("portfolio_PF-20056789")) {
      const portfolioData = {
        totalValue: 750000,
        initialInvestment: 600000,
        startDate: "2021-06-22",
        returns: {
          ytd: 7.2,
          oneYear: 10.8,
          threeYear: 22.5,
          fiveYear: 0,
          sinceInception: 25.0,
        },
        allocation: [
          { name: "US Equities", value: 40, color: "#0ea5e9" },
          { name: "International Equities", value: 20, color: "#22c55e" },
          { name: "Fixed Income", value: 30, color: "#eab308" },
          { name: "Alternatives", value: 5, color: "#ec4899" },
          { name: "Cash", value: 5, color: "#8b5cf6" },
        ],
        monthlyPerformance: [
          { month: "Jan", value: 650000 },
          { month: "Feb", value: 665000 },
          { month: "Mar", value: 680000 },
          { month: "Apr", value: 675000 },
          { month: "May", value: 690000 },
          { month: "Jun", value: 705000 },
          { month: "Jul", value: 715000 },
          { month: "Aug", value: 725000 },
          { month: "Sep", value: 735000 },
          { month: "Oct", value: 740000 },
          { month: "Nov", value: 745000 },
          { month: "Dec", value: 750000 },
        ],
        transactions: [
          {
            id: "tx1",
            date: "2023-12-01",
            type: "Deposit",
            description: "Monthly contribution",
            amount: 5000,
          },
          {
            id: "tx2",
            date: "2023-11-15",
            type: "Dividend",
            description: "Bond interest payment",
            amount: 1850,
          },
          {
            id: "tx3",
            date: "2023-09-30",
            type: "Rebalance",
            description: "Portfolio rebalancing",
            amount: 0,
          },
        ],
        documents: [
          {
            id: "doc1",
            name: "Q4 2023 Portfolio Statement",
            date: "2024-01-05",
            type: "statement",
            size: "1.1 MB",
          },
          {
            id: "doc2",
            name: "2023 Tax Documents",
            date: "2024-01-31",
            type: "tax",
            size: "2.8 MB",
          },
          {
            id: "doc3",
            name: "Investment Policy Statement",
            date: "2022-07-15",
            type: "policy",
            size: "0.7 MB",
          },
        ],
      }
      localStorage.setItem("portfolio_PF-20056789", JSON.stringify(portfolioData))
    }
  }

  const login = async (email: string, password: string): Promise<boolean> => {
    setIsLoading(true)

    try {
      // Get client users from localStorage
      const clientUsersKey = "fintrack_client_users"
      const storedUsers = localStorage.getItem(clientUsersKey)

      if (!storedUsers) {
        toast({
          title: "Login failed",
          description: "No client accounts found. Please contact your advisor.",
          variant: "destructive",
        })
        setIsLoading(false)
        return false
      }

      const users = JSON.parse(storedUsers)

      // Find user with matching credentials (case-insensitive email comparison)
      const foundUser = users.find((u: any) => u.email.toLowerCase() === email.toLowerCase() && u.password === password)

      if (!foundUser) {
        toast({
          title: "Login failed",
          description: "Invalid email or password. Please check your credentials and try again.",
          variant: "destructive",
        })
        setIsLoading(false)
        return false
      }

      // Set current user (without password)
      const { password: _, ...userWithoutPassword } = foundUser
      setUser(userWithoutPassword)

      // Save to localStorage
      localStorage.setItem("fintrack_client_user", JSON.stringify(userWithoutPassword))

      toast({
        title: "Login successful",
        description: "Welcome to your portfolio dashboard.",
      })

      setIsLoading(false)
      return true
    } catch (error) {
      console.error("Login error:", error)
      toast({
        title: "Login failed",
        description: "An error occurred during login. Please try again.",
        variant: "destructive",
      })
      setIsLoading(false)
      return false
    }
  }

  const register = async (name: string, email: string, password: string): Promise<boolean> => {
    setIsLoading(true)

    try {
      // Get client users from localStorage
      const clientUsersKey = "fintrack_client_users"
      const storedUsers = localStorage.getItem(clientUsersKey)
      const users = storedUsers ? JSON.parse(storedUsers) : []

      // Check if email already exists
      if (users.some((u: any) => u.email.toLowerCase() === email.toLowerCase())) {
        toast({
          title: "Registration failed",
          description: "This email is already registered. Please use a different email or login.",
          variant: "destructive",
        })
        setIsLoading(false)
        return false
      }

      // Create new user
      const newUser = {
        id: `client_${Date.now()}`,
        name,
        email,
        password,
        accountNumber: `ACT-${Math.floor(10000000 + Math.random() * 90000000)}`,
        portfolioId: `PF-${Math.floor(10000000 + Math.random() * 90000000)}`,
        createdAt: new Date().toISOString(),
      }

      // Add user to storage
      users.push(newUser)
      localStorage.setItem(clientUsersKey, JSON.stringify(users))

      // Create empty portfolio
      const portfolioData = {
        totalValue: 0,
        initialInvestment: 0,
        startDate: new Date().toISOString(),
        returns: {
          ytd: 0,
          oneYear: 0,
          threeYear: 0,
          fiveYear: 0,
          sinceInception: 0,
        },
        allocation: [],
        monthlyPerformance: [],
        transactions: [],
        documents: [],
      }
      localStorage.setItem(`portfolio_${newUser.portfolioId}`, JSON.stringify(portfolioData))

      toast({
        title: "Registration successful",
        description: "Your account has been created. You can now log in.",
      })

      setIsLoading(false)
      return true
    } catch (error) {
      console.error("Registration error:", error)
      toast({
        title: "Registration failed",
        description: "An error occurred during registration. Please try again.",
        variant: "destructive",
      })
      setIsLoading(false)
      return false
    }
  }

  const logout = () => {
    localStorage.removeItem("fintrack_client_user")
    setUser(null)
    router.push("/client-portal/login")

    toast({
      title: "Logged out",
      description: "You have been logged out successfully.",
    })
  }

  return (
    <ClientAuthContext.Provider value={{ user, isLoading, login, logout, register }}>
      {children}
    </ClientAuthContext.Provider>
  )
}

export function useClientAuth() {
  const context = useContext(ClientAuthContext)
  if (context === undefined) {
    throw new Error("useClientAuth must be used within a ClientAuthProvider")
  }
  return context
}

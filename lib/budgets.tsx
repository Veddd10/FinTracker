"use client"

import type React from "react"

import { useState, useEffect, createContext, useContext } from "react"
import { useAuth } from "@/lib/auth"
import { getAppDataPath, readJsonFile, writeJsonFile } from "@/lib/storage"

// Define budget type
export type Budget = {
  id: string
  category: string
  amount: number
  userId: string
}

// Define budgets context type
type BudgetsContextType = {
  budgets: Budget[]
  isLoading: boolean
  addBudget: (budget: Omit<Budget, "id" | "userId">) => Promise<void>
  deleteBudget: (id: string) => Promise<void>
}

// Create budgets context
const BudgetsContext = createContext<BudgetsContextType | undefined>(undefined)

// Budgets provider component
export function BudgetsProvider({ children }: { children: React.ReactNode }) {
  const { user } = useAuth()
  const [budgets, setBudgets] = useState<Budget[]>([])
  const [isLoading, setIsLoading] = useState(true)

  // Load budgets when user changes
  useEffect(() => {
    if (user) {
      const loadBudgets = async () => {
        setIsLoading(true)
        try {
          let userBudgets: Budget[] = []

          // Try to load from file system first
          try {
            const appDataPath = await getAppDataPath()
            if (appDataPath) {
              const budgetsPath = `${appDataPath}/data/budgets/${user.id}.json`
              const fileBudgets = await readJsonFile(budgetsPath)
              if (fileBudgets) {
                userBudgets = fileBudgets
                console.log("Loaded budgets from file system:", userBudgets)
              }
            }
          } catch (fsError) {
            console.error("Failed to read budgets from file system:", fsError)
          }

          // If no budgets found in file system, try localStorage
          if (userBudgets.length === 0) {
            const storageKey = `fintrack_budgets_${user.id}`
            const storedBudgets = localStorage.getItem(storageKey)

            if (storedBudgets) {
              try {
                userBudgets = JSON.parse(storedBudgets)
                console.log("Loaded budgets from localStorage:", userBudgets)
              } catch (parseError) {
                console.error("Failed to parse stored budgets:", parseError)
              }
            }
          }

          setBudgets(userBudgets)
        } catch (error) {
          console.error("Error accessing storage:", error)
          setBudgets([])
        } finally {
          setIsLoading(false)
        }
      }

      loadBudgets()
    } else {
      setBudgets([])
      setIsLoading(false)
    }
  }, [user])

  // Save budgets whenever they change
  useEffect(() => {
    if (user && !isLoading) {
      const saveBudgets = async () => {
        try {
          // Save to localStorage for backward compatibility
          const storageKey = `fintrack_budgets_${user.id}`
          localStorage.setItem(storageKey, JSON.stringify(budgets))

          // Also save to file system if possible
          try {
            const appDataPath = await getAppDataPath()
            if (appDataPath) {
              const budgetsPath = `${appDataPath}/data/budgets/${user.id}.json`
              await writeJsonFile(budgetsPath, budgets)
            }
          } catch (fsError) {
            console.error("Failed to save budgets to file system:", fsError)
          }
        } catch (error) {
          console.error("Error saving budgets:", error)
        }
      }

      saveBudgets()
    }
  }, [budgets, user, isLoading])

  // Add budget function
  const addBudget = async (budget: Omit<Budget, "id" | "userId">): Promise<void> => {
    if (!user) return

    setIsLoading(true)

    try {
      const newBudget: Budget = {
        ...budget,
        id: `budget_${Date.now()}`,
        userId: user.id,
      }

      const updatedBudgets = [...budgets, newBudget]
      setBudgets(updatedBudgets)
      console.log("Added budget:", newBudget)

      // Log activity
      const activityStorageKey = `fintrack_activity_${user.id}`
      const storedActivities = localStorage.getItem(activityStorageKey)
      let activities = []

      if (storedActivities) {
        activities = JSON.parse(storedActivities)
      }

      activities.unshift({
        id: `activity_${Date.now()}`,
        type: "budget_added",
        description: `Added budget: ${budget.category} ($${budget.amount})`,
        timestamp: new Date().toISOString(),
      })

      localStorage.setItem(activityStorageKey, JSON.stringify(activities))

      // Also save to file system if possible
      try {
        const appDataPath = await getAppDataPath()
        if (appDataPath) {
          const activityPath = `${appDataPath}/data/activity/${user.id}.json`
          await writeJsonFile(activityPath, activities)
        }
      } catch (fsError) {
        console.error("Failed to save activity to file system:", fsError)
      }
    } catch (error) {
      console.error("Error adding budget:", error)
    } finally {
      setIsLoading(false)
    }
  }

  // Delete budget function
  const deleteBudget = async (id: string): Promise<void> => {
    if (!user) return

    setIsLoading(true)

    try {
      const updatedBudgets = budgets.filter((b) => b.id !== id)
      setBudgets(updatedBudgets)
      console.log("Deleted budget:", id)

      // Log activity
      const activityStorageKey = `fintrack_activity_${user.id}`
      const storedActivities = localStorage.getItem(activityStorageKey)
      let activities = []

      if (storedActivities) {
        activities = JSON.parse(storedActivities)
      }

      activities.unshift({
        id: `activity_${Date.now()}`,
        type: "budget_deleted",
        description: `Deleted budget: ${id}`,
        timestamp: new Date().toISOString(),
      })

      localStorage.setItem(activityStorageKey, JSON.stringify(activities))

      // Also save to file system if possible
      try {
        const appDataPath = await getAppDataPath()
        if (appDataPath) {
          const activityPath = `${appDataPath}/data/activity/${user.id}.json`
          await writeJsonFile(activityPath, activities)
        }
      } catch (fsError) {
        console.error("Failed to save activity to file system:", fsError)
      }
    } catch (error) {
      console.error("Error deleting budget:", error)
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <BudgetsContext.Provider value={{ budgets, isLoading, addBudget, deleteBudget }}>
      {children}
    </BudgetsContext.Provider>
  )
}

// Hook to use budgets context
export function useBudgets() {
  const context = useContext(BudgetsContext)
  if (context === undefined) {
    throw new Error("useBudgets must be used within a BudgetsProvider")
  }
  return context
}

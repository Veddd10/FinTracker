"use client"

import type React from "react"

import { useState, useEffect, createContext, useContext, useRef } from "react"
import { useAuth } from "@/lib/auth"
import { useTransactions } from "@/lib/transactions"
import { getAppDataPath, readJsonFile, writeJsonFile } from "@/lib/storage"
import { toast } from "@/components/ui/use-toast"

// Define recurring transaction type
export type RecurringTransaction = {
  id: string
  amount: number
  description: string
  category: string
  frequency: "daily" | "weekly" | "biweekly" | "monthly" | "quarterly" | "yearly"
  startDate: string
  endDate?: string
  lastProcessed?: string
  userId: string
  active: boolean
  createdAt: string
}

// Define recurring transactions context type
type RecurringTransactionsContextType = {
  recurringTransactions: RecurringTransaction[]
  isLoading: boolean
  addRecurringTransaction: (
    transaction: Omit<RecurringTransaction, "id" | "userId" | "createdAt" | "active" | "lastProcessed">,
  ) => Promise<void>
  updateRecurringTransaction: (
    id: string,
    updates: Partial<Omit<RecurringTransaction, "id" | "userId" | "createdAt">>,
  ) => Promise<void>
  deleteRecurringTransaction: (id: string) => Promise<void>
  processRecurringTransactions: () => Promise<void>
}

// Create recurring transactions context
const RecurringTransactionsContext = createContext<RecurringTransactionsContextType | undefined>(undefined)

// Recurring transactions provider component
export function RecurringTransactionsProvider({ children }: { children: React.ReactNode }) {
  const { user } = useAuth()
  const { addTransaction } = useTransactions()
  const [recurringTransactions, setRecurringTransactions] = useState<RecurringTransaction[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const hasProcessedRef = useRef(false) // Use ref to track if we've processed transactions

  // Load recurring transactions when user changes
  useEffect(() => {
    if (user) {
      const loadRecurringTransactions = async () => {
        setIsLoading(true)
        try {
          let userRecurringTransactions: RecurringTransaction[] = []

          // Try to load from file system first
          try {
            const appDataPath = await getAppDataPath()
            if (appDataPath) {
              const recurringPath = `${appDataPath}/data/recurring/${user.id}.json`
              const fileRecurring = await readJsonFile(recurringPath)
              if (fileRecurring) {
                userRecurringTransactions = fileRecurring
                console.log("Loaded recurring transactions from file system:", userRecurringTransactions)
              }
            }
          } catch (fsError) {
            console.error("Failed to read recurring transactions from file system:", fsError)
          }

          // If no recurring transactions found in file system, try localStorage
          if (userRecurringTransactions.length === 0) {
            const storageKey = `fintrack_recurring_${user.id}`
            const storedRecurring = localStorage.getItem(storageKey)

            if (storedRecurring) {
              try {
                userRecurringTransactions = JSON.parse(storedRecurring)
                console.log("Loaded recurring transactions from localStorage:", userRecurringTransactions)
              } catch (parseError) {
                console.error("Failed to parse stored recurring transactions:", parseError)
              }
            }
          }

          setRecurringTransactions(userRecurringTransactions)
        } catch (error) {
          console.error("Error accessing storage:", error)
          setRecurringTransactions([])
        } finally {
          setIsLoading(false)
        }
      }

      loadRecurringTransactions()
    } else {
      setRecurringTransactions([])
      setIsLoading(false)
    }
  }, [user])

  // Save recurring transactions whenever they change
  useEffect(() => {
    if (user && !isLoading) {
      const saveRecurringTransactions = async () => {
        try {
          // Save to localStorage for backward compatibility
          const storageKey = `fintrack_recurring_${user.id}`
          localStorage.setItem(storageKey, JSON.stringify(recurringTransactions))

          // Also save to file system if possible
          try {
            const appDataPath = await getAppDataPath()
            if (appDataPath) {
              const recurringPath = `${appDataPath}/data/recurring/${user.id}.json`
              await writeJsonFile(recurringPath, recurringTransactions)
            }
          } catch (fsError) {
            console.error("Failed to save recurring transactions to file system:", fsError)
          }
        } catch (error) {
          console.error("Error saving recurring transactions:", error)
        }
      }

      saveRecurringTransactions()
    }
  }, [recurringTransactions, user, isLoading])

  // Process recurring transactions on load - ONLY ONCE
  useEffect(() => {
    // Only process if we have a user, we're not loading, there are transactions to process,
    // and we haven't processed them yet in this session
    if (user && !isLoading && recurringTransactions.length > 0 && !hasProcessedRef.current) {
      hasProcessedRef.current = true // Mark as processed
      processRecurringTransactions()
    }
  }, [user, isLoading, recurringTransactions.length]) // Dependencies that determine when to process

  // Add recurring transaction function
  const addRecurringTransaction = async (
    transaction: Omit<RecurringTransaction, "id" | "userId" | "createdAt" | "active" | "lastProcessed">,
  ): Promise<void> => {
    if (!user) return

    setIsLoading(true)

    try {
      const newRecurringTransaction: RecurringTransaction = {
        ...transaction,
        id: `recurring_${Date.now()}`,
        userId: user.id,
        active: true,
        createdAt: new Date().toISOString(),
      }

      const updatedRecurringTransactions = [...recurringTransactions, newRecurringTransaction]
      setRecurringTransactions(updatedRecurringTransactions)
      console.log("Added recurring transaction:", newRecurringTransaction)

      // Log activity
      const activityStorageKey = `fintrack_activity_${user.id}`
      const storedActivities = localStorage.getItem(activityStorageKey)
      let activities = []

      if (storedActivities) {
        activities = JSON.parse(storedActivities)
      }

      activities.unshift({
        id: `activity_${Date.now()}`,
        type: "recurring_transaction_added",
        description: `Added recurring transaction: ${transaction.description} (${transaction.amount})`,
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
      console.error("Error adding recurring transaction:", error)
    } finally {
      setIsLoading(false)
    }
  }

  // Update recurring transaction function
  const updateRecurringTransaction = async (
    id: string,
    updates: Partial<Omit<RecurringTransaction, "id" | "userId" | "createdAt">>,
  ): Promise<void> => {
    if (!user) return

    setIsLoading(true)

    try {
      const index = recurringTransactions.findIndex((t) => t.id === id)
      if (index === -1) {
        throw new Error(`Recurring transaction with ID ${id} not found`)
      }

      const updatedRecurringTransaction = {
        ...recurringTransactions[index],
        ...updates,
      }

      const updatedRecurringTransactions = [...recurringTransactions]
      updatedRecurringTransactions[index] = updatedRecurringTransaction

      setRecurringTransactions(updatedRecurringTransactions)
      console.log("Updated recurring transaction:", updatedRecurringTransaction)

      // Log activity
      const activityStorageKey = `fintrack_activity_${user.id}`
      const storedActivities = localStorage.getItem(activityStorageKey)
      let activities = []

      if (storedActivities) {
        activities = JSON.parse(storedActivities)
      }

      activities.unshift({
        id: `activity_${Date.now()}`,
        type: "recurring_transaction_updated",
        description: `Updated recurring transaction: ${updatedRecurringTransaction.description}`,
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
      console.error("Error updating recurring transaction:", error)
    } finally {
      setIsLoading(false)
    }
  }

  // Delete recurring transaction function
  const deleteRecurringTransaction = async (id: string): Promise<void> => {
    if (!user) return

    setIsLoading(true)

    try {
      const updatedRecurringTransactions = recurringTransactions.filter((t) => t.id !== id)
      setRecurringTransactions(updatedRecurringTransactions)
      console.log("Deleted recurring transaction:", id)

      // Log activity
      const activityStorageKey = `fintrack_activity_${user.id}`
      const storedActivities = localStorage.getItem(activityStorageKey)
      let activities = []

      if (storedActivities) {
        activities = JSON.parse(storedActivities)
      }

      activities.unshift({
        id: `activity_${Date.now()}`,
        type: "recurring_transaction_deleted",
        description: `Deleted recurring transaction: ${id}`,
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
      console.error("Error deleting recurring transaction:", error)
    } finally {
      setIsLoading(false)
    }
  }

  // Process recurring transactions function
  const processRecurringTransactions = async (): Promise<void> => {
    if (!user) return

    try {
      const today = new Date()
      today.setHours(0, 0, 0, 0)

      const updatedRecurringTransactions = [...recurringTransactions]
      let transactionsAdded = 0

      for (let i = 0; i < updatedRecurringTransactions.length; i++) {
        const recurring = updatedRecurringTransactions[i]

        // Skip inactive recurring transactions
        if (!recurring.active) continue

        // Skip if end date is in the past
        if (recurring.endDate && new Date(recurring.endDate) < today) {
          updatedRecurringTransactions[i] = { ...recurring, active: false }
          continue
        }

        const startDate = new Date(recurring.startDate)
        startDate.setHours(0, 0, 0, 0)

        // Skip if start date is in the future
        if (startDate > today) continue

        const lastProcessed = recurring.lastProcessed ? new Date(recurring.lastProcessed) : null
        lastProcessed?.setHours(0, 0, 0, 0)

        let shouldProcess = false

        if (!lastProcessed) {
          // First time processing
          shouldProcess = true
        } else {
          // Check based on frequency
          switch (recurring.frequency) {
            case "daily":
              // Process if last processed was yesterday or earlier
              shouldProcess = lastProcessed < today
              break

            case "weekly":
              // Process if last processed was 7 or more days ago
              const weekAgo = new Date(today)
              weekAgo.setDate(today.getDate() - 7)
              shouldProcess = lastProcessed <= weekAgo
              break

            case "biweekly":
              // Process if last processed was 14 or more days ago
              const twoWeeksAgo = new Date(today)
              twoWeeksAgo.setDate(today.getDate() - 14)
              shouldProcess = lastProcessed <= twoWeeksAgo
              break

            case "monthly":
              // Process if last processed was in a previous month
              shouldProcess =
                lastProcessed.getMonth() !== today.getMonth() || lastProcessed.getFullYear() !== today.getFullYear()
              break

            case "quarterly":
              // Process if last processed was 3 or more months ago
              const threeMonthsAgo = new Date(today)
              threeMonthsAgo.setMonth(today.getMonth() - 3)
              shouldProcess = lastProcessed <= threeMonthsAgo
              break

            case "yearly":
              // Process if last processed was in a previous year
              shouldProcess = lastProcessed.getFullYear() < today.getFullYear()
              break

            default:
              shouldProcess = false
          }
        }

        if (shouldProcess) {
          // Add the transaction
          await addTransaction({
            amount: recurring.amount,
            description: recurring.description,
            category: recurring.category,
            date: today.toISOString().split("T")[0],
          })

          // Update the last processed date
          updatedRecurringTransactions[i] = {
            ...recurring,
            lastProcessed: today.toISOString(),
          }

          transactionsAdded++
        }
      }

      if (transactionsAdded > 0) {
        setRecurringTransactions(updatedRecurringTransactions)

        toast({
          title: "Recurring Transactions Processed",
          description: `${transactionsAdded} recurring transaction${transactionsAdded > 1 ? "s" : ""} added to your account.`,
        })
      }
    } catch (error) {
      console.error("Error processing recurring transactions:", error)
    }
  }

  return (
    <RecurringTransactionsContext.Provider
      value={{
        recurringTransactions,
        isLoading,
        addRecurringTransaction,
        updateRecurringTransaction,
        deleteRecurringTransaction,
        processRecurringTransactions,
      }}
    >
      {children}
    </RecurringTransactionsContext.Provider>
  )
}

// Hook to use recurring transactions context
export function useRecurringTransactions() {
  const context = useContext(RecurringTransactionsContext)
  if (context === undefined) {
    throw new Error("useRecurringTransactions must be used within a RecurringTransactionsProvider")
  }
  return context
}

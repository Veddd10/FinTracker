"use client"

import type React from "react"
import { useState, useEffect, createContext, useContext } from "react"
import { useAuth } from "@/lib/auth"

export type Transaction = {
  _id?: string
  id?: string
  amount: number
  date?: string
  createdAt?: string
  updatedAt?: string
  description?: string
  category: string
  userId: string
  type?: "income" | "expense"
}

type TransactionsContextType = {
  transactions: Transaction[]
  isLoading: boolean
  addTransaction: (
    transaction: Omit<Transaction, "id" | "_id" | "userId">
  ) => Promise<void>
  deleteTransaction: (id: string) => Promise<void>
  updateTransaction: (
    id: string,
    data: Partial<Omit<Transaction, "id" | "_id" | "userId">>
  ) => Promise<void>
}

const TransactionsContext = createContext<
  TransactionsContextType | undefined
>(undefined)

export function TransactionsProvider({
  children,
}: {
  children: React.ReactNode
}) {
  const { user } = useAuth()
  const [transactions, setTransactions] = useState<Transaction[]>([])
  const [isLoading, setIsLoading] = useState(true)

  // LOAD FROM MONGODB
  useEffect(() => {
    const loadTransactions = async () => {
      if (!user) {
        setTransactions([])
        setIsLoading(false)
        return
      }

      try {
        setIsLoading(true)

        const response = await fetch(
          `/api/transactions?userId=${user.id}`
        )
        const data = await response.json()

        console.log("MongoDB transactions:", data)

        setTransactions(data.transactions || [])
      } catch (error) {
        console.error("Error loading transactions:", error)
        setTransactions([])
      } finally {
        setIsLoading(false)
      }
    }

    loadTransactions()
  }, [user])

  // ADD TRANSACTION
  const addTransaction = async (
    transaction: Omit<Transaction, "id" | "_id" | "userId">
  ): Promise<void> => {
    if (!user) return

    try {
      const response = await fetch("/api/transactions", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          userId: user.id,
          transaction,
        }),
      })

      const data = await response.json()

      console.log("Added:", data)

      setTransactions((prev) => [data.transaction, ...prev])
    } catch (error) {
      console.error("Error adding transaction:", error)
    }
  }

  // DELETE TRANSACTION
  const deleteTransaction = async (id: string): Promise<void> => {
    if (!user) return

    try {
      await fetch("/api/transactions", {
        method: "DELETE",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          userId: user.id,
          transactionId: id,
        }),
      })

      setTransactions((prev) =>
        prev.filter((t) => (t._id || t.id) !== id)
      )
    } catch (error) {
      console.error("Error deleting transaction:", error)
    }
  }

  // UPDATE TRANSACTION (used by Smart Categorization)
  const updateTransaction = async (
    id: string,
    data: Partial<Omit<Transaction, "id" | "_id" | "userId">>
  ): Promise<void> => {
    if (!user) return

    const response = await fetch("/api/transactions", {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        userId: user.id,
        transactionId: id,
        updates: data,
      }),
    })

    if (!response.ok) {
      throw new Error("Failed to update transaction")
    }

    // Update the local list so the change shows immediately
    setTransactions((prev) =>
      prev.map((t) => ((t._id || t.id) === id ? { ...t, ...data } : t))
    )
  }

  return (
    <TransactionsContext.Provider
      value={{
        transactions,
        isLoading,
        addTransaction,
        deleteTransaction,
        updateTransaction,
      }}
    >
      {children}
    </TransactionsContext.Provider>
  )
}

export function useTransactions() {
  const context = useContext(TransactionsContext)

  if (!context) {
    throw new Error(
      "useTransactions must be used within TransactionsProvider"
    )
  }

  return context
}

export function calculateBalance(
  transactions: Transaction[]
): number {
  return transactions.reduce((total, t) => total + t.amount, 0)
}

export function calculateIncome(
  transactions: Transaction[]
): number {
  return transactions
    .filter((t) => t.amount > 0)
    .reduce((total, t) => total + t.amount, 0)
}

export function calculateExpenses(
  transactions: Transaction[]
): number {
  return transactions
    .filter((t) => t.amount < 0)
    .reduce((total, t) => total + Math.abs(t.amount), 0)
}

export function calculateSavings(
  transactions: Transaction[]
): number {
  return calculateIncome(transactions) - calculateExpenses(transactions)
}

export function getMonthlyData(
  transactions: Transaction[],
  months = 6
) {
  const today = new Date()
  const data = []

  for (let i = 0; i < months; i++) {
    const date = new Date(
      today.getFullYear(),
      today.getMonth() - i,
      1
    )

    const monthTransactions = transactions.filter((t) => {
      const txDate = new Date(
        t.date || t.createdAt || new Date().toISOString()
      )

      return (
        txDate.getMonth() === date.getMonth() &&
        txDate.getFullYear() === date.getFullYear()
      )
    })

    data.unshift({
      name: date.toLocaleString("default", {
        month: "short",
      }),
      income: calculateIncome(monthTransactions),
      expenses: calculateExpenses(monthTransactions),
    })
  }

  return data
}

export function getCategoryData(
  transactions: Transaction[]
) {
  const categories: Record<string, number> = {}

  transactions
    .filter((t) => t.amount < 0)
    .forEach((t) => {
      categories[t.category] =
        (categories[t.category] || 0) +
        Math.abs(t.amount)
    })

  return Object.entries(categories).map(
    ([name, value]) => ({
      name,
      value,
    })
  )
}
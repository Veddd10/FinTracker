"use client"

import type React from "react"

import { createContext, useContext, useEffect, useState, useCallback } from "react"
import { useAuth } from "./auth"

type DataChangeEvent = {
  type: "transactions" | "budgets" | "goals" | "recurring" | "user"
  action: "create" | "update" | "delete"
  data: any
  userId: string
  timestamp: number
}

type RealtimeSyncContextType = {
  isOnline: boolean
  lastSync: Date | null
  pendingChanges: number
  broadcastChange: (event: DataChangeEvent) => void
  syncData: () => Promise<void>
  addEventListener: (callback: (event: DataChangeEvent) => void) => () => void
}

const RealtimeSyncContext = createContext<RealtimeSyncContextType | undefined>(undefined)

export function RealtimeSyncProvider({ children }: { children: React.ReactNode }) {
  const { user } = useAuth()
  const [isOnline, setIsOnline] = useState(true)
  const [lastSync, setLastSync] = useState<Date | null>(null)
  const [pendingChanges, setPendingChanges] = useState(0)
  const [eventListeners, setEventListeners] = useState<((event: DataChangeEvent) => void)[]>([])

  // Monitor online/offline status
  useEffect(() => {
    const handleOnline = () => {
      console.log("[v0] Connection restored - syncing data")
      setIsOnline(true)
      syncData()
    }

    const handleOffline = () => {
      console.log("[v0] Connection lost - enabling offline mode")
      setIsOnline(false)
    }

    window.addEventListener("online", handleOnline)
    window.addEventListener("offline", handleOffline)

    // Check initial online status
    setIsOnline(navigator.onLine)

    return () => {
      window.removeEventListener("online", handleOnline)
      window.removeEventListener("offline", handleOffline)
    }
  }, [])

  // Broadcast storage events across tabs/windows
  useEffect(() => {
    const handleStorageChange = (e: StorageEvent) => {
      if (!e.key || !e.key.startsWith("fintrack_") || !user) return

      console.log("[v0] Storage change detected:", e.key)

      // Parse the change and broadcast to listeners
      try {
        const changeEvent: DataChangeEvent = {
          type: e.key.includes("transactions")
            ? "transactions"
            : e.key.includes("budgets")
              ? "budgets"
              : e.key.includes("goals")
                ? "goals"
                : e.key.includes("recurring")
                  ? "recurring"
                  : "user",
          action: e.newValue ? (e.oldValue ? "update" : "create") : "delete",
          data: e.newValue ? JSON.parse(e.newValue) : null,
          userId: user.id,
          timestamp: Date.now(),
        }

        // Notify all listeners
        eventListeners.forEach((listener) => {
          try {
            listener(changeEvent)
          } catch (error) {
            console.error("[v0] Error in event listener:", error)
          }
        })
      } catch (error) {
        console.error("[v0] Error processing storage change:", error)
      }
    }

    window.addEventListener("storage", handleStorageChange)

    return () => {
      window.removeEventListener("storage", handleStorageChange)
    }
  }, [eventListeners, user])

  // Periodic sync check
  useEffect(() => {
    if (!user) return

    const syncInterval = setInterval(() => {
      if (isOnline && pendingChanges > 0) {
        console.log("[v0] Periodic sync check - syncing pending changes")
        syncData()
      }
    }, 30000) // Sync every 30 seconds if there are pending changes

    return () => clearInterval(syncInterval)
  }, [user, isOnline, pendingChanges])

  const broadcastChange = useCallback(
    (event: DataChangeEvent) => {
      console.log("[v0] Broadcasting change:", event.type, event.action)

      // Update pending changes counter
      setPendingChanges((prev) => prev + 1)

      // Broadcast to other tabs via localStorage
      const broadcastKey = `fintrack_broadcast_${Date.now()}`
      localStorage.setItem(broadcastKey, JSON.stringify(event))

      // Clean up broadcast key after a short delay
      setTimeout(() => {
        localStorage.removeItem(broadcastKey)
      }, 1000)

      // Notify local listeners
      eventListeners.forEach((listener) => {
        try {
          listener(event)
        } catch (error) {
          console.error("[v0] Error in local event listener:", error)
        }
      })
    },
    [eventListeners],
  )

  const syncData = useCallback(async (): Promise<void> => {
    if (!user || !isOnline) return

    try {
      console.log("[v0] Starting data sync for user:", user.id)

      // In a real app, this would sync with a server
      // For now, we'll just validate and clean up local storage

      const dataKeys = [
        `fintrack_transactions_${user.id}`,
        `fintrack_budgets_${user.id}`,
        `fintrack_goals_${user.id}`,
        `fintrack_recurring_${user.id}`,
        `fintrack_activity_${user.id}`,
      ]

      let syncedItems = 0

      for (const key of dataKeys) {
        try {
          const data = localStorage.getItem(key)
          if (data) {
            // Validate JSON
            JSON.parse(data)
            syncedItems++
          }
        } catch (error) {
          console.error(`[v0] Invalid data in ${key}, removing:`, error)
          localStorage.removeItem(key)
        }
      }

      console.log(`[v0] Sync completed - validated ${syncedItems} data stores`)
      setLastSync(new Date())
      setPendingChanges(0)
    } catch (error) {
      console.error("[v0] Sync failed:", error)
    }
  }, [user, isOnline])

  const addEventListener = useCallback((callback: (event: DataChangeEvent) => void) => {
    console.log("[v0] Adding event listener")
    setEventListeners((prev) => [...prev, callback])

    // Return cleanup function
    return () => {
      console.log("[v0] Removing event listener")
      setEventListeners((prev) => prev.filter((listener) => listener !== callback))
    }
  }, [])

  return (
    <RealtimeSyncContext.Provider
      value={{
        isOnline,
        lastSync,
        pendingChanges,
        broadcastChange,
        syncData,
        addEventListener,
      }}
    >
      {children}
    </RealtimeSyncContext.Provider>
  )
}

export function useRealtimeSync() {
  const context = useContext(RealtimeSyncContext)
  if (context === undefined) {
    throw new Error("useRealtimeSync must be used within a RealtimeSyncProvider")
  }
  return context
}

// Hook for components to listen to specific data changes
export function useDataSync(dataType: "transactions" | "budgets" | "goals" | "recurring" | "user") {
  const { addEventListener } = useRealtimeSync()
  const [lastUpdate, setLastUpdate] = useState<Date | null>(null)

  useEffect(() => {
    const cleanup = addEventListener((event) => {
      if (event.type === dataType) {
        console.log(`[v0] Data sync update for ${dataType}:`, event.action)
        setLastUpdate(new Date())
      }
    })

    return cleanup
  }, [addEventListener, dataType])

  return { lastUpdate }
}

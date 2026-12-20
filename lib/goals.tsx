"use client"

import type React from "react"

import { useState, useEffect, createContext, useContext } from "react"
import { useAuth } from "@/lib/auth"
import { getAppDataPath, readJsonFile, writeJsonFile } from "@/lib/storage"

// Define goal type
export type Goal = {
  id: string
  name: string
  targetAmount: number
  currentAmount: number
  targetDate: string
  category: string
  userId: string
  createdAt: string
}

// Define goals context type
type GoalsContextType = {
  goals: Goal[]
  isLoading: boolean
  addGoal: (goal: Omit<Goal, "id" | "userId" | "createdAt">) => Promise<void>
  updateGoal: (id: string, updates: Partial<Omit<Goal, "id" | "userId" | "createdAt">>) => Promise<void>
  deleteGoal: (id: string) => Promise<void>
  contributeToGoal: (id: string, amount: number) => Promise<void>
}

// Create goals context
const GoalsContext = createContext<GoalsContextType | undefined>(undefined)

// Goals provider component
export function GoalsProvider({ children }: { children: React.ReactNode }) {
  const { user } = useAuth()
  const [goals, setGoals] = useState<Goal[]>([])
  const [isLoading, setIsLoading] = useState(true)

  // Load goals when user changes
  useEffect(() => {
    if (user) {
      const loadGoals = async () => {
        setIsLoading(true)
        try {
          let userGoals: Goal[] = []

          // Try to load from file system first
          try {
            const appDataPath = await getAppDataPath()
            if (appDataPath) {
              const goalsPath = `${appDataPath}/data/goals/${user.id}.json`
              const fileGoals = await readJsonFile(goalsPath)
              if (fileGoals) {
                userGoals = fileGoals
                console.log("Loaded goals from file system:", userGoals)
              }
            }
          } catch (fsError) {
            console.error("Failed to read goals from file system:", fsError)
          }

          // If no goals found in file system, try localStorage
          if (userGoals.length === 0) {
            const storageKey = `fintrack_goals_${user.id}`
            const storedGoals = localStorage.getItem(storageKey)

            if (storedGoals) {
              try {
                userGoals = JSON.parse(storedGoals)
                console.log("Loaded goals from localStorage:", userGoals)
              } catch (parseError) {
                console.error("Failed to parse stored goals:", parseError)
              }
            }
          }

          setGoals(userGoals)
        } catch (error) {
          console.error("Error accessing storage:", error)
          setGoals([])
        } finally {
          setIsLoading(false)
        }
      }

      loadGoals()
    } else {
      setGoals([])
      setIsLoading(false)
    }
  }, [user])

  // Save goals whenever they change
  useEffect(() => {
    if (user && !isLoading) {
      const saveGoals = async () => {
        try {
          // Save to localStorage for backward compatibility
          const storageKey = `fintrack_goals_${user.id}`
          localStorage.setItem(storageKey, JSON.stringify(goals))

          // Also save to file system if possible
          try {
            const appDataPath = await getAppDataPath()
            if (appDataPath) {
              const goalsPath = `${appDataPath}/data/goals/${user.id}.json`
              await writeJsonFile(goalsPath, goals)
            }
          } catch (fsError) {
            console.error("Failed to save goals to file system:", fsError)
          }
        } catch (error) {
          console.error("Error saving goals:", error)
        }
      }

      saveGoals()
    }
  }, [goals, user, isLoading])

  // Add goal function
  const addGoal = async (goal: Omit<Goal, "id" | "userId" | "createdAt">): Promise<void> => {
    if (!user) return

    setIsLoading(true)

    try {
      const newGoal: Goal = {
        ...goal,
        id: `goal_${Date.now()}`,
        userId: user.id,
        createdAt: new Date().toISOString(),
      }

      const updatedGoals = [...goals, newGoal]
      setGoals(updatedGoals)
      console.log("Added goal:", newGoal)

      // Log activity
      const activityStorageKey = `fintrack_activity_${user.id}`
      const storedActivities = localStorage.getItem(activityStorageKey)
      let activities = []

      if (storedActivities) {
        activities = JSON.parse(storedActivities)
      }

      activities.unshift({
        id: `activity_${Date.now()}`,
        type: "goal_added",
        description: `Added goal: ${goal.name} (${goal.targetAmount})`,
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
      console.error("Error adding goal:", error)
    } finally {
      setIsLoading(false)
    }
  }

  // Update goal function
  const updateGoal = async (id: string, updates: Partial<Omit<Goal, "id" | "userId" | "createdAt">>): Promise<void> => {
    if (!user) return

    setIsLoading(true)

    try {
      const goalIndex = goals.findIndex((g) => g.id === id)
      if (goalIndex === -1) {
        throw new Error(`Goal with ID ${id} not found`)
      }

      const updatedGoal = {
        ...goals[goalIndex],
        ...updates,
      }

      const updatedGoals = [...goals]
      updatedGoals[goalIndex] = updatedGoal

      setGoals(updatedGoals)
      console.log("Updated goal:", updatedGoal)

      // Log activity
      const activityStorageKey = `fintrack_activity_${user.id}`
      const storedActivities = localStorage.getItem(activityStorageKey)
      let activities = []

      if (storedActivities) {
        activities = JSON.parse(storedActivities)
      }

      activities.unshift({
        id: `activity_${Date.now()}`,
        type: "goal_updated",
        description: `Updated goal: ${updatedGoal.name}`,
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
      console.error("Error updating goal:", error)
    } finally {
      setIsLoading(false)
    }
  }

  // Contribute to goal function
  const contributeToGoal = async (id: string, amount: number): Promise<void> => {
    if (!user) return

    setIsLoading(true)

    try {
      const goalIndex = goals.findIndex((g) => g.id === id)
      if (goalIndex === -1) {
        throw new Error(`Goal with ID ${id} not found`)
      }

      const goal = goals[goalIndex]
      const newAmount = goal.currentAmount + amount

      const updatedGoal = {
        ...goal,
        currentAmount: newAmount,
      }

      const updatedGoals = [...goals]
      updatedGoals[goalIndex] = updatedGoal

      setGoals(updatedGoals)
      console.log("Contributed to goal:", updatedGoal)

      // Log activity
      const activityStorageKey = `fintrack_activity_${user.id}`
      const storedActivities = localStorage.getItem(activityStorageKey)
      let activities = []

      if (storedActivities) {
        activities = JSON.parse(storedActivities)
      }

      activities.unshift({
        id: `activity_${Date.now()}`,
        type: "goal_contribution",
        description: `Contributed ${amount} to goal: ${updatedGoal.name}`,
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
      console.error("Error contributing to goal:", error)
    } finally {
      setIsLoading(false)
    }
  }

  // Delete goal function
  const deleteGoal = async (id: string): Promise<void> => {
    if (!user) return

    setIsLoading(true)

    try {
      const updatedGoals = goals.filter((g) => g.id !== id)
      setGoals(updatedGoals)
      console.log("Deleted goal:", id)

      // Log activity
      const activityStorageKey = `fintrack_activity_${user.id}`
      const storedActivities = localStorage.getItem(activityStorageKey)
      let activities = []

      if (storedActivities) {
        activities = JSON.parse(storedActivities)
      }

      activities.unshift({
        id: `activity_${Date.now()}`,
        type: "goal_deleted",
        description: `Deleted goal: ${id}`,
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
      console.error("Error deleting goal:", error)
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <GoalsContext.Provider value={{ goals, isLoading, addGoal, updateGoal, deleteGoal, contributeToGoal }}>
      {children}
    </GoalsContext.Provider>
  )
}

// Hook to use goals context
export function useGoals() {
  const context = useContext(GoalsContext)
  if (context === undefined) {
    throw new Error("useGoals must be used within a GoalsProvider")
  }
  return context
}

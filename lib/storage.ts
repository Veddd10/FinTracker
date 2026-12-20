// Function to get the app data path
export async function getAppDataPath(): Promise<string | null> {
  try {
    // In browser environment, we can't access the file system directly
    if (typeof window !== "undefined") {
      // Try to get the path from localStorage
      const configPath = localStorage.getItem("fintrack_app_data_path")
      return configPath || "/virtual-data-dir"
    }

    // In server environment, return a virtual path
    return "/virtual-data-dir"
  } catch (error) {
    console.error("Failed to get app data path:", error)
    return "/virtual-data-dir" // Fallback
  }
}

// Function to read a JSON file - use localStorage in browser, in-memory in server
export async function readJsonFile(filePath: string): Promise<any> {
  try {
    // In browser environment, use localStorage
    if (typeof window !== "undefined") {
      const key = `fintrack_file_${filePath.replace(/[^a-zA-Z0-9]/g, "_")}`
      const data = localStorage.getItem(key)
      return data ? JSON.parse(data) : null
    }

    // In server environment, return null (can't read files)
    console.log("Server environment - cannot read file:", filePath)
    return null
  } catch (error) {
    console.error(`Failed to read JSON file ${filePath}:`, error)
    return null
  }
}

// Function to write a JSON file - use localStorage in browser, no-op in server
export async function writeJsonFile(filePath: string, data: any): Promise<boolean> {
  try {
    // In browser environment, use localStorage
    if (typeof window !== "undefined") {
      const key = `fintrack_file_${filePath.replace(/[^a-zA-Z0-9]/g, "_")}`
      localStorage.setItem(key, JSON.stringify(data))
      return true
    }

    // In server environment, log but don't attempt to write
    console.log("Server environment - cannot write file:", filePath)
    return false
  } catch (error) {
    console.error(`Failed to write JSON file ${filePath}:`, error)
    return false
  }
}

// Function to ensure the app data directory exists - no-op since we can't create directories
export async function ensureAppDataDir(): Promise<string | null> {
  return "/virtual-data-dir"
}

// Function to initialize the storage system
export async function initStorage(): Promise<boolean> {
  try {
    // In browser environment
    if (typeof window !== "undefined") {
      // Try to get the path from localStorage
      const configPath = localStorage.getItem("fintrack_app_data_path")
      if (!configPath) {
        // If not found, try to fetch it from the server
        try {
          const response = await fetch("/api/config")
          if (response.ok) {
            const config = await response.json()
            localStorage.setItem("fintrack_app_data_path", config.appDataDir || "/virtual-data-dir")
          }
        } catch (fetchError) {
          console.error("Failed to fetch config from server:", fetchError)
          localStorage.setItem("fintrack_app_data_path", "/virtual-data-dir")
        }
      }
      return true
    }

    // In server environment
    return true
  } catch (error) {
    console.error("Failed to initialize storage:", error)
    return false
  }
}

// Browser-compatible functions for data persistence
export function getLocalStorageItem(key: string): any {
  try {
    if (typeof window === "undefined") {
      return null
    }

    const item = localStorage.getItem(key)
    if (!item) return null

    // Try to parse JSON, return null if invalid
    try {
      return JSON.parse(item)
    } catch (parseError) {
      console.warn(`Invalid JSON in localStorage key ${key}:`, parseError)
      // Clean up invalid data
      localStorage.removeItem(key)
      return null
    }
  } catch (error) {
    console.error(`Failed to get item ${key} from localStorage:`, error)
    return null
  }
}

export function setLocalStorageItem(key: string, value: any): boolean {
  try {
    if (typeof window === "undefined") {
      return false
    }

    // Validate data before storing
    if (value === undefined) {
      console.warn(`Attempting to store undefined value for key ${key}`)
      return false
    }

    const serialized = JSON.stringify(value)

    // Check storage quota (5MB limit for localStorage)
    const currentSize = new Blob([serialized]).size
    if (currentSize > 4.5 * 1024 * 1024) {
      // 4.5MB threshold
      console.warn(`Data too large for localStorage key ${key}: ${currentSize} bytes`)
      // Placeholder for toast function
      const toast = (message: any) => {
        console.log(message)
      }
      toast({
        title: "Storage Warning",
        description: "Data is getting large. Consider exporting your data as backup.",
        variant: "destructive",
      })
    }

    localStorage.setItem(key, serialized)
    return true
  } catch (error) {
    if (error.name === "QuotaExceededError") {
      console.error("localStorage quota exceeded")
      // Placeholder for toast function
      const toast = (message: any) => {
        console.log(message)
      }
      toast({
        title: "Storage Full",
        description: "Local storage is full. Please export your data and clear some space.",
        variant: "destructive",
      })
    } else {
      console.error(`Failed to set item ${key} in localStorage:`, error)
    }
    return false
  }
}

export function exportUserData(userId: string): string {
  try {
    const userData = {
      user: getLocalStorageItem("fintrack_user"),
      transactions: getLocalStorageItem(`fintrack_transactions_${userId}`),
      budgets: getLocalStorageItem(`fintrack_budgets_${userId}`),
      goals: getLocalStorageItem(`fintrack_goals_${userId}`),
      recurring: getLocalStorageItem(`fintrack_recurring_${userId}`),
      activities: getLocalStorageItem(`fintrack_activity_${userId}`),
      exportDate: new Date().toISOString(),
      version: "1.0",
    }

    return JSON.stringify(userData, null, 2)
  } catch (error) {
    console.error("Failed to export user data:", error)
    throw new Error("Failed to export data")
  }
}

export function importUserData(jsonData: string, userId: string): boolean {
  try {
    const userData = JSON.parse(jsonData)

    // Validate data structure
    if (!userData.version || !userData.exportDate) {
      throw new Error("Invalid data format")
    }

    // Import data with validation
    if (userData.transactions) {
      setLocalStorageItem(`fintrack_transactions_${userId}`, userData.transactions)
    }
    if (userData.budgets) {
      setLocalStorageItem(`fintrack_budgets_${userId}`, userData.budgets)
    }
    if (userData.goals) {
      setLocalStorageItem(`fintrack_goals_${userId}`, userData.goals)
    }
    if (userData.recurring) {
      setLocalStorageItem(`fintrack_recurring_${userId}`, userData.recurring)
    }
    if (userData.activities) {
      setLocalStorageItem(`fintrack_activity_${userId}`, userData.activities)
    }

    return true
  } catch (error) {
    console.error("Failed to import user data:", error)
    return false
  }
}

export function cleanupStorage(): void {
  try {
    if (typeof window === "undefined") return

    const keysToCheck = []
    for (let i = 0; i < localStorage.length; i++) {
      const key = localStorage.key(i)
      if (key && key.startsWith("fintrack_")) {
        keysToCheck.push(key)
      }
    }

    // Remove orphaned data (data without corresponding user)
    const users = getLocalStorageItem("fintrack_users") || []
    const validUserIds = users.map((u: any) => u.id)

    keysToCheck.forEach((key) => {
      if (key.includes("_user_") && !key.includes("fintrack_user")) {
        const userId = key.split("_").pop()
        if (userId && !validUserIds.includes(userId)) {
          localStorage.removeItem(key)
          console.log(`Cleaned up orphaned data: ${key}`)
        }
      }
    })
  } catch (error) {
    console.error("Failed to cleanup storage:", error)
  }
}

// Initialize storage on module load, but only in browser environment
if (typeof window !== "undefined") {
  initStorage().catch(console.error)
}

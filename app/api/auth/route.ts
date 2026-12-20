import { type NextRequest, NextResponse } from "next/server"
import fs from "fs"
import path from "path"

// Define the data directory path
const DATA_DIR = path.join(process.cwd(), "data")
const USERS_FILE = path.join(DATA_DIR, "users.json")

// Ensure data directory exists
try {
  if (!fs.existsSync(DATA_DIR)) {
    fs.mkdirSync(DATA_DIR, { recursive: true })
  }

  // Ensure users file exists
  if (!fs.existsSync(USERS_FILE)) {
    fs.writeFileSync(USERS_FILE, JSON.stringify([]))
  }
} catch (error) {
  console.error("Error initializing data directory:", error)
}

export async function GET(request: NextRequest) {
  try {
    const users = JSON.parse(fs.readFileSync(USERS_FILE, "utf8"))
    // Remove passwords before sending
    const safeUsers = users.map((user: any) => {
      const { password, ...safeUser } = user
      return safeUser
    })
    return NextResponse.json({ users: safeUsers }, { status: 200 })
  } catch (error) {
    console.error("Error reading users file:", error)
    return NextResponse.json({ error: "Failed to read users" }, { status: 500 })
  }
}

export async function POST(request: NextRequest) {
  try {
    const { action, userData } = await request.json()

    if (!action || !userData) {
      return NextResponse.json({ error: "Invalid request" }, { status: 400 })
    }

    let users = []
    try {
      users = JSON.parse(fs.readFileSync(USERS_FILE, "utf8"))
    } catch (error) {
      console.error("Error reading users file, creating new one:", error)
      fs.writeFileSync(USERS_FILE, JSON.stringify([]))
    }

    if (action === "register") {
      // Check if user already exists
      const existingUser = users.find((user: any) => user.email === userData.email)
      if (existingUser) {
        return NextResponse.json({ error: "User already exists" }, { status: 409 })
      }

      // Add new user
      const newUser = {
        id: `user_${Date.now()}`,
        name: userData.name,
        email: userData.email,
        password: userData.password, // In a real app, this should be hashed
        createdAt: new Date().toISOString(),
      }

      users.push(newUser)
      fs.writeFileSync(USERS_FILE, JSON.stringify(users, null, 2))

      // Return user without password
      const { password, ...userWithoutPassword } = newUser
      return NextResponse.json({ user: userWithoutPassword }, { status: 201 })
    } else if (action === "login") {
      // Find user
      const user = users.find((user: any) => user.email === userData.email && user.password === userData.password)

      if (!user) {
        return NextResponse.json({ error: "Invalid credentials" }, { status: 401 })
      }

      // Return user without password
      const { password, ...userWithoutPassword } = user
      return NextResponse.json({ user: userWithoutPassword }, { status: 200 })
    }

    return NextResponse.json({ error: "Invalid action" }, { status: 400 })
  } catch (error) {
    console.error("Error processing auth request:", error)
    return NextResponse.json({ error: "Internal server error" }, { status: 500 })
  }
}

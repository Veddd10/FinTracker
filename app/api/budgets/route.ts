import { type NextRequest, NextResponse } from "next/server"
import fs from "fs"
import path from "path"

// Define the data directory path
const DATA_DIR = path.join(process.cwd(), "data")
const BUDGETS_DIR = path.join(DATA_DIR, "budgets")

// Ensure directories exist
try {
  if (!fs.existsSync(DATA_DIR)) {
    fs.mkdirSync(DATA_DIR, { recursive: true })
  }

  if (!fs.existsSync(BUDGETS_DIR)) {
    fs.mkdirSync(BUDGETS_DIR, { recursive: true })
  }
} catch (error) {
  console.error("Error initializing data directories:", error)
}

export async function GET(request: NextRequest) {
  try {
    const userId = request.nextUrl.searchParams.get("userId")

    if (!userId) {
      return NextResponse.json({ error: "User ID is required" }, { status: 400 })
    }

    const userBudgetsFile = path.join(BUDGETS_DIR, `${userId}.json`)

    if (!fs.existsSync(userBudgetsFile)) {
      fs.writeFileSync(userBudgetsFile, JSON.stringify([]))
      return NextResponse.json({ budgets: [] }, { status: 200 })
    }

    const budgets = JSON.parse(fs.readFileSync(userBudgetsFile, "utf8"))
    return NextResponse.json({ budgets }, { status: 200 })
  } catch (error) {
    console.error("Error reading budgets:", error)
    return NextResponse.json({ error: "Failed to read budgets" }, { status: 500 })
  }
}

export async function POST(request: NextRequest) {
  try {
    const { userId, budget } = await request.json()

    if (!userId || !budget) {
      return NextResponse.json({ error: "Invalid request" }, { status: 400 })
    }

    const userBudgetsFile = path.join(BUDGETS_DIR, `${userId}.json`)

    let budgets = []
    if (fs.existsSync(userBudgetsFile)) {
      try {
        budgets = JSON.parse(fs.readFileSync(userBudgetsFile, "utf8"))
      } catch (error) {
        console.error("Error parsing budgets file, creating new one:", error)
      }
    }

    const newBudget = {
      ...budget,
      id: `budget_${Date.now()}`,
      userId,
    }

    budgets.push(newBudget)
    fs.writeFileSync(userBudgetsFile, JSON.stringify(budgets, null, 2))

    return NextResponse.json({ budget: newBudget }, { status: 201 })
  } catch (error) {
    console.error("Error adding budget:", error)
    return NextResponse.json({ error: "Failed to add budget" }, { status: 500 })
  }
}

export async function DELETE(request: NextRequest) {
  try {
    const { userId, budgetId } = await request.json()

    if (!userId || !budgetId) {
      return NextResponse.json({ error: "Invalid request" }, { status: 400 })
    }

    const userBudgetsFile = path.join(BUDGETS_DIR, `${userId}.json`)

    if (!fs.existsSync(userBudgetsFile)) {
      return NextResponse.json({ error: "No budgets found" }, { status: 404 })
    }

    let budgets = JSON.parse(fs.readFileSync(userBudgetsFile, "utf8"))
    budgets = budgets.filter((b: any) => b.id !== budgetId)

    fs.writeFileSync(userBudgetsFile, JSON.stringify(budgets, null, 2))

    return NextResponse.json({ success: true }, { status: 200 })
  } catch (error) {
    console.error("Error deleting budget:", error)
    return NextResponse.json({ error: "Failed to delete budget" }, { status: 500 })
  }
}

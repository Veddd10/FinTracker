import { type NextRequest, NextResponse } from "next/server"
import fs from "fs"
import path from "path"

// Define the data directory path
const DATA_DIR = path.join(process.cwd(), "data")
const ACTIVITY_DIR = path.join(DATA_DIR, "activity")

// Ensure directories exist
try {
  if (!fs.existsSync(DATA_DIR)) {
    fs.mkdirSync(DATA_DIR, { recursive: true })
  }

  if (!fs.existsSync(ACTIVITY_DIR)) {
    fs.mkdirSync(ACTIVITY_DIR, { recursive: true })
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

    const userActivityFile = path.join(ACTIVITY_DIR, `${userId}.json`)

    if (!fs.existsSync(userActivityFile)) {
      fs.writeFileSync(userActivityFile, JSON.stringify([]))
      return NextResponse.json({ activities: [] }, { status: 200 })
    }

    const activities = JSON.parse(fs.readFileSync(userActivityFile, "utf8"))
    return NextResponse.json({ activities }, { status: 200 })
  } catch (error) {
    console.error("Error reading activities:", error)
    return NextResponse.json({ error: "Failed to read activities" }, { status: 500 })
  }
}

export async function POST(request: NextRequest) {
  try {
    const { userId, activity } = await request.json()

    if (!userId || !activity) {
      return NextResponse.json({ error: "Invalid request" }, { status: 400 })
    }

    const userActivityFile = path.join(ACTIVITY_DIR, `${userId}.json`)

    let activities = []
    if (fs.existsSync(userActivityFile)) {
      try {
        activities = JSON.parse(fs.readFileSync(userActivityFile, "utf8"))
      } catch (error) {
        console.error("Error parsing activities file, creating new one:", error)
      }
    }

    const newActivity = {
      ...activity,
      id: `activity_${Date.now()}`,
      timestamp: new Date().toISOString(),
      userId,
    }

    activities.unshift(newActivity)
    fs.writeFileSync(userActivityFile, JSON.stringify(activities, null, 2))

    return NextResponse.json({ activity: newActivity }, { status: 201 })
  } catch (error) {
    console.error("Error adding activity:", error)
    return NextResponse.json({ error: "Failed to add activity" }, { status: 500 })
  }
}

import { NextResponse } from "next/server"

// In-memory fallback config
const inMemoryConfig = {
  appDataDir: "/virtual-data-dir",
  isVirtual: true,
}

export async function GET() {
  try {
    // Return in-memory config since file system operations aren't available
    return NextResponse.json(inMemoryConfig)
  } catch (error) {
    console.error("Error getting config:", error)
    return NextResponse.json({ error: "Failed to get config" }, { status: 500 })
  }
}

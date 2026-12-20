import { type NextRequest, NextResponse } from "next/server"
import { connectDB } from "@/lib/mongodb"
import Transaction from "@/models/Transaction"

export async function GET(request: NextRequest) {
  try {
    await connectDB()

    const userId = request.nextUrl.searchParams.get("userId")

    if (!userId) {
      return NextResponse.json(
        { error: "User ID is required" },
        { status: 400 }
      )
    }

    const transactions = await Transaction.find({ userId }).sort({
      createdAt: -1,
    })

    return NextResponse.json({ transactions }, { status: 200 })
  } catch (error) {
    console.error("Error reading transactions:", error)
    return NextResponse.json(
      { error: "Failed to read transactions" },
      { status: 500 }
    )
  }
}

export async function POST(request: NextRequest) {
  try {
    await connectDB()

    const { userId, transaction } = await request.json()

    if (!userId || !transaction) {
      return NextResponse.json(
        { error: "Invalid request" },
        { status: 400 }
      )
    }

    const newTransaction = await Transaction.create({
      ...transaction,
      userId,
    })

    return NextResponse.json(
      { transaction: newTransaction },
      { status: 201 }
    )
  } catch (error) {
    console.error("Error adding transaction:", error)
    return NextResponse.json(
      { error: "Failed to add transaction" },
      { status: 500 }
    )
  }
}

export async function PUT(request: NextRequest) {
  try {
    await connectDB()

    const { userId, transactionId, updates } = await request.json()

    if (!userId || !transactionId || !updates) {
      return NextResponse.json(
        { error: "Invalid request" },
        { status: 400 }
      )
    }

    // Only these fields can be changed, so nothing else gets overwritten
    const allowedFields = ["amount", "description", "category", "date"]
    const safeUpdates: Record<string, unknown> = {}
    for (const field of allowedFields) {
      if (updates[field] !== undefined) {
        safeUpdates[field] = updates[field]
      }
    }

    if (Object.keys(safeUpdates).length === 0) {
      return NextResponse.json(
        { error: "Nothing to update" },
        { status: 400 }
      )
    }

    // Also match userId, so one user can't change another user's transaction
    const updated = await Transaction.findOneAndUpdate(
      { _id: transactionId, userId },
      { $set: safeUpdates },
      { new: true }
    )

    if (!updated) {
      return NextResponse.json(
        { error: "Transaction not found" },
        { status: 404 }
      )
    }

    return NextResponse.json(
      { transaction: updated },
      { status: 200 }
    )
  } catch (error) {
    console.error("Error updating transaction:", error)
    return NextResponse.json(
      { error: "Failed to update transaction" },
      { status: 500 }
    )
  }
}

export async function DELETE(request: NextRequest) {
  try {
    await connectDB()

    const { transactionId } = await request.json()

    if (!transactionId) {
      return NextResponse.json(
        { error: "Transaction ID is required" },
        { status: 400 }
      )
    }

    await Transaction.findByIdAndDelete(transactionId)

    return NextResponse.json(
      { success: true },
      { status: 200 }
    )
  } catch (error) {
    console.error("Error deleting transaction:", error)
    return NextResponse.json(
      { error: "Failed to delete transaction" },
      { status: 500 }
    )
  }
}
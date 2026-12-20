import { NextResponse } from "next/server"
import bcrypt from "bcryptjs"
import { connectDB } from "@/lib/mongodb"
import mongoose from "mongoose"

// ✅ User Schema (safe fallback if not already created)
const UserSchema = new mongoose.Schema(
  {
    name: String,
    email: { type: String, unique: true },
    password: String,
  },
  { timestamps: true }
)

// prevent model overwrite error
const User = mongoose.models.User || mongoose.model("User", UserSchema)

export async function POST(req: Request) {
  try {
    await connectDB()

    const { name, email, password } = await req.json()

    // ✅ validation
    if (!name || !email || !password) {
      return NextResponse.json(
        { error: "All fields are required" },
        { status: 400 }
      )
    }

    // ✅ check if user exists
    const existingUser = await User.findOne({ email })

    if (existingUser) {
      return NextResponse.json(
        { error: "User already exists" },
        { status: 400 }
      )
    }

    // ✅ hash password
    const hashedPassword = await bcrypt.hash(password, 10)

    // ✅ create user
    const newUser = await User.create({
      name,
      email,
      password: hashedPassword,
    })

    // ✅ IMPORTANT: return FULL user object
    return NextResponse.json({
      success: true,
      user: {
        id: newUser._id.toString(),
        name: newUser.name,
        email: newUser.email,
        createdAt: newUser.createdAt,
        lastLoginAt: newUser.createdAt,
        preferences: {
          currency: "USD",
          theme: "system",
          notifications: true,
        },
      },
    })
  } catch (error) {
    console.error("REGISTER ERROR:", error)

    return NextResponse.json(
      { error: "Server error" },
      { status: 500 }
    )
  }
}
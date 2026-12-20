import { NextResponse } from "next/server"
import bcrypt from "bcryptjs"
import mongoose from "mongoose"
import { connectDB } from "@/lib/mongodb"

// ✅ User Schema (same as register)
const UserSchema = new mongoose.Schema(
  {
    name: String,
    email: { type: String, unique: true },
    password: String,
  },
  { timestamps: true }
)

// prevent overwrite error
const User = mongoose.models.User || mongoose.model("User", UserSchema)

export async function POST(req: Request) {
  try {
    await connectDB()

    const { email, password } = await req.json()

    // ✅ validation
    if (!email || !password) {
      return NextResponse.json(
        { error: "Email and password are required" }, // ✅ important
        { status: 400 }
      )
    }

    // ✅ find user
    const user = await User.findOne({ email })

    if (!user) {
      return NextResponse.json(
        { error: "Invalid email or password" }, // ✅ match frontend
        { status: 400 }
      )
    }

    // ✅ compare password
    const isMatch = await bcrypt.compare(password, user.password)

    if (!isMatch) {
      return NextResponse.json(
        { error: "Invalid email or password" },
        { status: 400 }
      )
    }

    // ✅ success response (IMPORTANT FORMAT)
    return NextResponse.json({
      success: true,
      user: {
        id: user._id.toString(), // ✅ MUST be string
        name: user.name,
        email: user.email,
      },
    })
  } catch (error) {
    console.error("LOGIN ERROR:", error)

    return NextResponse.json(
      { error: "Server error" }, // ✅ match frontend
      { status: 500 }
    )
  }
}
import mongoose, { Schema, models, model } from "mongoose"

const UserSchema = new Schema(
  {
    name: {
      type: String,
      required: true,
    },

    email: {
      type: String,
      required: true,
      unique: true,
    },

    password: {
      type: String,
      required: true,
    },
  },
  {
    timestamps: true,
  }
)

// IMPORTANT: this prevents crash + keeps Transaction model safe
export default models.User || model("User", UserSchema)
import mongoose from "mongoose"

const TransactionSchema = new mongoose.Schema(
  {
    userId: String,
    title: String,
    amount: Number,
    type: String,
    category: String,
  },
  {
    timestamps: true,
  }
)

export default mongoose.models.Transaction ||
  mongoose.model("Transaction", TransactionSchema)
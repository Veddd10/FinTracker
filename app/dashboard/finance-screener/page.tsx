import type { Metadata } from "next"
import { FinanceScreener } from "@/components/finance-screener"

export const metadata: Metadata = {
  title: "Finance Screener | Personal Finance Tracker",
  description: "Screen and filter stocks and mutual funds based on your criteria",
}

export default function FinanceScreenerPage() {
  return (
    <div className="flex-1 space-y-4 p-4 md:p-8 pt-6">
      <FinanceScreener />
    </div>
  )
}

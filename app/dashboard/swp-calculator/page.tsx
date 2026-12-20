import type { Metadata } from "next"
import { SWPCalculator } from "@/components/swp-calculator"

export const metadata: Metadata = {
  title: "SWP Calculator | Personal Finance Tracker",
  description: "Calculate your Systematic Withdrawal Plan for retirement planning",
}

export default function SWPCalculatorPage() {
  return (
    <div className="flex-1 space-y-4 p-4 md:p-8 pt-6">
      <SWPCalculator />
    </div>
  )
}

import type { Metadata } from "next"
import { SIPCalculator } from "@/components/sip-calculator"

export const metadata: Metadata = {
  title: "SIP Calculator | Personal Finance Tracker",
  description: "Calculate your Systematic Investment Plan returns for mutual fund investments",
}

export default function SIPCalculatorPage() {
  return (
    <div className="flex-1 space-y-4 p-4 md:p-8 pt-6">
      <div className="flex items-center justify-between space-y-2">
        <h2 className="text-3xl font-bold tracking-tight">SIP Calculator</h2>
      </div>
      <SIPCalculator />
    </div>
  )
}

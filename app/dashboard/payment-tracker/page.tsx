import type { Metadata } from "next"
import { PaymentTracker } from "@/components/payment-tracker"

export const metadata: Metadata = {
  title: "Payment Tracker | Personal Finance Tracker",
  description: "Track your digital payments across UPI, wallets, and bank accounts",
}

export default function PaymentTrackerPage() {
  return (
    <div className="flex-1 space-y-4 p-4 md:p-8 pt-6">
      <PaymentTracker />
    </div>
  )
}
